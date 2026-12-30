---
title: "HIV RNA monitoring during pregnancy"
license: us-government-work
diagram:
  summary: "Time checks around treatment changes, viral suppression and delivery planning."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection in pregnancy"}]
  specialties: ["Obstetrics", "Infectious diseases"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Follow-up"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["nih-hiv-perinatal/hiv-pregnancy-rna-1"]
    n1: ["nih-hiv-perinatal/hiv-pregnancy-rna-2"]
    n2: ["nih-hiv-perinatal/hiv-pregnancy-rna-3"]
    n3: ["nih-hiv-perinatal/hiv-pregnancy-rna-4"]
    n4: ["nih-hiv-perinatal/hiv-pregnancy-rna-5"]
    n5: ["nih-hiv-perinatal/hiv-pregnancy-rna-6"]
    n6: ["nih-hiv-perinatal/hiv-pregnancy-rna-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "HIV RNA monitoring during pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review prior HIV RNA and<br/>measure it at the first<br/>antenatal visit"]
    n1{"Starting or changing<br/>antiretrovirals?"}
    n2["Repeat HIV RNA in 2 to 4 weeks"]
    n3{"Is HIV RNA undetectable?"}
    n4["Check at least every 3 months<br/>and more often for adherence<br/>concerns"]
    n5["Review treatment and monitor<br/>monthly until undetectable or<br/>more often if needed"]
    n6["Check around 36 weeks or within<br/>4 weeks before planned birth to<br/>guide delivery and newborn care"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n6
    n5 --> n6
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
