---
title: 'Suddenly confused or drowsy: what to ask'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Ask the family: the patient often cannot tell.'
  topic: Brain and nerves
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Confusion' }, { name: 'Delirium' }]
  specialties: [Emergency medicine, Neurology]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: none
    sug: [who-bec-2018/ams-dm]
    fixs: none
    base: none
    q: none
    ep: [who-bec-2018/ams-ep]
    men: [who-bec-2018/ams-men, who-bec-2018/ams-hiv]
    od: [who-bec-2018/ams-od]
    alc: [who-bec-2018/ams-alc]
    pest: [who-bec-2018/ams-pest]
    inj: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Suddenly confused or drowsy: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:men', to: brain, type: shown-on-body }
  - { from: 'box:inj', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Confused, drowsy or<br/>not as usual"] --> sug{"Blood sugar<br/>low?"}
  sug -->|yes| fixs["Give sugar<br/>now"]
  sug -->|no| base["Ask the family: how is the person<br/>normally, since when, how fast?"]
  base --> q{"What do they<br/>tell?"}
  q -->|known epilepsy| ep["After a seizure: should clear in<br/>minutes to hours, if not look further"]
  q -->|"fever, rash, stiff neck, HIV"| men["Meningitis or infection<br/>of the brain"]
  q -->|"drugs, depression, empty packs"| od["Overdose"]
  q -->|daily alcohol| alc["Withdrawal"]
  q -->|"farm, pesticides"| pest["Poisoning"]
  q -->|"fall, blow, blood thinner"| inj["Bleeding inside<br/>the skull"]
```

Point at a box to see the recommendation behind it.

The question about the usual state, empty packs and bleeding after a fall are general knowledge.
