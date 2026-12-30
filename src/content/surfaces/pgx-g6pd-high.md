---
title: "G6PD and high-risk medicines"
license: cc0-1.0
diagram:
  summary: "Assess hemolysis risk before dapsone, methylene blue, pegloticase, rasburicase, tafenoquine or toluidine blue."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Glucose-6-phosphate dehydrogenase deficiency"}, {"name": "Hemolysis"}, {"name": "G6PD"}, {"name": "Dapsone"}, {"name": "Methylene blue"}, {"name": "Pegloticase"}, {"name": "Rasburicase"}, {"name": "Tafenoquine"}, {"name": "Toluidine blue"}]
  specialties: ["Hematology", "Clinical pharmacology"]
  systems: ["Blood"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-2405438/r8738239", "cpic-2405438/r8739287", "cpic-2405438/r8739355", "cpic-2405438/r8738240", "cpic-2405438/r8738914", "cpic-2405438/r8739356", "cpic-2405438/r8738241", "cpic-2405438/r8739357", "cpic-2405438/r8738242", "cpic-2405438/r8739290", "cpic-2405438/r8739358", "cpic-2405438/r8738243", "cpic-2405438/r8739359"]
    action0x0: ["cpic-2405438/r8738239", "cpic-2405438/r8739287", "cpic-2405438/r8739355"]
    action0x1: ["cpic-2405438/r8738240", "cpic-2405438/r8738914", "cpic-2405438/r8739356", "cpic-2405438/r8738241", "cpic-2405438/r8739357"]
    action0x2: ["cpic-2405438/r8738242", "cpic-2405438/r8739290", "cpic-2405438/r8739358", "cpic-2405438/r8738243", "cpic-2405438/r8739359"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "G6PD and high-risk medicines" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"G6PD and high-risk medicines •<br/>G6PD result?"}
    action0x0["No reason to avoid on G6PD<br/>grounds alone"]
    result -->|"Normal"| action0x0
    action0x1["Avoid this medicine"]
    result -->|"Deficient or Deficient with<br/>chronic hemolysis (CNSHA)"| action0x1
    action0x2["Measure enzyme activity and<br/>follow the resulting risk<br/>category"]
    result -->|"Variable or Indeterminate"| action0x2
```

This diagram covers only dapsone, methylene blue, pegloticase, rasburicase, tafenoquine, toluidine blue.

CNSHA means chronic nonspherocytic hemolytic anemia. Check the exact medicine, dose, other oxidative exposures and infection status. For tafenoquine, check the required quantitative enzyme activity and product restrictions.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 69](https://www.clinpgx.org/guideline/PA166251450), accessed 30 December 2026. Related PubMed records 24787449, 36049896.
