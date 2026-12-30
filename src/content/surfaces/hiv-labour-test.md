---
title: "An unexpected HIV test result during labour"
license: us-government-work
diagram:
  summary: "Act on a reactive rapid screen while confirmatory testing proceeds and recognise a possible early infection."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection in pregnancy"}]
  specialties: ["Obstetrics", "Infectious diseases"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["nih-hiv-perinatal/hiv-labour-test-1"]
    n1: ["nih-hiv-perinatal/hiv-labour-test-2"]
    n2: ["nih-hiv-perinatal/hiv-labour-test-3"]
    n3: ["nih-hiv-perinatal/hiv-labour-test-4"]
    n4: ["nih-hiv-perinatal/hiv-labour-test-5"]
    n5: ["nih-hiv-perinatal/hiv-labour-test-6"]
    n6: ["nih-hiv-perinatal/hiv-labour-test-7"]
    n7: ["nih-hiv-perinatal/hiv-labour-test-8"]
    n8: ["nih-hiv-perinatal/hiv-labour-test-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "An unexpected HIV test result during labour" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["HIV status undocumented or<br/>early negative test with<br/>ongoing risk and no<br/>third-trimester retest"]
    n1["Offer expedited testing during<br/>labour"]
    n2{"Is the initial test reactive?"}
    n3["Presume HIV pending<br/>confirmation and begin<br/>intravenous zidovudine<br/>immediately"]
    n4["Obtain confirmatory testing and<br/>urgent expert advice for<br/>maternal and newborn treatment"]
    n5["Avoid starting breastfeeding<br/>while HIV remains unconfirmed"]
    n6{"Recent exposure or possible<br/>acute infection?"}
    n7["Obtain HIV RNA despite the<br/>negative screening test"]
    n8["No further testing is required<br/>for this specimen"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n6
    n3 --> n4
    n4 --> n5
    n6 -->|"Yes"| n7
    n6 -->|"No"| n8
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
