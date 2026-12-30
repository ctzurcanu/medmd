---
title: "Atorvastatin and muscle symptoms"
license: cc0-1.0
diagram:
  summary: "Select a starting approach for atorvastatin by SLCO1B1 status and the potency required."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Dyslipidemia"}, {"name": "Statin-associated muscle symptoms"}, {"name": "SLCO1B1"}, {"name": "Atorvastatin"}]
  specialties: ["Cardiology", "Clinical pharmacology"]
  systems: ["Cardiovascular system", "Musculoskeletal system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    result: ["cpic-100426/r8737857", "cpic-100426/r8737859", "cpic-100426/r8737861", "cpic-100426/r8737862"]
    action0x0: ["cpic-100426/r8737857"]
    action0x1: ["cpic-100426/r8737859"]
    action0x2: ["cpic-100426/r8737861"]
    action0x3: ["cpic-100426/r8737862"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Atorvastatin and muscle symptoms" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Atorvastatin and muscle<br/>symptoms • SLCO1B1 result?"}
    action0x0["Choose the indicated start and<br/>adjust to lipid goals"]
    result -->|"Increased or Normal"| action0x0
    action0x1["Start at 40 mg or less"]
    result -->|"Decreased or possible decreased"| action0x1
    action0x2["Start at 20 mg or less"]
    result -->|"Poor"| action0x2
    action0x3["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x3
```

Check drug interactions, kidney and liver function, ancestry and local dose limits. A missing result cannot exclude increased risk. Use the specific recommendation when more potency is needed.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 74](https://www.clinpgx.org/guideline/PA166264281), accessed 30 December 2026. Related PubMed records 24918167, 22617227, 35152405.
