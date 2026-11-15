// SPDX-License-Identifier: MIT
// Keep placement/courtyard failures fatal. J6 mates through the LCD window.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'

const result = spawnSync('./node_modules/.bin/tsci', ['check', 'placement', 'index.circuit.tsx'], { encoding: 'utf8' })
const output = result.stdout + result.stderr
process.stdout.write(output)
assert.equal(result.status, 0, 'Placement must pass without orientation or courtyard issues')
assert.match(output, /placement summary: no placement issues/)
assert.match(output, /placement drc:\s*Errors: 0\s*Warnings: 0/, 'No placement warnings may remain')
const source=fs.readFileSync('index.circuit.tsx','utf8');assert(!source.includes('doNotPlace name="J6"')&&source.includes('manufacturerPartNumber="SM08B-SRSS-TB(LF)(SN)"'),'J6 must be the fitted keyed JST-SH socket')
console.log('Placement passed with the fitted JST-SH8 display socket and no orientation or courtyard issues.')
