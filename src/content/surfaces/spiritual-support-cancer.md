---
title: "Spiritual support during cancer care"
license: nci-text
diagram:
  summary: "Follow the patient’s preferences when discussing beliefs, care goals and referral."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Spiritual distress" }]
  specialties: [Oncology, Palliative care]
  systems: [Mental health]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: [nci-spirituality-hp/preferences]
    concerns: [nci-spirituality-hp/preferences]
    listen: [nci-spirituality-hp/goals]
    goals: [nci-spirituality-hp/goals]
    wish: [nci-spirituality-hp/referral]
    refer: [nci-spirituality-hp/referral]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Spiritual support during cancer care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["During cancer care, invite discussion<br/>of spiritual concerns"] --> concerns{"Patient wants<br/>to discuss them?"}
  concerns -->|yes| listen["Listen and acknowledge concerns"]
  listen --> goals["Explore how beliefs relate<br/>to goals and treatment choices"]
  goals --> wish{"Additional support wanted?"}
  wish -->|yes| refer["Offer a chaplain, chosen faith leader<br/>or support group"]
```

Point at a box to see its supporting recommendation.

The patient decides whether to discuss beliefs or involve someone else. No particular religious practice is assumed.
