# Classic F1 PCB references

- The RP2040 pin, flash and crystal connections are checked by `validation/check-design.mjs`. The GPIO map is shared with firmware through [rp2040.json](rp2040.json). [RP2040 datasheet](https://datasheets.raspberrypi.com/rp2040/rp2040-datasheet.pdf) · [RP2040 hardware design guide](https://datasheets.raspberrypi.com/rp2040/hardware-design-with-rp2040.pdf)
- The 48-slot optical track passes through the TCUT1600X01 fork. JLCPCB C511085 is the fitted optical sensor. [Sensor datasheet](https://www.vishay.com/docs/84174/tcut1600x01.pdf)
- The display and programming headers use JST SH and PH pin numbering. [Classic F1 wiring](../manufacturing/WIRING.md) · [JST SH drawing](https://www.jst-mfg.com/product/pdf/eng/eSH.pdf) · [JST PH drawing](https://www.jst-mfg.com/product/pdf/eng/ePH.pdf)
- Supplier codes for all fitted parts are in [jlcpcb-parts.json](jlcpcb-parts.json). [Footprint hashes](jlcpcb-footprints.json) tie the verification to the imported footprints.
