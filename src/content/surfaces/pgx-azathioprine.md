---
title: "Azathioprine and marrow toxicity"
license: cc0-1.0
diagram:
  summary: "The starting-dose threshold for the percentage reductions is 2 mg/kg/day. A lower protocol dose may already account for risk."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Myelosuppression"}, {"name": "Thiopurine toxicity"}, {"name": "TPMT"}, {"name": "NUDT15"}, {"name": "Azathioprine"}]
  specialties: ["Oncology", "Gastroenterology", "Clinical pharmacology"]
  systems: ["Blood", "Immune system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100428/r8737872", "cpic-100428/r8737896", "cpic-100428/r8737882", "cpic-100428/r8737866", "cpic-100428/r8737877", "cpic-100428/r8737869", "cpic-100428/r8737881", "cpic-100428/r8737863", "cpic-100428/r8737864", "cpic-100428/r8737871", "cpic-100428/r8737887", "cpic-100428/r8737885", "cpic-100428/r8737884", "cpic-100428/r8737868", "cpic-100428/r8737891"]
    action0x0: ["cpic-100428/r8737872", "cpic-100428/r8737896", "cpic-100428/r8737869", "cpic-100428/r8737871", "cpic-100428/r8737868", "cpic-100428/r8737891"]
    gene1: ["cpic-100428/r8737882", "cpic-100428/r8737866", "cpic-100428/r8737877", "cpic-100428/r8737869"]
    action1x0: ["cpic-100428/r8737882", "cpic-100428/r8737866", "cpic-100428/r8737864", "cpic-100428/r8737885"]
    action1x1: ["cpic-100428/r8737877"]
    gene2: ["cpic-100428/r8737881", "cpic-100428/r8737863", "cpic-100428/r8737864", "cpic-100428/r8737871"]
    action2x0: ["cpic-100428/r8737881", "cpic-100428/r8737863", "cpic-100428/r8737884"]
    gene3: ["cpic-100428/r8737887", "cpic-100428/r8737885", "cpic-100428/r8737884", "cpic-100428/r8737868", "cpic-100428/r8737891"]
    action3x0: ["cpic-100428/r8737887"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Azathioprine and marrow toxicity" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart LR
    result{"Azathioprine and marrow<br/>toxicity • TPMT result?"}
    action0x0["Consider a nonthiopurine<br/>immunosuppressant"]
    result -->|"Poor"| action0x0
    gene1{"NUDT15 result?"}
    result -->|"Intermediate or possible<br/>intermediate"| gene1
    action1x0["If standard start is<br/>≥ 2 mg/kg/day, use<br/>30–80% of the standard start"]
    gene1 -->|"Indeterminate, No result or<br/>Normal"| action1x0
    action1x1["If standard start is<br/>≥ 2 mg/kg/day, use<br/>20–50% of the standard start"]
    gene1 -->|"Intermediate or possible<br/>intermediate"| action1x1
    gene1 -->|"Poor"| action0x0
    gene2{"NUDT15 result?"}
    result -->|"Normal"| gene2
    action2x0["Use the protocol starting dose<br/>with blood count monitoring"]
    gene2 -->|"Indeterminate, No result or<br/>Normal"| action2x0
    gene2 -->|"Intermediate or possible<br/>intermediate"| action1x0
    gene2 -->|"Poor"| action0x0
    gene3{"NUDT15 result?"}
    result -->|"Indeterminate or No result"| gene3
    action3x0["Review enzyme testing or<br/>further evaluation before<br/>selecting a dose"]
    gene3 -->|"Indeterminate or No result"| action3x0
    gene3 -->|"Intermediate or possible<br/>intermediate"| action1x0
    gene3 -->|"Normal"| action2x0
    gene3 -->|"Poor"| action0x0
```

Adjust to bone marrow suppression and the disease protocol. Use the full recommendation for monitoring and time to steady state. A single available result leaves risk from the second gene unresolved. At least one test result is required.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251442), accessed 30 December 2026. Related PubMed records 30447069, 21270794, 23422873, 41618934.
