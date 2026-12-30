---
title: "Codeine and tramadol for pain"
license: cc0-1.0
diagram:
  summary: "Review the risks of inadequate analgesia and toxicity. The two drugs share a CYP2D6 activation pathway."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pain"}, {"name": "CYP2D6"}, {"name": "Codeine"}, {"name": "Tramadol"}]
  specialties: ["Pain medicine", "Clinical pharmacology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    result: ["cpic-100416/r8738222", "cpic-100416/r8739365", "cpic-100416/r8738227", "cpic-100416/r8739370", "cpic-100416/r8738228", "cpic-100416/r8739371", "cpic-100416/r8738217", "cpic-100416/r8738218", "cpic-100416/r8739361"]
    action0x0: ["cpic-100416/r8738222", "cpic-100416/r8739365"]
    action0x1: ["cpic-100416/r8738227", "cpic-100416/r8739370"]
    action0x2: ["cpic-100416/r8738228", "cpic-100416/r8739371"]
    action0x3: ["cpic-100416/r8738217"]
    action0x4: ["cpic-100416/r8738218", "cpic-100416/r8739361"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Codeine and tramadol for pain" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Codeine and tramadol for pain •<br/>CYP2D6 result?"}
    action0x0["Use label dosing only when<br/>eligible by age and weight"]
    result -->|"Normal"| action0x0
    action0x1["Avoid because pain relief may<br/>be inadequate"]
    result -->|"Poor"| action0x1
    action0x2["Avoid because of toxicity risk"]
    result -->|"Ultrarapid"| action0x2
    action0x3["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x3
    action0x4["Use label dosing if eligible.<br/>Reassess the opioid if there is<br/>no response"]
    result -->|"Intermediate"| action0x4
```

Check age restrictions, breastfeeding, respiratory risk and other contraindications first. A normal result does not make an otherwise contraindicated opioid appropriate.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 74](https://www.clinpgx.org/guideline/PA166251454), accessed 30 December 2026. Related PubMed records 22205192, 24458010, 33387367.
