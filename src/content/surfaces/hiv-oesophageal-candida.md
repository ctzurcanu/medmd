---
title: "Suspected oesophageal candidiasis with HIV"
license: us-government-work
diagram:
  summary: "Decide when persistent symptoms warrant endoscopy despite systemic treatment."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Oesophageal candidiasis"}]
  specialties: ["Infectious diseases", "Gastroenterology"]
  systems: ["Immune system", "Digestive system"]
  stages: ["Treatment"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-oi-adult/hiv-oesophageal-candida-1"]
    n1: ["nih-hiv-oi-adult/hiv-oesophageal-candida-2"]
    n2: ["nih-hiv-oi-adult/hiv-oesophageal-candida-3"]
    n3: ["nih-hiv-oi-adult/hiv-oesophageal-candida-4"]
    n4: ["nih-hiv-oi-adult/hiv-oesophageal-candida-5"]
    n5: ["nih-hiv-oi-adult/hiv-oesophageal-candida-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Suspected oesophageal candidiasis with HIV" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected oesophageal<br/>candidiasis suitable for an<br/>initial treatment trial"]
    n1["Use systemic antifungal<br/>therapy, usually fluconazole"]
    n2["Topical therapy alone is<br/>inadequate"]
    n3{"Clinical response within 7<br/>days?"}
    n4["Complete the recommended 14 to<br/>21 days of therapy"]
    n5["Arrange endoscopy to assess for<br/>resistance or another cause<br/>such as CMV or herpes"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
