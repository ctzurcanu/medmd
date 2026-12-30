---
title: 'Speech and language screening through age five'
license: uspstf
diagram:
  summary: 'When concerns about hearing or development call for direct assessment, and what a screening tool can tell a family.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Speech delay' }, { name: 'Language disorder' }]
  specialties: [Paediatrics, Speech and language therapy]
  systems: [Nervous system]
  stages: [Screening]
  patients: [Children]
  boxes:
    start: [uspstf-speech-2024/scope]
    worry: [uspstf-speech-2024/listen]
    assess: [uspstf-speech-2024/listen]
    related: [uspstf-speech-2024/scope]
    care: [uspstf-speech-2024/scope]
    evidence: [uspstf-speech-2024/uncertain]
    decision: [uspstf-speech-2024/listen]
    limits: [uspstf-speech-2024/test]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Speech and language screening through age five' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Child aged five or younger"] --> worry{"Concern about speech, hearing,<br/>language or development?"}
  worry -->|Yes| assess(["Assess the specific concern"])
  worry -->|No| related{"Known condition affecting<br/>communication?"}
  related -->|Yes| care(["Use condition-specific assessment"])
  related -->|No| evidence["Routine screening benefit<br/>remains uncertain"]
  evidence --> decision["Decide whether and how to screen<br/>using clinical judgement"]
  decision -->|If using a tool| limits(["Explain that a detected delay<br/>may resolve or persist"])
```

Difficulty understanding language can be less obvious than difficulty producing sounds. For an established disorder, see [speech and learning support](../developmental-speech-and-learning/).
