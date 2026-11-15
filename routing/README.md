# Classic F1 routing

`verified.json` is the independently checked F1 routing. `replay.ts` feeds the routed copper to the tscircuit custom router and guards the routing input with a signature. A footprint, net, placement or rule change requires regenerating the routing and repeating copper checks.

Use `bun run export:placement` to build the unrouted placement. Route it in KiCad against [the fabrication rules](../reference/fabrication-rules.json) and convert the verified KiCad routes with `routing/import-kicad.py`. Use `routing/input-signature.ts` on the corresponding routing-input SRJ. After building the board, run `bun run check:placement`, `bun run check:design`, `bun run check:footprints` and `bun run check:shorts`. The [fabrication export check](../manufacturing/README.md) verifies the plotted PCB independently.
