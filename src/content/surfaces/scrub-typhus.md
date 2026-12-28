---
title: 'Scrub typhus and other rickettsial fevers'
license: cc-by-nc-sa-3.0
diagram:
  summary: 'Fever after fields and bushes in Asia: look for a black scab.'
  topic: Infections
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Scrub typhus' }, { name: 'Rickettsia infections' }]
  specialties: [Infectious diseases, General practice]
  systems: [Immune system, Skin]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: [icmr-scrub-2015/sus]
    scab: [icmr-scrub-2015/sus]
    oth: none
    dang: [icmr-scrub-2015/now]
    hosp: [icmr-scrub-2015/now, icmr-scrub-2015/pneu]
    who: [icmr-scrub-2015/dox, icmr-scrub-2015/azi, icmr-scrub-2015/ch]
    adult: [icmr-scrub-2015/dox]
    preg: [icmr-scrub-2015/azi]
    kid: [icmr-scrub-2015/ch]
    two: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Scrub typhus and other rickettsial fevers' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Fever for 5 days or more,<br/>headache, rash"] --> scab["Look at the whole skin for a black scab;<br/>test for malaria and dengue"]
  scab --> dang{"Breathless, yellow, confused,<br/>low pressure, little urine?"}
  dang -->|yes| hosp["Give doxycycline now,<br/>then hospital"]
  dang -->|no| who{"Who is it?"}
  who -->|adult| adult["Doxycycline 100 mg twice<br/>a day for 7 days"]
  who -->|pregnant| preg["Azithromycin 500 mg a day<br/>for 5 days"]
  who -->|child| kid["Doxycycline by weight,<br/>or azithromycin"]
  adult --> two{"Fever gone in<br/>2 days?"}
  preg --> two
  kid --> two
  two -->|no| oth["Think of another<br/>disease"]
```

Point at a box to see the recommendation behind it.

Tests for malaria and dengue, danger signs and the 2 days are general knowledge. Read for updates: the article is from 2015.
