---
title: "Timing resistance tests after HIV treatment fails"
license: us-government-work
diagram:
  summary: "Account for previous long-acting treatment and mutations missed after a drug interruption."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-adult/hiv-resistance-timing-1"]
    n1: ["nih-hiv-adult/hiv-resistance-timing-2"]
    n2: ["nih-hiv-adult/hiv-resistance-timing-3"]
    n3: ["nih-hiv-adult/hiv-resistance-timing-4"]
    n4: ["nih-hiv-adult/hiv-resistance-timing-5"]
    n5: ["nih-hiv-adult/hiv-resistance-timing-6"]
    n6: ["nih-hiv-adult/hiv-resistance-timing-7"]
    n7: ["nih-hiv-adult/hiv-resistance-timing-8"]
    n8: ["nih-hiv-adult/hiv-resistance-timing-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Timing resistance tests after HIV treatment fails" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Virologic failure requiring<br/>drug resistance assessment"]
    n1{"Has the patient ever received<br/>long-acting cabotegravir with<br/>rilpivirine?"}
    n2["Include integrase genotyping<br/>regardless of time since the<br/>last injection"]
    n3{"Is the failing non-long-acting<br/>regimen still being taken?"}
    n4["Obtain resistance testing while<br/>the patient is taking it"]
    n5{"Did treatment stop within the<br/>past 4 weeks?"}
    n6["Obtain resistance testing now<br/>within the four-week window"]
    n7["Testing can still help but may<br/>miss prior resistance"]
    n8["Incorporate earlier results<br/>even if mutations are no longer<br/>detected"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
    n7 --> n8
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
