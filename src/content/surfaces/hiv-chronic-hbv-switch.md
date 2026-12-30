---
title: "Protecting hepatitis B treatment during an HIV regimen switch"
license: us-government-work
diagram:
  summary: "Keep hepatitis B suppressed when changing antiretrovirals in an HBsAg-positive patient."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Chronic hepatitis B"}]
  specialties: ["Infectious diseases", "Hepatology"]
  systems: ["Immune system", "Digestive system"]
  stages: ["Treatment"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-adult/hiv-chronic-hbv-switch-1"]
    n1: ["nih-hiv-adult/hiv-chronic-hbv-switch-2"]
    n2: ["nih-hiv-adult/hiv-chronic-hbv-switch-3"]
    n3: ["nih-hiv-adult/hiv-chronic-hbv-switch-4"]
    n4: ["nih-hiv-adult/hiv-chronic-hbv-switch-5"]
    n5: ["nih-hiv-adult/hiv-chronic-hbv-switch-6"]
    n6: ["nih-hiv-adult/hiv-chronic-hbv-switch-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Protecting hepatitis B treatment during an HIV regimen switch" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Chronic hepatitis B and HIV<br/>with a planned regimen change"]
    n1{"Can tenofovir be retained?"}
    n2["Prefer tenofovir alafenamide or<br/>disoproxil with emtricitabine<br/>or lamivudine in the new<br/>regimen"]
    n3{"Is hepatitis B resistant to<br/>lamivudine?"}
    n4["Avoid entecavir and obtain<br/>specialist advice before<br/>changing therapy"]
    n5["Consider entecavir only<br/>alongside fully suppressive HIV<br/>treatment"]
    n6["Never rely on lamivudine or<br/>emtricitabine alone for<br/>hepatitis B"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n5 --> n6
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
