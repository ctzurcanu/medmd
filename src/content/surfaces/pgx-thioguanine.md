---
title: "Thioguanine and marrow toxicity"
license: cc0-1.0
diagram:
  summary: "The starting-dose threshold for the percentage reductions is 40 mg/m²/day. A lower protocol dose may already account for risk."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Myelosuppression"}, {"name": "Thiopurine toxicity"}, {"name": "TPMT"}, {"name": "NUDT15"}, {"name": "Thioguanine"}]
  specialties: ["Oncology", "Gastroenterology", "Clinical pharmacology"]
  systems: ["Blood", "Immune system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100428/r8739338", "cpic-100428/r8739320", "cpic-100428/r8739321", "cpic-100428/r8739328", "cpic-100428/r8739339", "cpic-100428/r8739323", "cpic-100428/r8739334", "cpic-100428/r8739326", "cpic-100428/r8739344", "cpic-100428/r8739342", "cpic-100428/r8739341", "cpic-100428/r8739325", "cpic-100428/r8739329"]
    gene0: ["cpic-100428/r8739338", "cpic-100428/r8739320", "cpic-100428/r8739321", "cpic-100428/r8739328"]
    action0x0: ["cpic-100428/r8739338", "cpic-100428/r8739320", "cpic-100428/r8739341"]
    action0x1: ["cpic-100428/r8739321", "cpic-100428/r8739339", "cpic-100428/r8739323", "cpic-100428/r8739342"]
    action0x2: ["cpic-100428/r8739328", "cpic-100428/r8739326", "cpic-100428/r8739325", "cpic-100428/r8739329"]
    gene1: ["cpic-100428/r8739339", "cpic-100428/r8739323", "cpic-100428/r8739334", "cpic-100428/r8739326"]
    action1x1: ["cpic-100428/r8739334"]
    gene2: ["cpic-100428/r8739344", "cpic-100428/r8739342", "cpic-100428/r8739341", "cpic-100428/r8739325"]
    action2x0: ["cpic-100428/r8739344"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Thioguanine and marrow toxicity" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart LR
    result{"Thioguanine and marrow toxicity<br/>• TPMT result?"}
    gene0{"NUDT15 result?"}
    result -->|"Normal"| gene0
    action0x0["Use the protocol starting dose<br/>with blood count monitoring"]
    gene0 -->|"Indeterminate, No result or<br/>Normal"| action0x0
    action0x1["If standard start is<br/>≥ 40 mg/m²/day, use<br/>30–80% of the standard start"]
    gene0 -->|"Intermediate or possible<br/>intermediate"| action0x1
    action0x2["Use a markedly reduced starting<br/>dose and less frequent<br/>administration"]
    gene0 -->|"Poor"| action0x2
    gene1{"NUDT15 result?"}
    result -->|"Intermediate or possible<br/>intermediate"| gene1
    gene1 -->|"Indeterminate, No result or<br/>Normal"| action0x1
    action1x1["If standard start is<br/>≥ 40 mg/m²/day, use<br/>20–50% of the standard start"]
    gene1 -->|"Intermediate or possible<br/>intermediate"| action1x1
    gene1 -->|"Poor"| action0x2
    gene2{"NUDT15 result?"}
    result -->|"Indeterminate or No result"| gene2
    action2x0["Review enzyme testing or<br/>further evaluation before<br/>selecting a dose"]
    gene2 -->|"Indeterminate or No result"| action2x0
    gene2 -->|"Intermediate or possible<br/>intermediate"| action0x1
    gene2 -->|"Normal"| action0x0
    gene2 -->|"Poor"| action0x2
    result -->|"Poor"| action0x2
```

Adjust to bone marrow suppression and the disease protocol. Use the full recommendation for monitoring and time to steady state. A single available result leaves risk from the second gene unresolved. At least one test result is required.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251442), accessed 30 December 2026. Related PubMed records 30447069, 21270794, 23422873, 41618934.
