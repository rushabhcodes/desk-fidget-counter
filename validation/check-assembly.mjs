// SPDX-License-Identifier: MIT
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"

const read = (path) => JSON.parse(readFileSync(path, "utf8"))
const board = read("checks/pcb.circuit.json")
const assembly = read("dist/assembly/circuit.json")
const config = read("tscircuit.config.json")
const dimensions = read("mechanical/parameters.json")
const pcb = (circuit) => circuit.filter(({ type }) => type.startsWith("pcb_"))

assert.equal(config.mainEntrypoint, "assembly.circuit.tsx")
assert.equal(config.previewComponentPath, config.mainEntrypoint)
assert.deepEqual(config.includeBoardFiles, [config.mainEntrypoint])
assert.deepEqual(pcb(assembly), pcb(board), "The assembled view must preserve the PCB")
assert.equal(assembly.filter(({ type }) => type.endsWith("_error")).length, 0)

const prints = assembly.filter((part) => part.type === "source_component" && part.ftype === "printedpart")
assert.deepEqual(prints.map(({ name }) => name).sort(), ["base", "button-cap", "display-mount", "knob", "rotor-carrier"])
for (const part of prints) {
  assert.equal(part.material, "pla", part.name)
  assert(existsSync(`mechanical/stl/${part.name}.stl`), `Missing printable ${part.name}`)
}

const models = assembly.filter(({ type }) => type === "cad_component")
const mechanics = models.filter(({ model_obj_url }) => model_obj_url?.startsWith("./mechanical/cad/"))
assert.equal(mechanics.length, 11, "The preview must include the enclosure and individually removable hardware")
for (const model of mechanics) {
  assert.deepEqual(model.position, {
    x: 0,
    y: 0,
    z: -(dimensions.pcb_bottom_z + dimensions.pcb_thickness / 2),
  })
}
for (const model of models) {
  for (const key of ["model_obj_url", "model_step_url"]) {
    if (model[key]?.startsWith("./")) assert(existsSync(model[key]), `Missing ${model[key]}`)
  }
}
const pages = assembly.filter(({ type }) => type === "drawing_page")
assert.deepEqual(pages.map(({ name }) => name), ["classic-f1-service"])
const explosion = assembly.find(({ type }) => type === "drawing_explosion_view")
assert.equal(explosion?.drawing_page_id, pages[0].drawing_page_id)
const members = assembly.find((part) => part.type === "drawing_assembly_stage" &&
  part.drawing_assembly_stage_id === explosion.drawing_assembly_stage_id)
assert.deepEqual(members?.pcb_board_ids, [assembly.find(({ type }) => type === "pcb_board").pcb_board_id])
const pcbSources = new Set(board.filter(({ type }) => type === "pcb_component").map(part => part.source_component_id))
const moved = explosion.moves.filter(({ translation: { x, y, z } }) => x || y || z)
assert(moved.length > 0 && moved.every(({ source_component_ids }) =>
  source_component_ids.every(id => !pcbSources.has(id))), "The real F1 PCB must stay fixed in the service view")
console.log("The F1 PCB, five printed parts and native service drawing passed the assembly checks.")
