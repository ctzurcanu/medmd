---
title: "Mercaptopurine and marrow toxicity"
license: cc0-1.0
diagram:
  summary: "The starting-dose threshold for the percentage reductions is 75 mg/m²/day in cancer or 1.5 mg/kg/day otherwise. A lower protocol dose may already account for risk."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Myelosuppression"}, {"name": "Thiopurine toxicity"}, {"name": "TPMT"}, {"name": "NUDT15"}, {"name": "Mercaptopurine"}]
  specialties: ["Oncology", "Gastroenterology", "Clinical pharmacology"]
  systems: ["Blood", "Immune system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100428/r8738902", "cpic-100428/r8738900", "cpic-100428/r8738899", "cpic-100428/r8738883", "cpic-100428/r8738896", "cpic-100428/r8738878", "cpic-100428/r8738879", "cpic-100428/r8738886", "cpic-100428/r8738897", "cpic-100428/r8738881", "cpic-100428/r8738892", "cpic-100428/r8738884", "cpic-100428/r8738887"]
    gene0: ["cpic-100428/r8738902", "cpic-100428/r8738900", "cpic-100428/r8738899", "cpic-100428/r8738883"]
    action0x0: ["cpic-100428/r8738902"]
    action0x1: ["cpic-100428/r8738900", "cpic-100428/r8738879", "cpic-100428/r8738897", "cpic-100428/r8738881"]
    action0x2: ["cpic-100428/r8738899", "cpic-100428/r8738896", "cpic-100428/r8738878"]
    action0x3: ["cpic-100428/r8738883", "cpic-100428/r8738886", "cpic-100428/r8738884", "cpic-100428/r8738887"]
    gene1: ["cpic-100428/r8738896", "cpic-100428/r8738878", "cpic-100428/r8738879", "cpic-100428/r8738886"]
    gene2: ["cpic-100428/r8738897", "cpic-100428/r8738881", "cpic-100428/r8738892", "cpic-100428/r8738884"]
    action2x1: ["cpic-100428/r8738892"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Mercaptopurine and marrow toxicity" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart LR
    result{"Mercaptopurine and marrow<br/>toxicity • TPMT result?"}
    gene0{"NUDT15 result?"}
    result -->|"Indeterminate or No result"| gene0
    action0x0["Review enzyme testing or<br/>further evaluation before<br/>selecting a dose"]
    gene0 -->|"Indeterminate or No result"| action0x0
    action0x1["If standard start is<br/>≥ 75 mg/m²/day in cancer or<br/>≥ 1.5 mg/kg/day otherwise, use<br/>30–80% of the standard start"]
    gene0 -->|"Intermediate or possible<br/>intermediate"| action0x1
    action0x2["Use the protocol starting dose<br/>with blood count monitoring"]
    gene0 -->|"Normal"| action0x2
    action0x3["Cancer requires major dose and<br/>frequency reduction. Otherwise<br/>consider a nonthiopurine"]
    gene0 -->|"Poor"| action0x3
    gene1{"NUDT15 result?"}
    result -->|"Normal"| gene1
    gene1 -->|"Indeterminate, No result or<br/>Normal"| action0x2
    gene1 -->|"Intermediate or possible<br/>intermediate"| action0x1
    gene1 -->|"Poor"| action0x3
    gene2{"NUDT15 result?"}
    result -->|"Intermediate or possible<br/>intermediate"| gene2
    gene2 -->|"Indeterminate, No result or<br/>Normal"| action0x1
    action2x1["If standard start is<br/>≥ 75 mg/m²/day in cancer or<br/>≥ 1.5 mg/kg/day otherwise, use<br/>20–50% of the standard start"]
    gene2 -->|"Intermediate or possible<br/>intermediate"| action2x1
    gene2 -->|"Poor"| action0x3
    result -->|"Poor"| action0x3
```

Adjust to bone marrow suppression and the disease protocol. Use the full recommendation for monitoring and time to steady state. A single available result leaves risk from the second gene unresolved. At least one test result is required.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251442), accessed 30 December 2026. Related PubMed records 30447069, 21270794, 23422873, 41618934.
