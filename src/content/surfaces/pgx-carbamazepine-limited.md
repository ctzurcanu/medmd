---
title: "Starting carbamazepine without alternatives"
license: cc0-1.0
diagram:
  summary: "Only after all indicated HLA screening is complete. When alternatives are unavailable for a first exposure, distinguish the HLA-B exclusion from the HLA-A monitoring option."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Epilepsy"}, {"name": "Severe cutaneous adverse reactions"}, {"name": "HLA-A"}, {"name": "HLA-B"}, {"name": "Carbamazepine"}]
  specialties: ["Neurology", "Clinical pharmacology"]
  systems: ["Nervous system", "Skin"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100423/r8737906", "cpic-100423/r8737907", "cpic-100423/r8737909", "cpic-100423/r8737912", "cpic-100423/r8737913"]
    gene0: ["cpic-100423/r8737906", "cpic-100423/r8737907"]
    action0x0: ["cpic-100423/r8737906", "cpic-100423/r8737912"]
    action0x1: ["cpic-100423/r8737907", "cpic-100423/r8737913"]
    action1x0: ["cpic-100423/r8737909"]
    gene2: ["cpic-100423/r8737912", "cpic-100423/r8737913"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Starting carbamazepine without alternatives" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Starting carbamazepine without<br/>alternatives • HLA-B result?"}
    gene0{"HLA-A result?"}
    result -->|"*15:02 negative"| gene0
    action0x0["Use standard guidance only<br/>after completing all indicated<br/>screening"]
    gene0 -->|"*31:01 negative or No result"| action0x0
    action0x1["Consider use with closer<br/>monitoring. Stop at first skin<br/>reaction"]
    gene0 -->|"*31:01 positive"| action0x1
    action1x0["Do not start carbamazepine"]
    result -->|"*15:02 positive"| action1x0
    gene2{"HLA-A result?"}
    result -->|"No result"| gene2
    gene2 -->|"*31:01 negative"| action0x0
    gene2 -->|"*31:01 positive"| action0x1
```

A missing result cannot exclude a risk allele. Negative tests do not exclude severe drug reactions. Review skin symptoms urgently. At least one test result is required.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251448), accessed 30 December 2026. Related PubMed records 29392710, 23695185.
