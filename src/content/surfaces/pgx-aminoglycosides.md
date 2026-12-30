---
title: "Aminoglycosides and hearing loss"
license: cc0-1.0
diagram:
  summary: "A reported MT-RNR1 risk category informs the choice of antibiotic and the need to minimize exposure."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Drug-induced hearing loss"}, {"name": "MT-RNR1"}, {"name": "Amikacin"}, {"name": "Dibekacin"}, {"name": "Gentamicin"}, {"name": "Kanamycin"}, {"name": "Neomycin"}, {"name": "Netilmicin"}, {"name": "Paromomycin"}, {"name": "Plazomicin"}, {"name": "Ribostamycin"}, {"name": "Streptomycin"}, {"name": "Tobramycin"}]
  specialties: ["Infectious diseases", "Audiology", "Clinical pharmacology"]
  systems: ["Ear"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-826283/r8737515", "cpic-826283/r8737516", "cpic-826283/r8737517"]
    action0x0: ["cpic-826283/r8737515"]
    action0x1: ["cpic-826283/r8737516", "cpic-826283/r8737517"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Aminoglycosides and hearing loss" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Aminoglycosides and hearing<br/>loss • MT-RNR1 result?"}
    action0x0["Avoid unless infection severity<br/>and lack of alternatives<br/>outweigh hearing risk"]
    result -->|"increased risk"| action0x0
    action0x1["Standard doses for the shortest<br/>feasible course with drug<br/>monitoring"]
    result -->|"normal risk or uncertain risk"| action0x1
```

This diagram covers only amikacin, dibekacin, gentamicin, kanamycin, neomycin, netilmicin, paromomycin, plazomicin, ribostamycin, streptomycin, tobramycin.

Review hearing, kidney function and drug concentrations. A normal or uncertain genetic risk cannot exclude ototoxicity.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 71](https://www.clinpgx.org/guideline/PA166251466), accessed 30 December 2026. Related PubMed record 34032273.
