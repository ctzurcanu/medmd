---
title: "Trauma therapy for children and adolescents with PTSD"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Choosing between trauma-focused cognitive behavioural therapy and EMDR, and preparing for group sessions."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Post-traumatic stress disorder" }]
  specialties: [Psychiatry, Paediatrics]
  systems: [Nervous system, Mental health]
  stages: [Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: [who-mhgap-2023/STR2]
    trained: [who-mhgap-2023/STR2-provider]
    choice: [who-mhgap-2023/STR2, who-mhgap-2023/STR2-format]
    emdr: [who-mhgap-2023/STR2]
    cbt: [who-mhgap-2023/STR2]
    format_: [who-mhgap-2023/STR2]
    solo: [who-mhgap-2023/STR2]
    prepare: [who-mhgap-2023/STR2-format]
    group_: [who-mhgap-2023/STR2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Trauma therapy for children and adolescents with PTSD" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child or adolescent with PTSD"] --> trained["Arrange care with a provider trained<br/>and competent in the chosen method"]
  trained --> choice{"Which therapy is available<br/>and suitable?"}
  choice -->|EMDR| emdr["Offer eye movement desensitisation<br/>and reprocessing"]
  choice -->|trauma-focused CBT| cbt["Offer face-to-face cognitive<br/>behavioural therapy focused on trauma"]
  cbt --> format_{"Which format?"}
  format_ -->|individual| solo["One-to-one sessions"]
  format_ -->|group| prepare["Assess and prepare each<br/>participant individually"]
  prepare --> group_["Group sessions"]
```

Point at a box to see its supporting recommendation.

Both therapies are WHO options for post-traumatic stress disorder (PTSD). Lay providers need thorough training and close supervision.
