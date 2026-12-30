---
title: "OCT angiography for suspected type 1 macular neovascularisation"
license: cc-by-4.0
diagram:
  summary: "Assess a shallow pigment epithelial detachment in age-related macular degeneration using the European imaging consensus."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Age-related macular degeneration"}]
  specialties: ["Ophthalmology"]
  systems: ["Sense organs"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["europe-octa-amd-2026/macular-neovascularisation-octa-1"]
    n1: ["europe-octa-amd-2026/macular-neovascularisation-octa-2"]
    n2: ["europe-octa-amd-2026/macular-neovascularisation-octa-3"]
    n3: ["europe-octa-amd-2026/macular-neovascularisation-octa-4"]
    n4: ["europe-octa-amd-2026/macular-neovascularisation-octa-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "OCT angiography for suspected type 1 macular neovascularisation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Shallow irregular pigment<br/>epithelial detachment on<br/>structural OCT. Deposits can<br/>mimic new vessels"]
    n1["Acquire a 3 by 3 or 6 by 6 mm<br/>macular OCT angiography scan"]
    n2["Review cross-sections for flow<br/>between the retinal pigment<br/>epithelium and Bruch’s membrane<br/>matching the reflective<br/>material"]
    n3["Check for projection artefacts<br/>before interpreting apparent<br/>flow"]
    n4["Review the vascular pattern en<br/>face using the outer retina to<br/>choriocapillaris or pigment<br/>epithelium slab"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 --> n4
```

Independent adaptation of selected text from [Neri et al. (2026)](https://doi.org/10.1007/s00417-026-07194-4) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
