---
title: 'Unexplained infertility'
license: cc-by-nc-3.0-igo
diagram:
  summary: 'Waiting first, then stimulated insemination, then IVF.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Infertility' }]
  specialties: [Gynaecology]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Couples]
  boxes:
    start: [who-infertility-2025/def]
    wait: [who-infertility-2025/wait, who-infertility-2025/life]
    one: [who-infertility-2025/wait]
    siui: [who-infertility-2025/siui]
    two: [who-infertility-2025/siui]
    ivf: [who-infertility-2025/ivf, who-infertility-2025/icsi]
    ok: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Unexplained infertility' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["12 months without pregnancy,<br/>both partners' findings normal"] --> wait["Wait, with advice on lifestyle<br/>and fertile days"]
  wait --> one{"Pregnant?"}
  one -->|yes| ok(["Pregnancy care"])
  one -->|no| siui["Insemination with clomiphene<br/>or letrozole"]
  siui --> two{"Pregnant?"}
  two -->|yes| ok
  two -->|no| ivf["IVF, without ICSI"]
```

Point at a box to see the recommendation behind it.

WHO suggests against insemination without stimulation, and against stimulation with timed intercourse, as the first step.
