---
title: 'Basal cell carcinoma'
license: cc-by-nc-4.0
diagram:
  summary: 'The most common skin cancer, rarely dangerous.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Carcinoma, basal cell' }]
  specialties: [Dermatology, Oncology]
  systems: [Skin]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Older people]
  boxes:
    start: [ddg-bcc-2023/hist]
    adv: none
    risk: [ddg-bcc-2023/risk]
    low: [ddg-bcc-2023/low]
    oth: [ddg-bcc-2023/r1]
    high: [ddg-bcc-2023/high]
    boa: [ddg-bcc-2023/hh]
    hh: [ddg-bcc-2023/hh]
    pd: [ddg-bcc-2023/pd1]
    fu: [ddg-bcc-2023/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Basal cell carcinoma' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Shiny lump or sore that does<br/>not heal: biopsy"] --> adv{"Deep, very large<br/>or spread?"}
  adv -->|yes| boa["Meeting of specialists: surgery<br/>or radiation possible?"]
  boa -->|no| hh["Hedgehog inhibitor tablets"]
  hh -->|"grows, or not tolerated"| pd["Immunotherapy<br/>(anti-PD-1)"]
  adv -->|no| risk{"Middle of the face, over 2 cm,<br/>returned, unclear edge?"}
  risk -->|no| low["Cut out with<br/>3–5 mm margin"]
  low -->|surgery not wanted| oth["Cream, cold, light or laser<br/>if it is superficial"]
  risk -->|yes| high["Cut out and control the edges<br/>under the microscope"]
  low --> fu["Look at the whole skin every year;<br/>high risk every 3 months"]
  high --> fu
```

Point at a box to see the recommendation behind it.

What counts as high risk is shortened, and creams, cold and light are general knowledge. See [skin cancer](../skin-cancer/).
