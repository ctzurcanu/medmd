---
title: 'Hepatic encephalopathy'
license: cc-by-nc-3.0
diagram:
  summary: 'Find the trigger, lactulose, and preventing the next episode.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hepatic encephalopathy' }, { name: 'Cirrhosis' }]
  specialties: [Hepatology, Gastroenterology]
  systems: [Digestive system, Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [kasl-varices-2019/hedx]
    sev: none
    oral: [kasl-varices-2019/lac]
    enema: [kasl-varices-2019/lac]
    ok: none
    rif: [kasl-varices-2019/rif, kasl-varices-2019/lt]
    prev: [kasl-varices-2019/heprev, kasl-varices-2019/prot]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hepatic encephalopathy' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
  - { from: 'box:rif', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cirrhosis and confusion:<br/>find and treat the trigger"] --> sev{"Severe<br/>(grade 3 or more)?"}
  sev -->|no| oral["Lactulose by mouth"]
  sev -->|yes| enema["Lactulose<br/>as an enema"]
  oral --> ok{"Better?"}
  enema --> ok
  ok -->|no| rif["Add rifaximin; consider<br/>transplantation"]
  ok -->|yes| prev["Prevent another episode with lactulose;<br/>no long protein restriction"]
```

Point at a box to see the recommendation behind it.

Common triggers include bleeding, infection, constipation and electrolyte disturbance.
