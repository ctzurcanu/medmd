---
title: 'HIV prevention: tablet, ring or injection'
license: cc-by-4.0
diagram:
  summary: 'The southern African guideline on choosing PrEP.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'HIV infection' }]
  specialties: [Infectious diseases, General practice]
  systems: [Immune system]
  stages: [Prevention]
  patients: [Adults, Adolescents]
  boxes:
    start: [sahcs-prep-2025/offer]
    hiv: [sahcs-prep-2025/test]
    art: [sahcs-prep-2025/test]
    ch: [sahcs-prep-2025/choice]
    kid: [sahcs-prep-2025/kid]
    tab: [sahcs-prep-2025/seven, sahcs-prep-2025/preg]
    ring: [sahcs-prep-2025/choice]
    inj: [sahcs-prep-2025/inj]
    fu: [sahcs-prep-2025/test]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'HIV prevention: tablet, ring or injection' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["At risk of HIV,<br/>or asking for it"] --> hiv{"HIV test<br/>negative?"}
  hiv -->|no| art["Confirm and treat"]
  hiv -->|yes| ch{"What suits<br/>the person?"}
  ch -->|tablets| kid{"Kidneys work<br/>well enough?"}
  kid -->|yes| tab["Daily tablet: protects<br/>after 7 days"]
  kid -->|no| ch
  ch -->|ring| ring["Dapivirine vaginal ring"]
  ch -->|injection| inj["Cabotegravir every<br/>2 months"]
  tab --> fu["HIV test after 1 month, then every<br/>3 months (2 with<br/>injections)"]
  ring --> fu
  inj --> fu
```

Point at a box to see the recommendation behind it.

Tablets are avoided with an eGFR below 50, or below 80 at 10 to 16 years. They are taken until 7 days after the last exposure. See also [HIV PrEP](../hiv-prep/).
