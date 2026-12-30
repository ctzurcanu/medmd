---
title: "Reproductive choices in polycystic kidney disease"
license: cc-by-nc-4.0
diagram:
  summary: "Discuss contraception, inherited risk and the need to review tolvaptan before pregnancy."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Autosomal dominant polycystic kidney disease"}]
  specialties: ["Nephrology", "Medical genetics"]
  systems: ["Urinary system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-adpkd/adpkd-family-planning-1"]
    n1: ["cari-adpkd/adpkd-family-planning-2"]
    n2: ["cari-adpkd/adpkd-family-planning-3"]
    n3: ["cari-adpkd/adpkd-family-planning-4"]
    n4: ["cari-adpkd/adpkd-family-planning-5"]
    n5: ["cari-adpkd/adpkd-family-planning-6"]
    n6: ["cari-adpkd/adpkd-family-planning-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reproductive choices in polycystic kidney disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Discuss reproductive goals with<br/>the patient"]
    n1{"Planning pregnancy?"}
    n2["Review blood pressure, kidney<br/>function and previous<br/>pre-eclampsia. Stop tolvaptan<br/>before conception with the<br/>prescriber"]
    n3{"Interested in testing embryos<br/>for the familial condition?"}
    n4["Discuss establishing the<br/>familial variant with genetic<br/>services"]
    n5["Review oestrogen exposure<br/>carefully if polycystic liver<br/>disease is present"]
    n6["Coordinate specialist pregnancy<br/>care with close blood pressure<br/>and urinary infection<br/>monitoring"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"Avoiding pregnancy"| n5
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
    n4 --> n6
```

Adapted from Abdy, St Pierre et al., Internal Medicine Journal, [Caring for Australians and New ZealandeRs with kidney Impairment guideline commentary on kidney disease: improving global outcomes 2025 guidelines for diagnosis and management of autosomal polycystic kidney disease](https://doi.org/10.1111/imj.70411), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). MedMD selected and reworded the recommendations for this flowchart.
