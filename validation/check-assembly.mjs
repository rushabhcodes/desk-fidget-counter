// SPDX-License-Identifier: MIT
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"

const read = (path) => JSON.parse(readFileSync(path, "utf8"))
const board = read("dist/index/circuit.json")
const assembly = read("dist/assembly/circuit.json")
const config = read("tscircuit.config.json")
const dimensions = read("mechanical/parameters.json")
const pcb = (circuit) => circuit.filter(({ type }) => type.startsWith("pcb_"))

assert.equal(config.mainEntrypoint, "assembly.circuit.tsx")
assert.equal(config.previewComponentPath, config.mainEntrypoint)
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
assert.equal(mechanics.length, 10, "The preview must have all five prints and five hardware models")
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
console.log("One F1 PCB and all five printed parts passed the assembly checks.")
