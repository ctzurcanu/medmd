---
title: "Interpreting a genetic test for polycystic kidney disease"
license: cc-by-nc-4.0
diagram:
  summary: "Account for missed variants and decide when relatives need targeted confirmation."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Autosomal dominant polycystic kidney disease"}]
  specialties: ["Nephrology", "Medical genetics"]
  systems: ["Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-adpkd/adpkd-genetic-results-1"]
    n1: ["cari-adpkd/adpkd-genetic-results-2"]
    n2: ["cari-adpkd/adpkd-genetic-results-3"]
    n3: ["cari-adpkd/adpkd-genetic-results-4"]
    n4: ["cari-adpkd/adpkd-genetic-results-5"]
    n5: ["cari-adpkd/adpkd-genetic-results-6"]
    n6: ["cari-adpkd/adpkd-genetic-results-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Interpreting a genetic test for polycystic kidney disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Discuss possible results with<br/>genetics or nephrology before<br/>testing"]
    n1{"Did testing find a causative<br/>variant?"}
    n2["Offer targeted confirmation to<br/>relatives with a similar<br/>presentation"]
    n3["Negative sequencing does not<br/>exclude inherited disease.<br/>Review coverage of PKD1 and<br/>PKD2"]
    n4{"Strong clinical suspicion<br/>remains?"}
    n5["Discuss more extensive testing<br/>such as genome sequencing with<br/>genetics"]
    n6["Reassess clinical and imaging<br/>findings with the treating team"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from Abdy, St Pierre et al., Internal Medicine Journal, [Caring for Australians and New ZealandeRs with kidney Impairment guideline commentary on kidney disease: improving global outcomes 2025 guidelines for diagnosis and management of autosomal polycystic kidney disease](https://doi.org/10.1111/imj.70411), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). MedMD selected and reworded the recommendations for this flowchart.
