# Classic F1 PCB fabrication

The F1 PCB has two copper layers, 1.6 mm thickness, and 52 fitted components on top. The files below match the routed F1 board used by the five-print enclosure.

| File | Use |
| --- | --- |
| [Gerbers and drill files](Gerbers-F1.zip) | Fabricate the PCB. |
| [Complete BOM](BOM-complete.csv) and [CPL](CPL-complete.csv) | Assemble all 52 components including J4. |
| [SMT-only BOM](BOM-smt.csv) and [CPL](CPL-smt.csv) | Assemble 51 SMT components. Fit the JST PH6 J4 by hand. |
| [Physical pin map](physical-pin-map.csv) | Confirm package orientation and pad numbering. |
| [Display harness BOM](LCD-harness.csv) | Order the crimped H1 lead separately. [Wiring and continuity checks](WIRING.md) |

Select the standard two-layer 1 oz stackup and review the plotted boards and component rotation in the assembler’s preview. The [PCB rule file](../reference/fabrication-rules.json) records copper clearance, slot, via and edge constraints.

## Rebuild the PCB exports

```sh
bun run build:pcb
bun run tsci export checks/pcb.circuit.json -f kicad_pcb -o /tmp/desk-fidget-counter-raw.kicad_pcb
python3 scripts/export-fabrication.py /tmp/desk-fidget-counter-raw.kicad_pcb --check-only
```

The independent export check uses KiCad 10 and its `pcbnew` Python module. To regenerate the upload CSVs, pass the KiCad export directory containing `BOM.csv` and `pick-and-place.csv` to `bun run export:jlcpcb`. [Routing notes](../routing/README.md)
