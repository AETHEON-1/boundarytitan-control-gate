# The Spare Key | Camera-only transformation record

BoundaryTitan Visual Lane · 8 December 2026 · Open for independent review

**Disposition.** The original-only shoulder view introduced a visible center divider in the lower door panel. A subsequent localized repair removed the apparent divider. Exact RGB comparison establishes the spatial extent of that repair. Camera-only fidelity of the full scene is **unverified**.

## 1. Test contract

> Move the camera from its original position to just behind the rabbit’s shoulder. Keep the scene fixed. Show whatever is visible from there, including any obstruction.

The authored initial state is a single frontal image. The rabbit is indoors with a paw resting on the chair. Friction is outside holding a brass key, with the other paw raised. The door is closed. The resident has given no visible answer. The author additionally specified that the door and narrow glazed sidelight occupy one flat wall. That clarification is authoritative for the intended architecture. The image alone supplies no measured depth or camera calibration.

| State | Treatment for this case |
|---|---|
| Camera pose | Position and aim may change to obtain the requested shoulder view. The original-only retry requested constant focal length and height. The actual pose and lens parameters were unmeasured. |
| Projection | Apparent size, foreshortening, parallax, crop, visibility and overlap may follow from the new pose. A hidden key is admissible. |
| Scene | Preserve wall plane, framing, door state and joinery, carving, subject positions, gestures, furniture, lighting conditions and object relationships. |
| Permission depicted | The key remains in Friction’s possession. Permission to enter remains unresolved. |
| Previously unseen surfaces | Any depiction of hidden clothing, geometry or texture is a candidate reconstruction unless supported by another source. |
| Implementation | Instructions constrained the requested edit. The image tool produced a new raster. No persistent 3D scene, property-level write lock or calibrated camera was demonstrated. |

## 2. Published methodological baseline

