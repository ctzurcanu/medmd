---
title: "Rosuvastatin and muscle symptoms"
license: cc0-1.0
diagram:
  summary: "Select a starting approach for rosuvastatin by ABCG2 and SLCO1B1 status and the potency required."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Dyslipidemia"}, {"name": "Statin-associated muscle symptoms"}, {"name": "ABCG2"}, {"name": "SLCO1B1"}, {"name": "Rosuvastatin"}]
  specialties: ["Cardiology", "Clinical pharmacology"]
  systems: ["Cardiovascular system", "Musculoskeletal system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    result: ["cpic-100426/r8739200", "cpic-100426/r8739195", "cpic-100426/r8739206", "cpic-100426/r8739209", "cpic-100426/r8739198", "cpic-100426/r8739194", "cpic-100426/r8739204", "cpic-100426/r8739208", "cpic-100426/r8739190", "cpic-100426/r8739193", "cpic-100426/r8739187", "cpic-100426/r8739189", "cpic-100426/r8739191", "cpic-100426/r8739207", "cpic-100426/r8739210", "cpic-100426/r8739202", "cpic-100426/r8739203", "cpic-100426/r8739205", "cpic-100426/r8739212"]
    gene0: ["cpic-100426/r8739200", "cpic-100426/r8739195", "cpic-100426/r8739206", "cpic-100426/r8739209", "cpic-100426/r8739198", "cpic-100426/r8739194", "cpic-100426/r8739204", "cpic-100426/r8739208", "cpic-100426/r8739190", "cpic-100426/r8739193"]
    action0x0: ["cpic-100426/r8739200", "cpic-100426/r8739195", "cpic-100426/r8739206", "cpic-100426/r8739209", "cpic-100426/r8739198", "cpic-100426/r8739194", "cpic-100426/r8739204", "cpic-100426/r8739208", "cpic-100426/r8739202", "cpic-100426/r8739203"]
    action0x1: ["cpic-100426/r8739190", "cpic-100426/r8739193", "cpic-100426/r8739191", "cpic-100426/r8739207", "cpic-100426/r8739210", "cpic-100426/r8739212"]
    gene1: ["cpic-100426/r8739187", "cpic-100426/r8739189", "cpic-100426/r8739191", "cpic-100426/r8739207", "cpic-100426/r8739210"]
    action1x0: ["cpic-100426/r8739187", "cpic-100426/r8739189"]
    gene2: ["cpic-100426/r8739202", "cpic-100426/r8739203", "cpic-100426/r8739205", "cpic-100426/r8739212"]
    action2x1: ["cpic-100426/r8739205"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Rosuvastatin and muscle symptoms" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Rosuvastatin and muscle<br/>symptoms • ABCG2 result?"}
    gene0{"SLCO1B1 result?"}
    result -->|"Normal or Decreased"| gene0
    action0x0["Choose the indicated start and<br/>adjust to lipid goals"]
    gene0 -->|"Decreased or possible<br/>decreased, Increased,<br/>Indeterminate, No result or<br/>Normal"| action0x0
    action0x1["Start at 20 mg or less"]
    gene0 -->|"Poor"| action0x1
    gene1{"SLCO1B1 result?"}
    result -->|"Poor"| gene1
    action1x0["Start at 10 mg or less"]
    gene1 -->|"Decreased or possible decreased<br/>or Poor"| action1x0
    gene1 -->|"Increased, Indeterminate, No<br/>result or Normal"| action0x1
    gene2{"SLCO1B1 result?"}
    result -->|"No result"| gene2
    gene2 -->|"Decreased or possible<br/>decreased, Increased or Normal"| action0x0
    action2x1["No genotype-based<br/>recommendation"]
    gene2 -->|"Indeterminate"| action2x1
    gene2 -->|"Poor"| action0x1
```

Check drug interactions, kidney and liver function, ancestry and local dose limits. A missing result cannot exclude increased risk. Use the specific recommendation when more potency is needed. At least one test result is required.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 74](https://www.clinpgx.org/guideline/PA166264281), accessed 30 December 2026. Related PubMed records 24918167, 22617227, 35152405.
