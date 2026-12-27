---
title: 'Acute severe ulcerative colitis'
license: cc-by-4.0
diagram:
  summary: 'Steroids, the day 3 check, rescue treatment and surgery.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Ulcerative colitis' }, { name: 'Inflammatory bowel disease' }]
  specialties: [Gastroenterology, Surgery, Emergency medicine]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    bad: [wses-ibd-2021/surg, wses-ibd-2021/mega]
    surg: [wses-ibd-2021/surg, wses-ibd-2021/colect]
    med: [wses-ibd-2021/team, wses-ibd-2021/lmwh, wses-ibd-2021/abx]
    day: [wses-ibd-2021/day3]
    go: none
    res: [wses-ibd-2021/rescue]
    res2: [wses-ibd-2021/colect]
    op: [wses-ibd-2021/colect]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Acute severe ulcerative colitis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
links:
  - { from: 'box:start', to: large-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Acute severe<br/>ulcerative colitis"] --> bad{"Perforation, massive bleeding,<br/>peritonitis, or toxic megacolon<br/>and critically ill?"}
  bad -->|yes| surg["Surgery<br/>without delay"]
  bad -->|no| med["Intravenous steroids, heparin<br/>against clots; antibiotics<br/>only for infection"]
  med --> day{"Better by<br/>day 3?"}
  day -->|yes| go["Continue with the<br/>gastroenterologist"]
  day -->|no| res["Consider infliximab<br/>or ciclosporin"]
  res --> res2{"Better?"}
  res2 -->|yes| go
  res2 -->|no| op["Colectomy with<br/>ileostomy"]
```

Point at a box to see the recommendation behind it.

Decisions are shared between gastroenterologist and surgeon throughout.
