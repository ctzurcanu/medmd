---
title: "Adjuvant tamoxifen"
license: cc0-1.0
diagram:
  summary: "Review endocrine therapy for estrogen receptor positive breast cancer with an oncology team."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Breast cancer"}, {"name": "CYP2D6"}, {"name": "Tamoxifen"}]
  specialties: ["Oncology", "Clinical pharmacology"]
  systems: ["Reproductive system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    result: ["cpic-100415/r8739292", "cpic-100415/r8739308", "cpic-100415/r8739309", "cpic-100415/r8739312", "cpic-100415/r8739313"]
    action0x0: ["cpic-100415/r8739292"]
    action0x1: ["cpic-100415/r8739308", "cpic-100415/r8739309"]
    action0x2: ["cpic-100415/r8739312"]
    action0x3: ["cpic-100415/r8739313"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Adjuvant tamoxifen" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Adjuvant tamoxifen • CYP2D6<br/>result?"}
    action0x0["Use usual dosing and avoid<br/>moderate or strong CYP2D6<br/>inhibitors"]
    result -->|"Ultrarapid or Normal"| action0x0
    action0x1["Consider an alternative<br/>endocrine regimen based on<br/>menopausal status"]
    result -->|"Intermediate"| action0x1
    action0x2["Recommend alternative endocrine<br/>therapy based on menopausal<br/>status"]
    result -->|"Poor"| action0x2
    action0x3["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x3
```

See the recommendation for ovarian suppression when using an aromatase inhibitor before menopause. Review inhibitors and the reported activity score with oncology.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251458), accessed 30 December 2026. Related PubMed record 29385237.
