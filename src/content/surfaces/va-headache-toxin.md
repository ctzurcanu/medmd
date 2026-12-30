---
title: "Botulinum toxins for headache prevention"
license: us-government-work
diagram:
  summary: "Distinguish chronic from episodic migraine before considering preventive treatment."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Migraine"}, {"name": "Tension-type headache"}]
  specialties: ["Neurology"]
  systems: ["Nervous system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    decision: ["va-headache-2023/r14", "va-headache-2023/r15", "va-headache-2023/r26", "va-headache-2023/r25"]
    path0: ["va-headache-2023/r14"]
    path1: ["va-headache-2023/r15"]
    path2: ["va-headache-2023/r26", "va-headache-2023/r25"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Botulinum toxins for headache prevention" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which established headache<br/>pattern?"}
    decision -->|"Chronic migraine"| path0["Consider onabotulinumtoxinA"]
    decision -->|"Episodic migraine"| path1["Avoid onabotulinumtoxinA or<br/>abobotulinumtoxinA"]
    decision -->|"Chronic tension-type headache"| path2["Avoid neurotoxin injections.<br/>Consider amitriptyline"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
