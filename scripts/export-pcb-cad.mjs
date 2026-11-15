// SPDX-License-Identifier: MIT
import fs from 'node:fs'
import { convertCircuitJsonToGltf } from 'circuit-json-to-gltf'
const circuit = JSON.parse(fs.readFileSync(process.argv[2] ?? 'checks/pcb.circuit.json', 'utf8'))
// Resolve the included model bytes locally for an offline CAD export.
for (const part of circuit.filter(c=>c.type==='cad_component')) {
  const url=part.model_obj_url
  if (url?.startsWith('./')) {
    part.model_obj_url='data:text/plain;base64,'+fs.readFileSync(url).toString('base64')
  }
}
const glb = await convertCircuitJsonToGltf(circuit, {
  format: 'glb', boardTextureResolution: 512, includeModels: true,
})
fs.mkdirSync('dist', { recursive: true })
fs.writeFileSync('dist/pcb.glb', Buffer.from(glb))
console.log('Exported source PCB CAD, with component models and board textures.')
