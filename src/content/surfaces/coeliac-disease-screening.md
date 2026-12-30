---
title: 'Coeliac disease screening without symptoms'
license: uspstf
diagram:
  summary: 'How family history or type 1 diabetes affects risk and where screening gives way to diagnosis.'
  topic: 'Digestive system'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Coeliac disease' }]
  specialties: [General practice, Gastroenterology, Paediatrics]
  systems: [Digestive system]
  stages: [Screening]
  patients: [Children, Adolescents, Adults]
  boxes:
    start: [uspstf-coeliac-2017/scope]
    clues: [uspstf-coeliac-2017/scope]
    diagnostic: none
    high: [uspstf-coeliac-2017/risk]
    targeted: [uspstf-coeliac-2017/screen]
    general: [uspstf-coeliac-2017/screen]
    confirm: [uspstf-coeliac-2017/test]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Coeliac disease screening without symptoms' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gut, label: Small intestine, select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:start', to: gut, type: shown-on-body }
  - { from: 'box:confirm', to: gut, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Considering coeliac testing"] --> clues{"Digestive symptoms, unexplained<br/>anaemia, short stature or other clues?"}
  clues -->|Yes| diagnostic(["Investigate suspected disease"])
  clues -->|No| high{"Family history, type 1 diabetes<br/>or another risk factor?"}
  high -->|Yes| targeted["Benefit of targeted screening<br/>remains uncertain"]
  high -->|No| general["Benefit of general screening<br/>remains uncertain"]
  targeted -->|If antibodies are positive| confirm(["Clarify the diagnosis before<br/>starting a gluten-free diet"])
  general -->|If antibodies are positive| confirm
  click diagnostic "/diagrams/coeliac-history"
```

The Task Force found insufficient evidence even for screening higher-risk people without symptoms. Clinical suspicion changes the question. See [coeliac disease assessment](../coeliac-diagnosis/) for the adult diagnostic approach.
