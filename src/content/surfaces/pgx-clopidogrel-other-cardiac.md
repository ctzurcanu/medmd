---
title: "Clopidogrel outside ACS and PCI"
license: cc0-1.0
diagram:
  summary: "For cardiovascular indications without acute coronary syndrome or PCI. Several CYP2C19 results have no specific recommendation here."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Coronary artery disease"}, {"name": "CYP2C19"}, {"name": "Clopidogrel"}]
  specialties: ["Cardiology", "Clinical pharmacology"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    result: ["cpic-100411/r8738201", "cpic-100411/r8738204", "cpic-100411/r8738208", "cpic-100411/r8738203", "cpic-100411/r8738206", "cpic-100411/r8738207"]
    action0x0: ["cpic-100411/r8738201", "cpic-100411/r8738204", "cpic-100411/r8738208"]
    action0x1: ["cpic-100411/r8738203"]
    action0x2: ["cpic-100411/r8738206", "cpic-100411/r8738207"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Clopidogrel outside ACS and PCI" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Clopidogrel outside ACS and PCI<br/>• CYP2C19 result?"}
    action0x0["No genotype-based<br/>recommendation"]
    result -->|"Ultrarapid, Rapid, Intermediate<br/>or likely intermediate or<br/>Indeterminate"| action0x0
    action0x1["If selected, use standard<br/>clopidogrel dosing"]
    result -->|"Normal"| action0x1
    action0x2["Avoid clopidogrel if possible.<br/>Use prasugrel or ticagrelor if<br/>eligible"]
    result -->|"Poor or likely poor"| action0x2
```

Use a reported clinical phenotype. Check the evidence for the exact drug, recommendation strength and exceptions.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251443), accessed 30 December 2026. Related PubMed records 23698643, 21716271, 35034351.
