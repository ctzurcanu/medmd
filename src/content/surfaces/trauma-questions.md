---
title: 'After something terrible: five questions'
license: us-government-work
diagram:
  summary: 'PC-PTSD-5, a short screen for post-traumatic stress.'
  topic: Mental health and substance use
  anamnesis: Mental health questions
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Stress disorders, post-traumatic' }]
  specialties: [Psychiatry, General practice]
  systems: [Nervous system]
  stages: [Screening]
  patients: [Adults]
  boxes:
    start: [va-pcptsd-2026/ev]
    zero: [va-pcptsd-2026/ev]
    a: [va-pcptsd-2026/five]
    b: [va-pcptsd-2026/five]
    c: [va-pcptsd-2026/five]
    d: [va-pcptsd-2026/five]
    e: [va-pcptsd-2026/five]
    sum: [va-pcptsd-2026/cut]
    low: none
    high: [va-pcptsd-2026/next]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'After something terrible: five questions' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Ever lived through or seen something<br/>horrible or very frightening?"} -->|no| zero["Score 0:<br/>stop here"]
  start -->|yes| a["Past month: nightmares, or thoughts<br/>that came unwanted?"]
  a --> b["Tried hard not to think of it,<br/>or avoided places?"]
  b --> c["Always on guard, watchful,<br/>easily startled?"]
  c --> d["Numb, or far from people<br/>and things?"]
  d --> e["Guilty, or cannot stop<br/>blaming yourself or others?"]
  e --> sum{"4 or 5 times<br/>yes?"}
  sum -->|yes| high["Full assessment for<br/>post-traumatic stress"]
  sum -->|no| low["Offer to talk again; with 3,<br/>above all in women, think of it"]
```

Point at a box to see the recommendation behind it.

Nobody has to tell the event itself (general knowledge).
