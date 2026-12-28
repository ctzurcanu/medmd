---
title: 'Belly pain again and again in a child: what to ask'
license: cc-by-4.0
diagram:
  summary: 'Body, food and life of the child.'
  topic: Children and adolescents
  anamnesis: Warning signs
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Abdominal pain' }]
  specialties: [Paediatrics, General practice]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Children, Adolescents]
  boxes:
    start: [fapd-2025/hist]
    acute: none
    surg: none
    al: [fapd-2025/alarm]
    inv: [fapd-2025/inv]
    food: [fapd-2025/hist]
    life: [fapd-2025/soc]
    safe: [fapd-2025/abuse]
    fun: [fapd-2025/none, fapd-2025/simple]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Belly pain again and again in a child: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:inv', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Belly pain that<br/>comes back"] --> acute{"Now sudden, severe,<br/>or green vomit?"}
  acute -->|yes| surg["Surgeon<br/>today"]
  acute -->|no| al{"Weight loss, blood in the stool, late puberty,<br/>fever, pain at night?"}
  al -->|yes| inv["Laboratory, ultrasound,<br/>endoscopy"]
  al -->|no| food["Where and when, stools, meals, milk,<br/>drinks, medicines"]
  food --> life["School, friends, family,<br/>worries, sleep"]
  life --> safe["Speak with the child alone:<br/>is anyone hurting you?"]
  safe --> fun["Simple tests normal: functional pain.<br/>It is real, and harmless"]
```

Point at a box to see the recommendation behind it.

The first step, fever and pain at night, and speaking alone are general knowledge.
