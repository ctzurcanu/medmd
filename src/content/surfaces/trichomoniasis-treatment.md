---
title: "Trichomoniasis: treatment"
license: cdc-public-domain
diagram:
  summary: "Different courses for women and men, and what to do when it persists."
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Trichomonas infections }]
  specialties: [Gynaecology, General practice, Infectious diseases]
  systems: [Reproductive system, Urinary system]
  stages: [Treatment, Follow-up]
  patients: [Women, Men]
  boxes:
    start: none
    sex: [cdc-trichomoniasis-2021/women, cdc-trichomoniasis-2021/men]
    w: [cdc-trichomoniasis-2021/women]
    m: [cdc-trichomoniasis-2021/men]
    alt: [cdc-trichomoniasis-2021/alternative]
    partners: [cdc-trichomoniasis-2021/partners]
    persist: [cdc-trichomoniasis-2021/persistent]
    retest: [cdc-trichomoniasis-2021/retest]
    exposed: [cdc-trichomoniasis-2021/persistent]
    same: [cdc-trichomoniasis-2021/persistent]
    strong: [cdc-trichomoniasis-2021/persistent]
    cdc: [cdc-trichomoniasis-2021/persistent]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Trichomoniasis: treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Trichomoniasis found"]
  sex{"Woman or man?"}
  w["Metronidazole 500 mg twice a day for 7 days"]
  m["Metronidazole 2 g once"]
  alt["Alternative for both: tinidazole 2 g once"]
  partners["Treat current partners; no sex until all are well"]
  persist{"Infection persists?"}
  retest(["Women: test again after about 3 months"])
  exposed{"Exposed again?"}
  same(["Repeat the first course"])
  strong["Women: 2 g a day for 7 days. Men: 500 mg twice a day for 7 days"]
  cdc(["Still there: resistance tests"])
  start --> sex
  sex -->|"woman"| w
  sex -->|"man"| m
  start --> alt
  w --> partners
  m --> partners
  alt --> partners
  partners --> persist
  persist -->|"no"| retest
  persist -->|"yes"| exposed
  exposed -->|"yes"| same
  exposed -->|"no"| strong
  strong --> cdc
```
