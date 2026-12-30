---
title: "Hepatitis B vaccination with isolated core antibody"
license: us-government-work
diagram:
  summary: "Use the response to one dose to decide whether the full series is needed in a person with HIV."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Hepatitis B"}]
  specialties: ["Infectious diseases", "Preventive medicine"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-oi-adult/hiv-isolated-core-vaccine-1"]
    n1: ["nih-hiv-oi-adult/hiv-isolated-core-vaccine-2"]
    n2: ["nih-hiv-oi-adult/hiv-isolated-core-vaccine-3"]
    n3: ["nih-hiv-oi-adult/hiv-isolated-core-vaccine-4"]
    n4: ["nih-hiv-oi-adult/hiv-isolated-core-vaccine-5"]
    n5: ["nih-hiv-oi-adult/hiv-isolated-core-vaccine-6"]
    n6: ["nih-hiv-oi-adult/hiv-isolated-core-vaccine-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hepatitis B vaccination with isolated core antibody" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Isolated anti-HBc with negative<br/>HBsAg and anti-HBs"]
    n1["Give one dose of hepatitis B<br/>vaccine"]
    n2{"Can quantitative anti-HBs be<br/>measured 1 to 2 months later?"}
    n3{"Is anti-HBs at least 100 mIU<br/>per mL?"}
    n4["No further hepatitis B vaccine<br/>doses are needed now"]
    n5["Complete the series and retest<br/>anti-HBs"]
    n6["Complete the series and check<br/>qualitative anti-HBs"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n6
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
