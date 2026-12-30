---
title: "Poor CD4 recovery despite HIV suppression"
license: us-government-work
diagram:
  summary: "Look for reversible causes and protect against complications while viral suppression continues."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-adult/hiv-poor-cd4-recovery-1"]
    n1: ["nih-hiv-adult/hiv-poor-cd4-recovery-2"]
    n2: ["nih-hiv-adult/hiv-poor-cd4-recovery-3"]
    n3: ["nih-hiv-adult/hiv-poor-cd4-recovery-4"]
    n4: ["nih-hiv-adult/hiv-poor-cd4-recovery-5"]
    n5: ["nih-hiv-adult/hiv-poor-cd4-recovery-6"]
    n6: ["nih-hiv-adult/hiv-poor-cd4-recovery-7"]
    n7: ["nih-hiv-adult/hiv-poor-cd4-recovery-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Poor CD4 recovery despite HIV suppression" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Persistently low or falling CD4<br/>count despite suppressed HIV<br/>RNA"]
    n1{"Could another medicine be<br/>lowering white cells or<br/>lymphocytes?"}
    n2["Review withdrawal or<br/>substitution with the<br/>prescriber where feasible"]
    n3["Assess for untreated<br/>coinfections, malignancy and<br/>autoimmune disease"]
    n4{"Is there a treatable cause?"}
    n5["Address the underlying<br/>condition"]
    n6["Maintain effective therapy and<br/>review preventive care and<br/>infection prophylaxis"]
    n7["Avoid adding or switching HIV<br/>drugs solely to raise the CD4<br/>count"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"None found"| n6
    n5 --> n6
    n6 --> n7
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
