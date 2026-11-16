// SPDX-License-Identifier: MIT
import { assembly } from "tscircuit"
import { AssemblyDrawing, ServiceExplosion } from "./assembly-drawing"
import Board from "./index.circuit"
import dimensions from "./mechanical/parameters.json"
import { SystemDiagram } from "./system-diagram"

const printedParts = [
  { name: "base", color: "#344752" },
  { name: "rotor-carrier", color: "#6b8797" },
  { name: "knob", color: "#e9bd65" },
  { name: "display-mount", color: "#95a5ad" },
  { name: "button-cap", color: "#26343d" },
]
const hardware = [
  { name: "bearing", label: "6712ZZ bearing" },
  { name: "lcd-module", label: "1.28-inch LCD" },
  { name: "harness", label: "H1 display harness" },
  { name: "pads-and-adhesive", label: "Foam pads and adhesive" },
  { name: "display-screws", label: "Two M2 × 10 mm display screws" },
  { name: "underside-screws", label: "Two M2 × 8 mm underside screws" },
]

function model(name: string) {
  return {
    objUrl: `./mechanical/cad/${name}.obj`,
    modelOriginPosition: { x: 0, y: 0, z: 0 },
    // The meshes use the enclosure floor as Z=0. The PCB viewer uses its midplane.
    positionOffset: { x: 0, y: 0, z: -(dimensions.pcb_bottom_z + dimensions.pcb_thickness / 2) },
  }
}

export default () => (
  <assembly.device name="DESK_KNOB_ASSEMBLY">
    <Board>
      <SystemDiagram />
    </Board>
    {printedParts.map(({ name, color }) => (
      <assembly.printedpart key={name} name={name} color={color} material="pla" cadModel={model(name)} />
    ))}
    {hardware.map(({ name, label }) => (
      <assembly.part key={name} name={name} displayName={label} cadModel={model(name)} />
    ))}
    <ServiceExplosion />
    <AssemblyDrawing />
  </assembly.device>
)
