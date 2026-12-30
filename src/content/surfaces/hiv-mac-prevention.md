---
title: "Primary prevention of disseminated MAC"
license: us-government-work
diagram:
  summary: "Identify people who still need prophylaxis against Mycobacterium avium complex."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Disseminated Mycobacterium avium complex"}]
  specialties: ["Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-oi-adult/hiv-mac-prevention-1"]
    n1: ["nih-hiv-oi-adult/hiv-mac-prevention-2"]
    n2: ["nih-hiv-oi-adult/hiv-mac-prevention-3"]
    n3: ["nih-hiv-oi-adult/hiv-mac-prevention-4"]
    n4: ["nih-hiv-oi-adult/hiv-mac-prevention-5"]
    n5: ["nih-hiv-oi-adult/hiv-mac-prevention-6"]
    n6: ["nih-hiv-oi-adult/hiv-mac-prevention-7"]
    n7: ["nih-hiv-oi-adult/hiv-mac-prevention-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Primary prevention of disseminated MAC" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Starting effective<br/>antiretroviral therapy<br/>immediately or continuing fully<br/>suppressive therapy?"}
    n1["No routine primary MAC<br/>prophylaxis is needed"]
    n2{"CD4 below 50 cells per cubic<br/>millimetre with untreated HIV,<br/>persistent viraemia or no<br/>suppressive option?"}
    n3["Assess for disseminated MAC<br/>before prescribing prophylaxis"]
    n4["If a blood culture was needed,<br/>wait for the result"]
    n5{"Has active disease been<br/>excluded?"}
    n6["Provide primary prophylaxis and<br/>stop once continuing fully<br/>suppressive therapy"]
    n7["Evaluate for treatment of<br/>active disease before<br/>considering prophylaxis"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n1
    n3 --> n4
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
