---
title: "Palliative care alongside treatment for resistant TB"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How to match symptom relief and social support to needs during active TB treatment."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Multidrug-resistant tuberculosis" }, { name: "Rifampicin-resistant tuberculosis" }]
  specialties: ["Infectious diseases", "Palliative care"]
  systems: ["Respiratory system"]
  stages: ["Treatment"]
  patients: ["Adults", "Adolescents", "Children"]
  boxes:
    start: [who-tb-treatment-2026/palliation]
    plan: [who-tb-treatment-2026/palliation]
    needs: [who-tb-treatment-2026/relief]
    symptoms: [who-tb-treatment-2026/relief]
    family: [who-tb-treatment-2026/relief]
    place: [who-tb-treatment-2026/place]
    privacy: [who-tb-treatment-2026/place]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Palliative care alongside treatment for resistant TB" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", select: ["TA98PULMONARY:male:whole"], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pulmonary TB with multidrug or rifampicin resistance"]
  plan["Continue effective TB therapy and involve trained palliative care staff"]
  needs["Assess symptoms and support needs"]
  symptoms["Address pain, breathlessness or other distress"]
  family["Offer social, emotional or spiritual support as needed"]
  place["Choose home or facility care with the patient"]
  privacy["Protect privacy and address stigma"]
  start --> plan
  plan --> needs
  needs --> symptoms
  needs --> family
  symptoms --> place
  family --> place
  place --> privacy
```

WHO’s recommendation covers pulmonary multidrug-resistant or rifampicin-resistant TB. Palliative support can start before or during effective treatment. Discuss privacy and the risk of stigma when planning home care.
