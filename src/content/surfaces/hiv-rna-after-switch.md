---
title: "Viral load after changing HIV treatment"
license: us-government-work
diagram:
  summary: "Choose when to measure HIV RNA after a switch and when to return to routine surveillance."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-adult/hiv-rna-after-switch-1"]
    n1: ["nih-hiv-adult/hiv-rna-after-switch-2"]
    n2: ["nih-hiv-adult/hiv-rna-after-switch-3"]
    n3: ["nih-hiv-adult/hiv-rna-after-switch-4"]
    n4: ["nih-hiv-adult/hiv-rna-after-switch-5"]
    n5: ["nih-hiv-adult/hiv-rna-after-switch-6"]
    n6: ["nih-hiv-adult/hiv-rna-after-switch-7"]
    n7: ["nih-hiv-adult/hiv-rna-after-switch-8"]
    n8: ["nih-hiv-adult/hiv-rna-after-switch-9"]
    n9: ["nih-hiv-adult/hiv-rna-after-switch-10"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Viral load after changing HIV treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Why is the regimen changing?"}
    n1["Measure HIV RNA before the<br/>change"]
    n2["Measure HIV RNA within 4 to 8<br/>weeks of the change"]
    n3{"Is the virus undetectable?"}
    n4["Repeat every 3 to 4 months or<br/>sooner if needed"]
    n5["After more than a year of<br/>suppression, consider six-month<br/>intervals if stable with<br/>reliable adherence"]
    n6["Assess adherence, interactions<br/>and resistance"]
    n7{"Is suppression feasible?"}
    n8["Repeat every 4 to 8 weeks until<br/>undetectable"]
    n9["Monitor at least every 3 months<br/>with specialist care"]
    n0 -->|"Virologic failure"| n1
    n0 -->|"Simplification or toxicity during suppression"| n2
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
    n4 --> n5
    n6 --> n7
    n7 -->|"Yes"| n8
    n7 -->|"No"| n9
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
