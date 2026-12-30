---
title: 'Monitoring a child in shock with severe malnutrition'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'What to watch during emergency fluid treatment and when to stop the infusion and escalate.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Wasting' }, { name: 'Shock' }]
  specialties: [Paediatrics, Emergency medicine]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Infants, Children]
  boxes:
    start: [who-bec-2018/shock-malnutrition, who-wasting-2023/B1]
    plan: [who-bec-2018/shock-malnutrition]
    checks: [who-bec-2018/shock-monitor]
    risk: [who-bec-2018/shock-monitor]
    stop: [who-bec-2018/shock-monitor]
    response: [who-bec-2018/shock-response]
    help: [who-bec-2018/shock-response]
    reassess: [who-bec-2018/shock-response]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Monitoring a child in shock with severe malnutrition' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Shock with severe malnutrition<br/>Start emergency care immediately"] --> plan["Use the specialist paediatric<br/>fluid protocol and glucose support"]
  plan --> checks["Check breathing, pulse and lungs<br/>every five minutes during infusion"]
  checks --> risk{"Breathing worse, lung<br/>crackles or concerning<br/>rise in pulse or breathing?"}
  risk -->|yes| stop(["Stop the infusion<br/>Call for advanced help now"])
  risk -->|no| response{"Improving after<br/>the first infusion?"}
  response -->|no| help(["Escalate urgently to advanced care"])
  response -->|yes| reassess(["Reassess perfusion and<br/>the next rehydration step"])
```

This monitoring pathway applies during supervised emergency treatment. The ordinary fluid-loss bolus for a well-nourished child does not apply. Use the local severe malnutrition protocol for fluid type, quantity and rate. Continue monitoring throughout resuscitation.
