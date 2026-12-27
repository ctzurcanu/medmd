---
title: 'Treating anxiety and panic disorder'
license: cc-by-nc-sa-3.0
diagram:
  summary: 'CBT, first medicines, and how long.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Generalised anxiety disorder' }, { name: 'Panic disorder' }]
  specialties: [Psychiatry, General practice]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [ips-gad-2017/ex]
    pref: [ips-gad-2017/cbt]
    cbt: [ips-gad-2017/cbt]
    med: [ips-gad-2017/first, ips-gad-2017/low, ips-gad-2017/panic]
    ok: none
    alt: [ips-gad-2017/alt, ips-gad-2017/bzd]
    dur: [ips-gad-2017/panic, ips-gad-2017/stop]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Treating anxiety and panic disorder' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Exclude thyroid disease, other illness,<br/>substances"] --> pref{"Shared choice"}
  pref -->|talking treatment| cbt["Cognitive behavioural<br/>therapy"]
  pref -->|medicine| med["SSRI or SNRI, start low<br/>(pregabalin for general<br/>anxiety)"]
  cbt --> ok{"Better?"}
  med --> ok
  ok -->|no| alt["Combine both, or change medicine:<br/>buspirone, hydroxyzine"]
  ok -->|yes| dur["Go on for 6 months or more;<br/>do not stop suddenly"]
  alt --> dur
```

Point at a box to see the recommendation behind it.

The source gives 6 to 12 months for generalised anxiety and at least 6 to 8 months for panic disorder. Benzodiazepines are not for long-term use unless other treatment has failed.
