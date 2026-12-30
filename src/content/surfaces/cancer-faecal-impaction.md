---
title: "Overflow diarrhoea and faecal impaction in cancer"
license: nci-text
diagram:
  summary: "Identify retained stool and check when rectal assessment or treatment could cause harm."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Faecal impaction" }, { name: "Diarrhoea" }]
  specialties: [Oncology, Gastroenterology, Palliative care]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [nci-gi-complications-hp/overflow]
    exam: [nci-gi-complications-hp/impaction-exam]
    immune: [nci-gi-complications-hp/immune]
    avoid: [nci-gi-complications-hp/immune]
    risk: [nci-gi-complications-hp/rectal]
    agent: [nci-gi-complications-hp/rectal]
    imaging: [nci-gi-complications-hp/impaction-imaging]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Overflow diarrhoea and faecal impaction in cancer" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: colon, label: Large intestine, select: ['HA:large-intestine'], view: front }
links:
  - { from: 'box:start', to: colon, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cancer with constipation followed<br/>by leakage or loose stool"] --> exam["Consider impaction<br/>Review bowel history and abdomen"]
  exam --> immune{"Immunocompromised?"}
  immune -->|yes| avoid["Avoid rectal examination,<br/>enemas and suppositories"]
  immune -->|no| risk{"At risk of low platelets,<br/>low white cells or mucositis?"}
  risk -->|yes| agent["Avoid rectal treatments"]
  agent --> imaging["Abdominal X-ray can help<br/>assess retained stool"]
  avoid --> imaging
  risk -->|no| imaging
```

Point at a box to see its supporting recommendation.

This pathway addresses possible overflow and precautions. A negative risk screen alone does not establish that rectal treatment is appropriate.