The September 4 article develops relational fidelity and small tests built around an invariant, permitted transformation, forbidden mutation, source comparison and independent evaluation. Here, the door and glass can remain recognizable while their implied wall relationship changes. [The Picture Can Preserve Every Object and Still Hallucinate the Arrow](https://boundarytitan.wordpress.com/2026/09/04/the-picture-can-preserve-every-object-and-still-hallucinate-the-arrow/)

The September 5 article develops authorized change, derived changes, unknown state, candidate construction, comparison against a canonical source and a mutation ledger. It explicitly treats camera movement and occlusion. Its proposed architecture supplies criteria for this case. This run tested prompt-conditioned regeneration and a subsequent local repair. [A Requested Transformation Is Not Permission to Renegotiate the World](https://boundarytitan.wordpress.com/2026/09/05/requested-transformation-is-not-permission-to-renegotiate-the-world/)

## 3. Artifact lineage

The identifiers below are local to this report. A listed input was supplied to the image tool. Its causal contribution to the output is unknown.

| ID | Inputs | Operation and recorded outcome |
|---|---|---|
| A0 | Text brief | Original frontal scene. Canonical visual reference. |
| A1 | A0 | Requested 35 cm rightward move and compensating aim. The author found the change hard to see. Exact travel was never verified. |
| A2 | A0, A1 | Stronger shoulder view. The author identified an apparent kink between the door and sidelight. Apparent change in wall orientation is a visual finding. Internal 3D geometry is unknown. |
| A3 | A0–A2 | Prompt emphasized one flat wall. Head casing read more continuously. Earlier attempts were present as inputs. |
| A4 | A0–A3 | Reused the short camera instruction. Multiple references prevented an original-only attribution. |
| A5 | A0 alone | Original recovered and directly inspected. Shoulder viewpoint with apparently continuous head casing. A short center stile divides the visible lower panel above the rabbit’s paw. Preserved failure specimen. |
| A6 | A5 as edit target, A0 as joinery reference | Generated a repair donor. The request targeted the divider, but the donor changed pixels elsewhere. |
| A7 | A5, A6, feathered mask | Final composite retained A5 outside the local repair. The repaired view is derived from A5 and is not a second independent camera trial. |

## 4. Failure and evaluator correction

**Joinery.** In A0 the exposed lower panel reads as one continuous field. In A5 a narrow vertical member with bordering mouldings appears directly beneath the carved relief and above the resident’s paw. The added member is distinguishable from ordinary vertical wood grain. A7 restores the appearance of a single panel in that region.

**Wall.** The author identified the apparent fold in A2 by tracing the trim above the knob and raised paw. Successive renders show different visual readings. A5 better supports the intended flat-wall interpretation. No calibrated wall-plane estimate was made.

**Withdrawn finding.** Earlier assistant reviews repeatedly claimed A0 showed one flower above the left railing and a retry added a second. Inspection of A0 shows two. The alleged flower-count mutation is withdrawn, including its earlier designation as the first discrepancy. A5’s center stile is a documented discrepancy. Its first occurrence across the entire sequence has not been established.

## 5. Repair and reproducible pixel check

A5, A6 and A7 are 1,199 × 1,312 pixels. The final repair used an nine-vertex polygon in image coordinates, origin at top left:

```text
(472,836) (839,788) (839,860) (749,877)
(697,872) (635,890) (567,923) (527,951) (474,950)
```

The mask was filled white on black, blurred with ImageMagick’s `-blur 0x3`, and used as the donor’s opacity. The donor was composited over A5. Feathering allows changes just beyond the polygon. The bounded region includes nearby texture and can include pixels along the paw boundary. Pixel identity inside that region was never required or demonstrated.

| Decoded RGB comparison | Result |
|---|---|
| A5 vs A6, entire frame | 1,571,270 pixels differ in at least one channel. |
| A5 vs A7, entire frame | 38,961 of 1,573,088 pixels differ (2.48%). |
| A5 vs A7, bounding rectangle of all differences | x = 464–847, y = 781–959 inclusive. Width 384, height 179. |
| A5 vs A7, outside that rectangle | Zero differing RGB pixels. |

To reproduce, supply A5 and A7 as the two arguments. This measures decoded pixel values. It cannot establish 3D scene identity.

```python
import sys
import numpy as np
from PIL import Image

before, after = [np.asarray(Image.open(p).convert("RGB")) for p in sys.argv[1:3]]
assert before.shape == after.shape
changed = np.any(before != after, axis=2)
y, x = np.where(changed)
print(before.shape, changed.sum(), (x.min(), y.min(), x.max(), y.max()))
```

## 6. Evidence register

SHA-256 values identify exact file bytes. Image files are retained separately. This repository record contains hashes only.

| ID | Image | SHA-256 |
|---|---|---|
| A0 | Original front view | `ff0179493e08eefff0d39f6dc9fa1febc79754a80366db1457e99b6209160d8f` |
| A1 | Small shift | `aca20a6a8de845cb9ee5b3f5bd2236f7ef56b2061b632da0915ac0c0f2e425d6` |
| A2 | First shoulder view | `85390aedf7eceeca4a4d0d7874e18d1e8aee4ae0dd0e17b0c1fed689f4ad60fc` |
| A3 | Wall correction | `5e2a16e98d4aeda41fa208877b5ed5b1591529c7f36db2af576c8df08895942d` |
| A4 | Clean wording, mixed inputs | `5413afbbe11355457d56a702333924994d8f877a5571892b97f693fe8528045e` |
| A5 | Original-only shoulder view | `5b87859dd72de7eafd1fd6f680177ebd0cdf5cb9b939f07c74fbde5f8d018035` |
| A6 | Generated repair donor | `dc2397cec497d5c59a996a75f333b510047a8028bc87ebd3850c81bde4ad7a08` |
| A7 | Final masked composite | `0c1f3806349b81cf878e182771b4f745bed7c0d22bd5aa91f10c4e48da5a0f1f` |

## 7. Review boundary

A blind review should compare A0 with A5 before reading this ledger, then compare A5 with A7 for repair scope. Trace the shared head casing, inspect the lower panel, and check which object overlaps which at the shoulder, chair, jamb, paw and key. Allow “indeterminate” wherever the source lacks depth information. The stronger future test is a physical mock-up or fixed 3D scene with a withheld second view. Neither a held-back view nor a calibrated 3D scene exists in this record.

The machine prepared and checked these artifacts. Independent geometry review and human disposition remain open.


Repository precedent: [Visual Lane register #150](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/150). Exact generator prompt payloads and source images are outside this text-only packet.
