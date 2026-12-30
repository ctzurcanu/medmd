---
title: "Fluvastatin and muscle symptoms"
license: cc0-1.0
diagram:
  summary: "Select a starting approach for fluvastatin by CYP2C9 and SLCO1B1 status and the potency required."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Dyslipidemia"}, {"name": "Statin-associated muscle symptoms"}, {"name": "CYP2C9"}, {"name": "SLCO1B1"}, {"name": "Fluvastatin"}]
  specialties: ["Cardiology", "Clinical pharmacology"]
  systems: ["Cardiovascular system", "Musculoskeletal system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    result: ["cpic-100426/r8738585", "cpic-100426/r8738583", "cpic-100426/r8738604", "cpic-100426/r8738605", "cpic-100426/r8738574", "cpic-100426/r8738562", "cpic-100426/r8738570", "cpic-100426/r8738594", "cpic-100426/r8738596", "cpic-100426/r8738581", "cpic-100426/r8738575", "cpic-100426/r8738579", "cpic-100426/r8738566", "cpic-100426/r8738606", "cpic-100426/r8738608", "cpic-100426/r8738587", "cpic-100426/r8738589", "cpic-100426/r8738598", "cpic-100426/r8738599", "cpic-100426/r8738590", "cpic-100426/r8738593", "cpic-100426/r8738602"]
    gene0: ["cpic-100426/r8738585", "cpic-100426/r8738583", "cpic-100426/r8738604", "cpic-100426/r8738605", "cpic-100426/r8738574"]
    action0x0: ["cpic-100426/r8738585", "cpic-100426/r8738583", "cpic-100426/r8738604", "cpic-100426/r8738605", "cpic-100426/r8738587", "cpic-100426/r8738589", "cpic-100426/r8738598", "cpic-100426/r8738599"]
    action0x1: ["cpic-100426/r8738574", "cpic-100426/r8738570", "cpic-100426/r8738594", "cpic-100426/r8738596", "cpic-100426/r8738593", "cpic-100426/r8738602"]
    gene1: ["cpic-100426/r8738562", "cpic-100426/r8738570", "cpic-100426/r8738594", "cpic-100426/r8738596", "cpic-100426/r8738581"]
    action1x0: ["cpic-100426/r8738562", "cpic-100426/r8738566", "cpic-100426/r8738606", "cpic-100426/r8738608"]
    action1x2: ["cpic-100426/r8738581", "cpic-100426/r8738575", "cpic-100426/r8738579"]
    gene2: ["cpic-100426/r8738575", "cpic-100426/r8738579", "cpic-100426/r8738566", "cpic-100426/r8738606", "cpic-100426/r8738608"]
    gene3: ["cpic-100426/r8738587", "cpic-100426/r8738589", "cpic-100426/r8738598", "cpic-100426/r8738599", "cpic-100426/r8738590", "cpic-100426/r8738593", "cpic-100426/r8738602"]
    action3x1: ["cpic-100426/r8738590"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Fluvastatin and muscle symptoms" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart LR
    result{"Fluvastatin and muscle symptoms<br/>• CYP2C9 result?"}
    gene0{"SLCO1B1 result?"}
    result -->|"Normal"| gene0
    action0x0["Choose the indicated start and<br/>adjust to lipid goals"]
    gene0 -->|"Decreased or possible<br/>decreased, Increased,<br/>Indeterminate, No result or<br/>Normal"| action0x0
    action0x1["Start at 40 mg or less per day"]
    gene0 -->|"Poor"| action0x1
    gene1{"SLCO1B1 result?"}
    result -->|"Score 1.0, 1.5"| gene1
    action1x0["Start at 20 mg or less per day"]
    gene1 -->|"Decreased or possible decreased"| action1x0
    gene1 -->|"Increased, Indeterminate, No<br/>result or Normal"| action0x1
    action1x2["Select an alternative statin<br/>for the required potency"]
    gene1 -->|"Poor"| action1x2
    gene2{"SLCO1B1 result?"}
    result -->|"Poor"| gene2
    gene2 -->|"Decreased or possible decreased<br/>or Poor"| action1x2
    gene2 -->|"Increased, Indeterminate, No<br/>result or Normal"| action1x0
    gene3{"SLCO1B1 result?"}
    result -->|"Indeterminate or No result"| gene3
    gene3 -->|"Decreased or possible<br/>decreased, Increased or Normal"| action0x0
    action3x1["No genotype-based<br/>recommendation"]
    gene3 -->|"Indeterminate or No result"| action3x1
    gene3 -->|"Poor"| action0x1
```

Check drug interactions, kidney and liver function, ancestry and local dose limits. A missing result cannot exclude increased risk. Use the specific recommendation when more potency is needed. At least one test result is required.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 74](https://www.clinpgx.org/guideline/PA166264281), accessed 30 December 2026. Related PubMed records 24918167, 22617227, 35152405.
