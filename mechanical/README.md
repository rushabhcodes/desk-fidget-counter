# Five-print Classic F1 enclosure

The [five STL files](stl/) are the verified print meshes for the enclosure. The fit coupon reproduces the two bearing seats. [Print orientations and assembly](../ASSEMBLY.md)

`cad/` contains the same parts and the purchased hardware in assembled positions for the tscircuit viewer. The [assembled GLB](assembled.glb) and [exploded GLB](exploded.glb) include the routed F1 board, bearing, display and harness. GLBs use metres and Y-up coordinates. Print and viewer meshes use millimetres.

The [engineering drawing](classic-f1-service.svg) uses the same native service stages as the 3D preview. The upper and underside screws are separate meshes so they can move independently. The LCD mesh retains the display artwork as a closed cosmetic surface for Core's collision checks.

The five-print revision combined the fixed display carrier and bezel, moved the chassis fasteners to the underside, and opened the front PCB removal path. Final CAD checks confirmed five watertight prints, four display support contacts, and clearance for the button stroke and service motions. The [check record](checks.json) describes the nominal CAD checks.

[Purchased-part model provenance](vendor/README.md)
