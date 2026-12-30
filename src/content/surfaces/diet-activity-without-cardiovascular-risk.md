---
title: 'Diet and activity counselling without known cardiovascular risk factors'
license: uspstf
diagram:
  summary: 'Decide whether to offer preventive counselling based on readiness, personal goals and opportunities for healthier food or physical activity.'
  topic: 'Heart and circulation'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Cardiovascular disease' }, { name: 'Physical inactivity' }]
  specialties: [General practice, Nutrition]
  systems: [Cardiovascular system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: [uspstf-diet-low-risk-2022/scope]
    risk: [uspstf-diet-low-risk-2022/scope]
    separate: [uspstf-diet-low-risk-2022/scope]
    interest: [uspstf-diet-low-risk-2022/offer]
    preferences: [uspstf-diet-low-risk-2022/offer]
    access: [uspstf-diet-low-risk-2022/tailor]
    offer: [uspstf-diet-low-risk-2022/offer]
    agree: [uspstf-diet-low-risk-2022/goals]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Diet and activity counselling without known cardiovascular risk factors' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adult considering prevention<br/>of a first cardiovascular event"] --> risk{"Any qualifying risk factor<br/>listed below?"}
  risk -->|Yes| separate(["Use guidance for the<br/>identified risk factor"])
  risk -->|No| interest{"Interested and ready<br/>to make a change?"}
  interest -->|Unsure| preferences(["Discuss preferences before<br/>deciding on referral"])
  interest -->|Yes| access["Review ability, food access<br/>and safe activity options"]
  access --> offer["Offer counselling or refer<br/>if appropriate"]
  offer --> agree(["Agree on a realistic food<br/>or activity goal and track it"])
```

Check for raised blood pressure, abnormal lipids, impaired fasting glucose or glucose tolerance, metabolic syndrome, or a ten-year cardiovascular risk of at least 7.5%. See [counselling for raised cardiovascular risk](../diet-activity-cardiovascular-risk/) for qualifying risk factors there. An activity goal might be a gradual increase in walking time.
