---
title: "Urgent assessment for pancreatic or biliary malignancy"
license: ogl-3.0
diagram:
  summary: "Use mass, imaging, jaundice and age-specific symptom combinations to guide cancer referral."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pancreatic cancer"}, {"name": "Hepatobiliary cancer"}]
  specialties: ["General practice", "Gastroenterology"]
  systems: ["Digestive system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/hepatobiliary-alarm-referral-1"]
    n1: ["scot-referral-2025/hepatobiliary-alarm-referral-2"]
    n2: ["scot-referral-2025/hepatobiliary-alarm-referral-3"]
    n3: ["scot-referral-2025/hepatobiliary-alarm-referral-4"]
    n4: ["scot-referral-2025/hepatobiliary-alarm-referral-5"]
    n5: ["scot-referral-2025/hepatobiliary-alarm-referral-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Urgent assessment for pancreatic or biliary malignancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Suspicious hepatobiliary or<br/>pancreatic imaging, palpable<br/>upper abdominal mass or<br/>painless obstructive jaundice<br/>at age 40 or older?"}
    n1["Refer urgently for suspected<br/>hepatobiliary or pancreatic<br/>cancer"]
    n2{"In a person aged at least 55,<br/>is there weight loss of at<br/>least 5% or strong clinical<br/>suspicion of weight loss?"}
    n3{"Changed bowel habit, back or<br/>abdominal pain, nausea,<br/>vomiting or new diabetes?"}
    n4{"Age at least 55 with abdominal<br/>pain and nausea, vomiting or<br/>constipation?"}
    n5["Review other causes and<br/>safety-net persistent symptoms"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 -->|"Yes"| n1
    n3 -->|"No"| n4
    n4 -->|"Yes"| n1
    n4 -->|"No"| n5
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
