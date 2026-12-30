---
title: "Clopidogrel for ACS or PCI"
license: cc0-1.0
diagram:
  summary: "For acute coronary syndrome or percutaneous coronary intervention, including elective PCI. Compare standard dosing with a different antiplatelet."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Coronary artery disease"}, {"name": "CYP2C19"}, {"name": "Clopidogrel"}]
  specialties: ["Cardiology", "Clinical pharmacology"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    result: ["cpic-100411/r8738193", "cpic-100411/r8738196", "cpic-100411/r8738197", "cpic-100411/r8738198", "cpic-100411/r8738199", "cpic-100411/r8738200"]
    action0x0: ["cpic-100411/r8738193"]
    action0x1: ["cpic-100411/r8738196", "cpic-100411/r8738197"]
    action0x2: ["cpic-100411/r8738198", "cpic-100411/r8738199"]
    action0x3: ["cpic-100411/r8738200"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Clopidogrel for ACS or PCI" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Clopidogrel for ACS or PCI •<br/>CYP2C19 result?"}
    action0x0["If selected, use standard<br/>clopidogrel dosing"]
    result -->|"Ultrarapid, Rapid or Normal"| action0x0
    action0x1["Avoid the usual dose if<br/>possible. Use prasugrel or<br/>ticagrelor if eligible"]
    result -->|"Intermediate or likely<br/>intermediate"| action0x1
    action0x2["Avoid clopidogrel if possible.<br/>Use prasugrel or ticagrelor if<br/>eligible"]
    result -->|"Poor or likely poor"| action0x2
    action0x3["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x3
```

Use a reported clinical phenotype. Check the evidence for the exact drug, recommendation strength and exceptions.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251443), accessed 30 December 2026. Related PubMed records 23698643, 21716271, 35034351.
