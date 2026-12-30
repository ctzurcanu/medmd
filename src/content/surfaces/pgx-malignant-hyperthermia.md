---
title: "Anesthesia and malignant hyperthermia"
license: cc0-1.0
diagram:
  summary: "Assess susceptibility to malignant hyperthermia before exposure to a triggering anesthetic."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Malignant hyperthermia"}, {"name": "RYR1"}, {"name": "CACNA1S"}, {"name": "Desflurane"}, {"name": "Enflurane"}, {"name": "Halothane"}, {"name": "Isoflurane"}, {"name": "Methoxyflurane"}, {"name": "Sevoflurane"}, {"name": "Succinylcholine"}]
  specialties: ["Anesthesiology", "Clinical pharmacology"]
  systems: ["Musculoskeletal system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100427/r8738258", "cpic-100427/r8738257", "cpic-100427/r8738254", "cpic-100427/r8738260", "cpic-100427/r8738256", "cpic-100427/r8738255", "cpic-100427/r8738259", "cpic-100427/r8738261"]
    action0x0: ["cpic-100427/r8738258", "cpic-100427/r8738257", "cpic-100427/r8738254", "cpic-100427/r8738255", "cpic-100427/r8738259"]
    gene1: ["cpic-100427/r8738260", "cpic-100427/r8738256", "cpic-100427/r8738255"]
    action1x0: ["cpic-100427/r8738260", "cpic-100427/r8738256", "cpic-100427/r8738261"]
    gene2: ["cpic-100427/r8738259", "cpic-100427/r8738261"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Anesthesia and malignant hyperthermia" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Anesthesia and malignant<br/>hyperthermia • RYR1 result?"}
    action0x0["Avoid volatile triggers and<br/>succinylcholine unless<br/>extraordinary benefit outweighs<br/>risk"]
    result -->|"Susceptible"| action0x0
    gene1{"CACNA1S result?"}
    result -->|"Uncertain"| gene1
    action1x0["Review personal and family<br/>history, clinical findings and<br/>additional tests"]
    gene1 -->|"No result or Uncertain"| action1x0
    gene1 -->|"Susceptible"| action0x0
    gene2{"CACNA1S result?"}
    result -->|"No result"| gene2
    gene2 -->|"Susceptible"| action0x0
    gene2 -->|"Uncertain"| action1x0
```

This diagram covers only desflurane, enflurane, halothane, isoflurane, methoxyflurane, sevoflurane, succinylcholine.

Uncertain susceptibility does not establish safety. Anesthesia specialists should review the reported findings and nontriggering options. At least one test result is required.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251460), accessed 30 December 2026. Related PubMed record 30499100.
