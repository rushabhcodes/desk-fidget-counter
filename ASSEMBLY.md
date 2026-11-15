# Assemble the desk fidget counter

The assembly uses an F1 PCB, a 6712ZZ bearing (60 mm bore × 75 mm OD × 7 mm), a Waveshare 19192 round LCD, and the keyed H1 display harness. Connect H1 straight through, pins 1–8, with 44 ± 1 mm free wire between the rear housing exits. [Display module](https://www.waveshare.com/product/1.28inch-lcd-module.htm) · [Wiring and cable parts](manufacturing/WIRING.md)

## Print the enclosure

| Part | Print and assembly notes |
| --- | --- |
| [Base](mechanical/stl/base.stl) | Print floor down. Clear the underside screw recesses, PCB lift channel and button guides. |
| [Rotor carrier](mechanical/stl/rotor-carrier.stl) | Use the supplied orientation. Keep support contact off the bearing seat and button guides. |
| [Grip](mechanical/stl/knob.stl) | Print face down. Clear all 48 slots. Test the track material for opacity at 950 nm. |
| [Display mount](mechanical/stl/display-mount.stl) | Print bezel face down. Inspect the glass relief and both screw bores. |
| [Button cap](mechanical/stl/button-cap.stl) | Print ears down. Keep the rail and stop faces clear of supports. |

Use the [bearing fit coupon](mechanical/stl/fit-coupon.stl) with the actual bearing before printing the carrier and grip. It checks the nominal Ø60.00 mm post and Ø75.00 mm pocket. The bearing should seat with light, even hand pressure and turn freely. Adjust fit compensation locally to preserve the optical track and fastener positions.

## Put it together

1. Tap the two rotor-carrier pilots and the two display pilots with an M2 × 0.4 tap. Prepare four Ø4 mm and two Ø2.6 mm PCB capture pads from 1.57 mm PORON 4701-30-20062-04. Apply 0.05 mm 3M 467MP adhesive. Make two button-return stacks using two 2 × 1.6 mm foam pieces each. Bond the layers and backing, leaving the front contact faces free.
2. Place the PCB on the base locating pegs and fit the button between the guides with the two return stacks behind its ears. Seat the rotor carrier and fit two DIN 965 M2 × 8 screws from the underside. Seat the bearing and grip. Check that the button returns and the grip turns freely.
3. Check H1 continuity and polarity, connect it to J6, and seat the display on all four rear bosses. Fit the combined display mount with two DIN 965 M2 × 10 screws. Let it bottom on the screw supports and keep pressure off the glass. Check the 0.8 mm rotating seam, cable clearance and USB-C plug access.
4. Flash the board, initialize FRAM with a three-second hold, and check count-only and scrolling modes. Verify switch closure and return at the center and both sides of the cap. [Firmware and programming](firmware/README.md)

## Service

Unplug USB. Remove the two upper screws and lift the display mount. Support the display while pulling the H1 plug toward the center of the PCB to disconnect it from J6. Lift the display and harness. Remove the underside screws and lift the grip, bearing and rotor carrier together. Support the loose button as you lift the board through the front clearance channel.

The [engineering drawing](mechanical/classic-f1-service.svg) labels each assembly layer. The native 3D view separates the base from the stationary PCB and shows H1 disengaging before the display lifts. The playback treats the harness as a rigid part.

The reviewed CAD uses nominal fits. First-build checks include cable slack, button return force, bearing retention and screen pressure. [Assembled model](mechanical/assembled.glb) · [Exploded model](mechanical/exploded.glb)
