---
title: "Carbamazepine after prior tolerance"
license: cc0-1.0
diagram:
  summary: "Only after more than three months of consistent treatment without a skin reaction. Prior tolerance changes the interpretation of a risk allele."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Epilepsy"}, {"name": "Severe cutaneous adverse reactions"}, {"name": "HLA-A"}, {"name": "HLA-B"}, {"name": "Carbamazepine"}]
  specialties: ["Neurology", "Clinical pharmacology"]
  systems: ["Nervous system", "Skin"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100423/r8737914", "cpic-100423/r8737917", "cpic-100423/r8737915", "cpic-100423/r8737918", "cpic-100423/r8737916", "cpic-100423/r8737919"]
    gene0: ["cpic-100423/r8737914", "cpic-100423/r8737917"]
    action0x0: ["cpic-100423/r8737914", "cpic-100423/r8737916"]
    action0x1: ["cpic-100423/r8737917", "cpic-100423/r8737915", "cpic-100423/r8737918", "cpic-100423/r8737919"]
    gene2: ["cpic-100423/r8737916", "cpic-100423/r8737919"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Carbamazepine after prior tolerance" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Carbamazepine after prior<br/>tolerance • HLA-A result?"}
    gene0{"HLA-B result?"}
    result -->|"*31:01 negative"| gene0
    action0x0["Use standard guidance only<br/>after completing all indicated<br/>screening"]
    gene0 -->|"*15:02 negative or No result"| action0x0
    action0x1["Cautiously consider future use<br/>after confirmed tolerance"]
    gene0 -->|"*15:02 positive"| action0x1
    result -->|"*31:01 positive"| action0x1
    gene2{"HLA-B result?"}
    result -->|"No result"| gene2
    gene2 -->|"*15:02 negative"| action0x0
    gene2 -->|"*15:02 positive"| action0x1
```

A missing result cannot exclude a risk allele. Negative tests do not exclude severe drug reactions. Review skin symptoms urgently. At least one test result is required.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251448), accessed 30 December 2026. Related PubMed records 29392710, 23695185.
