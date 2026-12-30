---
title: 'Pancreatic cancer screening'
license: uspstf
diagram:
  summary: 'Distinguish inherited or familial pancreatic cancer risk from risk associated with diabetes, smoking or chronic pancreatitis.'
  topic: 'Cancer'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Pancreatic cancer' }, { name: 'Hereditary pancreatitis' }]
  specialties: [General practice, Gastroenterology]
  systems: [Digestive system]
  stages: [Screening]
  patients: [Adults]
  boxes:
    start: [uspstf-pancreatic-2019/scope]
    genes: [uspstf-pancreatic-2019/scope]
    high: [uspstf-pancreatic-2019/scope]
    common: [uspstf-pancreatic-2019/risk]
    clarify: [uspstf-pancreatic-2019/risk]
    avoid: [uspstf-pancreatic-2019/avoid]
    discuss: [uspstf-pancreatic-2019/harm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pancreatic cancer screening' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, select: ['ZA:Pancreas'], view: front }
links:
  - { from: 'box:start', to: pancreas, type: shown-on-body }
  - { from: 'box:avoid', to: pancreas, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult without symptoms<br/>of pancreatic cancer"] --> genes{"Familial pancreatic cancer<br/>or high-risk genetic syndrome?"}
  genes -->|Yes| high(["Consider inherited risk separately"])
  genes -->|No| common{"Diabetes, smoking, obesity, older age<br/>or chronic pancreatitis?"}
  common -->|Yes| clarify["These risks alone do not<br/>justify population screening"]
  common -->|No| avoid["Do not screen for<br/>pancreatic cancer"]
  clarify --> avoid
  avoid --> discuss(["Discuss false alarms and possible<br/>complications of pancreatic surgery"])
```

Hereditary pancreatitis differs from chronic pancreatitis without an inherited syndrome. A [pancreatic cyst already seen on imaging](../pancreatic-cyst/) is a separate clinical question.
