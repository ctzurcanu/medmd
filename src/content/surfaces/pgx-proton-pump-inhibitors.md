---
title: "Proton pump inhibitors"
license: cc0-1.0
diagram:
  summary: "Only for dexlansoprazole, lansoprazole, omeprazole and pantoprazole. Review indication and response before changing therapy."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Gastroesophageal reflux disease"}, {"name": "Helicobacter pylori infection"}, {"name": "CYP2C19"}, {"name": "Dexlansoprazole"}, {"name": "Lansoprazole"}, {"name": "Omeprazole"}, {"name": "Pantoprazole"}]
  specialties: ["Gastroenterology", "Clinical pharmacology"]
  systems: ["Digestive system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-110076/r8738332", "cpic-110076/r8738333", "cpic-110076/r8738968", "cpic-110076/r8738335", "cpic-110076/r8738336", "cpic-110076/r8738972", "cpic-110076/r8738973", "cpic-110076/r8738339"]
    action0x0: ["cpic-110076/r8738332"]
    action0x1: ["cpic-110076/r8738333", "cpic-110076/r8738968"]
    action0x2: ["cpic-110076/r8738335", "cpic-110076/r8738336", "cpic-110076/r8738972", "cpic-110076/r8738973"]
    action0x3: ["cpic-110076/r8738339"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Proton pump inhibitors" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Proton pump inhibitors •<br/>CYP2C19 result?"}
    action0x0["Double the usual starting daily<br/>dose and monitor efficacy"]
    result -->|"Ultrarapid"| action0x0
    action0x1["Start as usual. Review dose for<br/>H. pylori or erosive<br/>esophagitis"]
    result -->|"Rapid or Normal"| action0x1
    action0x2["Start as usual. If effective<br/>after more than 12 weeks<br/>consider halving the dose"]
    result -->|"Intermediate or likely<br/>intermediate or Poor or likely<br/>poor"| action0x2
    action0x3["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x3
```

This diagram covers only dexlansoprazole, lansoprazole, omeprazole, pantoprazole.

Check the evidence for the specific agent. The strength of the recommendation differs between drugs.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 70](https://www.clinpgx.org/guideline/PA166251441), accessed 30 December 2026. Related PubMed record 32770672.
