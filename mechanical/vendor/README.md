# Purchased-part model provenance

The F1 PCB preview uses the included part models referenced by [models.json](models.json). The models use unscaled supplier or nominal package geometry seated on the board. Supplier models and imported footprints retain their original rights.

- The RP2040, ABM8 crystal, XUNPU USB-C receptacle and JST SH8 display connector use supplier geometry distributed through EasyEDA. [tscircuit JLCPCB import guide](https://docs.tscircuit.com/command-line/tsci-import)
- generic ICs, passive packages, the PH6 programming header and the Omron switch derive from KiCad’s 3D libraries. [KiCad library license](https://www.kicad.org/libraries/license/)
- the TCUT1600X01 optical sensor is modeled from its nominal package dimensions. [Vishay drawing](https://www.vishay.com/docs/84174/tcut1600x01.pdf)
- the LCD uses a tessellation of Waveshare’s 19192 STEP model. The 6712ZZ bearing and H1 cable represent their nominal envelopes. [Display CAD](https://files.waveshare.com/upload/4/49/1.28inch_LCD_Module_3D_Drawing.zip) · [Bearing catalogue](https://maysmeprecision.com/Show/?Cid=677) · [Cable drawing](../../manufacturing/WIRING.md)
