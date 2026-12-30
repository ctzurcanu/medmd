---
title: "Apnoea of prematurity"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How the indication changes the strength of the recommendation for caffeine."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Apnoea of prematurity"}, {"name": "Preterm birth"}]
  specialties: [Neonatology, Intensive care]
  systems: [Respiratory system]
  stages: [Prevention, Treatment]
  patients: [Newborns]
  boxes:
    reason: [who-preterm-2022/B.4, who-preterm-2022/B.6]
    treat: [who-preterm-2022/B.4]
    duration: [who-preterm-2022/B.4]
    age: [who-preterm-2022/B.6]
    discuss: [who-preterm-2022/B.6]
    later: [who-preterm-2022/B.6]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Apnoea of prematurity" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:reason', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  reason{"Why is the neonatal team<br/>considering caffeine?"}
  reason -->|Established apnoea| treat["Use caffeine to treat apnoea"]
  treat --> duration["Individualise the treatment duration"]
  reason -->|Prevention| age{"Born before 34 weeks?"}
  age -->|Yes| discuss["Consider caffeine with parents<br/>Discuss uncertainties about harms"]
  age -->|No, born at 34 to under 37 weeks| later["Consider only when clinically indicated<br/>Evidence is limited at this age"]
```

This chart assumes the neonatal team has assessed the infant. It does not cover initial resuscitation or investigation of other causes of apnoea. See also [caffeine around extubation](../preterm-extubation/).
