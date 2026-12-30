---
title: "Clopidogrel for neurovascular disease"
license: cc0-1.0
diagram:
  summary: "Assess antiplatelet selection in ischemic stroke, transient ischemic attack or a neurointerventional procedure."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Ischemic stroke"}, {"name": "Transient ischemic attack"}, {"name": "CYP2C19"}, {"name": "Clopidogrel"}]
  specialties: ["Neurology", "Clinical pharmacology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    result: ["cpic-100411/r8738209", "cpic-100411/r8738216", "cpic-100411/r8738211", "cpic-100411/r8738212", "cpic-100411/r8738213", "cpic-100411/r8738214", "cpic-100411/r8738215"]
    action0x0: ["cpic-100411/r8738209", "cpic-100411/r8738216"]
    action0x1: ["cpic-100411/r8738211"]
    action0x2: ["cpic-100411/r8738212", "cpic-100411/r8738213"]
    action0x3: ["cpic-100411/r8738214", "cpic-100411/r8738215"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Clopidogrel for neurovascular disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Clopidogrel for neurovascular<br/>disease • CYP2C19 result?"}
    action0x0["No genotype-based<br/>recommendation"]
    result -->|"Ultrarapid, Rapid or<br/>Indeterminate"| action0x0
    action0x1["If selected, use standard<br/>clopidogrel dosing"]
    result -->|"Normal"| action0x1
    action0x2["Consider another P2Y12<br/>inhibitor if indicated and safe"]
    result -->|"Intermediate or likely<br/>intermediate"| action0x2
    action0x3["Avoid clopidogrel if possible.<br/>Consider another suitable P2Y12<br/>inhibitor"]
    result -->|"Poor or likely poor"| action0x3
```

Prasugrel is contraindicated after stroke or transient ischemic attack. Confirm the indication, timing and bleeding risk.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251443), accessed 30 December 2026. Related PubMed records 23698643, 21716271, 35034351.
