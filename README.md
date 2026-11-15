# Desk fidget counter

The Desk fidget counter is a USB-powered scroll ring with a fixed 1.28-inch display. It counts full turns in FRAM and displays the computer’s clock, CPU, RAM, and battery data. A short button press switches between scrolling and count-only mode. Hold the button for three seconds to clear the count.

![Desk fidget counter with its round display and five-print enclosure](mechanical/assembled.png)

The device uses one two-layer RP2040 F1 PCB with 52 fitted components and five printed parts. The enclosure measures Ø89.4 × 19.5 mm and opens from the bottom for board service.

- [Assembly, fit, and parts list](ASSEMBLY.md)
- [Five printable parts](mechanical/stl/) · [Assembled CAD](mechanical/assembled.glb) · [Exploded CAD](mechanical/exploded.glb)
- [PCB fabrication files](manufacturing/README.md) · [Display and programming wiring](manufacturing/WIRING.md)
- [Firmware](firmware/README.md) · [USB dashboard companion](companion/README.md)

## Build

```sh
bun install --frozen-lockfile
bun run build
bun run dev
```

`assembly.circuit.tsx` opens the complete assembly in the viewer. `index.circuit.tsx` is the same board on its own for fabrication. The build writes Circuit JSON under `dist/`. The lockfile pins tscircuit `0.0.3187`.

```sh
bun run typecheck
bun run check:netlist && bun run check:schematic && bun run check:placement
bun run check:design && bun run check:footprints && bun run check:shorts && bun run check:assembly
bun run test && bun run test:route-display
```

[Routing and design rules](routing/README.md) · [Licenses and model attribution](licenses/ATTRIBUTION.md)
