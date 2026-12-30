---
title: "Persistent detectable HIV RNA on treatment"
license: us-government-work
diagram:
  summary: "Distinguish low-level viraemia from virologic failure when planning resistance testing."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-adult/hiv-persistent-viraemia-1"]
    n1: ["nih-hiv-adult/hiv-persistent-viraemia-2"]
    n2: ["nih-hiv-adult/hiv-persistent-viraemia-3"]
    n3: ["nih-hiv-adult/hiv-persistent-viraemia-4"]
    n4: ["nih-hiv-adult/hiv-persistent-viraemia-5"]
    n5: ["nih-hiv-adult/hiv-persistent-viraemia-6"]
    n6: ["nih-hiv-adult/hiv-persistent-viraemia-7"]
    n7: ["nih-hiv-adult/hiv-persistent-viraemia-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Persistent detectable HIV RNA on treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Confirm persistent viraemia and<br/>check adherence, food<br/>requirements and interactions"]
    n1{"What is the repeated HIV RNA<br/>level in copies per mL?"}
    n2["Usually keep the regimen and<br/>check HIV RNA at least every 3<br/>months"]
    n3["Assess as virologic failure and<br/>request resistance testing"]
    n4{"Is an informative resistance<br/>result available?"}
    n5["Review cumulative resistance<br/>and drug history before<br/>selecting active agents"]
    n6["Testing may fail at low levels,<br/>especially below 500 copies per<br/>mL"]
    n7["Discuss individually whether a<br/>fully suppressive alternative<br/>can be constructed"]
    n0 --> n1
    n1 -->|"Below 200"| n2
    n1 -->|"200 or more"| n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
    n6 --> n7
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
