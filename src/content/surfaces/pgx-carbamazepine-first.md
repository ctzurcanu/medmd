---
title: "Starting carbamazepine with alternatives available"
license: cc0-1.0
diagram:
  summary: "Only after all indicated HLA screening is complete. For a first exposure with alternatives available, review HLA-A*31:01 and HLA-B*15:02."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Epilepsy"}, {"name": "Severe cutaneous adverse reactions"}, {"name": "HLA-A"}, {"name": "HLA-B"}, {"name": "Carbamazepine"}]
  specialties: ["Neurology", "Clinical pharmacology"]
  systems: ["Nervous system", "Skin"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100423/r8737898", "cpic-100423/r8737901", "cpic-100423/r8737899", "cpic-100423/r8737902", "cpic-100423/r8737903", "cpic-100423/r8737900"]
    action0x0: ["cpic-100423/r8737898", "cpic-100423/r8737901", "cpic-100423/r8737902", "cpic-100423/r8737900"]
    gene1: ["cpic-100423/r8737899", "cpic-100423/r8737902"]
    action1x0: ["cpic-100423/r8737899", "cpic-100423/r8737903"]
    gene2: ["cpic-100423/r8737903", "cpic-100423/r8737900"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Starting carbamazepine with alternatives available" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Starting carbamazepine with<br/>alternatives available • HLA-A<br/>result?"}
    action0x0["Do not start carbamazepine"]
    result -->|"*31:01 positive"| action0x0
    gene1{"HLA-B result?"}
    result -->|"No result"| gene1
    action1x0["Use standard guidance only<br/>after completing all indicated<br/>screening"]
    gene1 -->|"*15:02 negative"| action1x0
    gene1 -->|"*15:02 positive"| action0x0
    gene2{"HLA-B result?"}
    result -->|"*31:01 negative"| gene2
    gene2 -->|"*15:02 negative or No result"| action1x0
    gene2 -->|"*15:02 positive"| action0x0
```

A missing result cannot exclude a risk allele. Negative tests do not exclude severe drug reactions. Review skin symptoms urgently. At least one test result is required.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251448), accessed 30 December 2026. Related PubMed records 29392710, 23695185.
