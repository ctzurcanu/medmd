---
title: "Sertraline"
license: cc0-1.0
diagram:
  summary: "Use both available CYP2B6 and CYP2C19 reports to assess the starting dose, titration and maintenance."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Depression"}, {"name": "CYP2B6"}, {"name": "CYP2C19"}, {"name": "Sertraline"}]
  specialties: ["Psychiatry", "Clinical pharmacology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100413/r8739238", "cpic-100413/r8739239", "cpic-100413/r8739235", "cpic-100413/r8739242", "cpic-100413/r8739240", "cpic-100413/r8739236", "cpic-100413/r8739217", "cpic-100413/r8739218", "cpic-100413/r8739214", "cpic-100413/r8739219", "cpic-100413/r8739215", "cpic-100413/r8739231", "cpic-100413/r8739228", "cpic-100413/r8739229", "cpic-100413/r8739232", "cpic-100413/r8739233", "cpic-100413/r8739252", "cpic-100413/r8739249", "cpic-100413/r8739250", "cpic-100413/r8739254", "cpic-100413/r8739269", "cpic-100413/r8739263", "cpic-100413/r8739273", "cpic-100413/r8739267", "cpic-100413/r8739271", "cpic-100413/r8739270", "cpic-100413/r8739264", "cpic-100413/r8739274", "cpic-100413/r8739268"]
    gene0: ["cpic-100413/r8739238", "cpic-100413/r8739239", "cpic-100413/r8739235", "cpic-100413/r8739242", "cpic-100413/r8739240", "cpic-100413/r8739236"]
    action0x0: ["cpic-100413/r8739238", "cpic-100413/r8739239", "cpic-100413/r8739235", "cpic-100413/r8739242", "cpic-100413/r8739232", "cpic-100413/r8739273", "cpic-100413/r8739267"]
    action0x1: ["cpic-100413/r8739240", "cpic-100413/r8739252", "cpic-100413/r8739249", "cpic-100413/r8739250"]
    action0x2: ["cpic-100413/r8739236", "cpic-100413/r8739217", "cpic-100413/r8739218", "cpic-100413/r8739214", "cpic-100413/r8739219", "cpic-100413/r8739231", "cpic-100413/r8739228", "cpic-100413/r8739229", "cpic-100413/r8739271", "cpic-100413/r8739270", "cpic-100413/r8739264"]
    gene1: ["cpic-100413/r8739217", "cpic-100413/r8739218", "cpic-100413/r8739214", "cpic-100413/r8739219", "cpic-100413/r8739215"]
    action1x1: ["cpic-100413/r8739215"]
    gene2: ["cpic-100413/r8739231", "cpic-100413/r8739228", "cpic-100413/r8739229", "cpic-100413/r8739232", "cpic-100413/r8739233"]
    action2x2: ["cpic-100413/r8739233", "cpic-100413/r8739274", "cpic-100413/r8739268"]
    gene3: ["cpic-100413/r8739252", "cpic-100413/r8739249", "cpic-100413/r8739250", "cpic-100413/r8739254"]
    action3x1: ["cpic-100413/r8739254"]
    gene4: ["cpic-100413/r8739269", "cpic-100413/r8739263", "cpic-100413/r8739273", "cpic-100413/r8739267", "cpic-100413/r8739271", "cpic-100413/r8739270", "cpic-100413/r8739264", "cpic-100413/r8739274", "cpic-100413/r8739268"]
    action4x0: ["cpic-100413/r8739269", "cpic-100413/r8739263"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Sertraline" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart LR
    result{"Sertraline • CYP2C19 result?"}
    gene0{"CYP2B6 result?"}
    result -->|"Intermediate or likely<br/>intermediate"| gene0
    action0x0["Usual start. Consider slower<br/>increases and a lower<br/>maintenance dose"]
    gene0 -->|"Indeterminate, Intermediate, No<br/>result or Normal"| action0x0
    action0x1["Consider a lower start, slower<br/>increases and 50% less<br/>maintenance or another drug"]
    gene0 -->|"Poor"| action0x1
    action0x2["Use the usual recommended<br/>starting dose"]
    gene0 -->|"Rapid or Ultrarapid"| action0x2
    gene1{"CYP2B6 result?"}
    result -->|"Ultrarapid or Rapid"| gene1
    gene1 -->|"Indeterminate, Intermediate, No<br/>result, Normal or Poor"| action0x2
    action1x1["Usual start. Reassess therapy<br/>if response is inadequate"]
    gene1 -->|"Rapid or Ultrarapid"| action1x1
    gene2{"CYP2B6 result?"}
    result -->|"Normal"| gene2
    gene2 -->|"Indeterminate, No result,<br/>Normal, Rapid or Ultrarapid"| action0x2
    gene2 -->|"Intermediate"| action0x0
    action2x2["Consider a lower start, slower<br/>increases and 25% less<br/>maintenance"]
    gene2 -->|"Poor"| action2x2
    gene3{"CYP2B6 result?"}
    result -->|"Poor or likely poor"| gene3
    gene3 -->|"Indeterminate, Intermediate, No<br/>result, Normal, Rapid or<br/>Ultrarapid"| action0x1
    action3x1["Choose an agent less dependent<br/>on both enzymes"]
    gene3 -->|"Poor"| action3x1
    gene4{"CYP2B6 result?"}
    result -->|"No result or Indeterminate"| gene4
    action4x0["No genotype-based<br/>recommendation"]
    gene4 -->|"Indeterminate or No result"| action4x0
    gene4 -->|"Intermediate"| action0x0
    gene4 -->|"Normal, Rapid or Ultrarapid"| action0x2
    gene4 -->|"Poor"| action2x2
```

Check the drug-specific recommendations before changing treatment. A missing result does not establish normal metabolism. At least one test result is required.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 27](https://www.clinpgx.org/guideline/PA166251452), accessed 30 December 2026. Related PubMed records 37032427, 25974703.
