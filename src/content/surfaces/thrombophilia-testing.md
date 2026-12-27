---
title: 'Thrombophilia testing after a clot'
license: cc-by-nc-4.0
diagram:
  summary: 'Which tests are worth doing, and which are not.'
  topic: Blood
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Venous thromboembolism' }, { name: 'Thrombophilia' }]
  specialties: [Haematology, General practice]
  systems: [Blood]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [bsh-thrombophilia-2022/noher, bsh-thrombophilia-2022/when]
    multi: [bsh-thrombophilia-2022/caps]
    caps: [bsh-thrombophilia-2022/caps]
    site: [bsh-thrombophilia-2022/site, bsh-thrombophilia-2022/siteher]
    apl: [bsh-thrombophilia-2022/site]
    cnt: [bsh-thrombophilia-2022/mpn, bsh-thrombophilia-2022/jak, bsh-thrombophilia-2022/pnh]
    mpn: [bsh-thrombophilia-2022/mpn]
    pnh: [bsh-thrombophilia-2022/pnh]
    jak: [bsh-thrombophilia-2022/jak]
    prov: [bsh-thrombophilia-2022/aplun, bsh-thrombophilia-2022/aplmin]
    apl2: [bsh-thrombophilia-2022/aplun, bsh-thrombophilia-2022/aplmin]
    none: [bsh-thrombophilia-2022/noher]
    fam: [bsh-thrombophilia-2022/fam]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Thrombophilia testing after a clot' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Venous clot: no routine test<br/>for inherited causes"] --> multi{"Several clots at once<br/>with organ failure?"}
  multi -->|yes| caps["Antiphospholipid antibodies<br/>at once"]
  multi -->|no| site{"Unusual site?"}
  site -->|yes| apl["Antiphospholipid antibodies<br/>if no clear cause"]
  apl --> cnt{"Blood count?"}
  cnt -->|raised| mpn["Myeloproliferative<br/>gene panel"]
  cnt -->|low, or haemolysis| pnh["Test for PNH"]
  cnt -->|normal| jak["JAK2 for abdominal or<br/>cerebral vein clots"]
  site -->|no| prov{"Major trigger such<br/>as surgery?"}
  prov -->|no| apl2["Antiphospholipid<br/>antibodies"]
  prov -->|yes| none["No tests"]
  start --> fam["Relatives: only with a known<br/>protein C, S or antithrombin<br/>deficiency"]
```

Point at a box to see the recommendation behind it.

Protein C, protein S and antithrombin are not reliable in the first 3 months of anticoagulation.
