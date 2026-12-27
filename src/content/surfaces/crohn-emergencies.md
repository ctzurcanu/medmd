---
title: 'Crohn’s disease in the emergency department'
license: cc-by-4.0
diagram:
  summary: 'Abscess, obstruction, perforation and perianal abscess.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Crohn’s disease' }, { name: 'Inflammatory bowel disease' }]
  specialties: [Surgery, Emergency medicine, Gastroenterology]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    ct: [wses-ibd-2021/ct]
    find: none
    perf: [wses-ibd-2021/surg]
    size: none
    drain: [wses-ibd-2021/drain]
    small: [wses-ibd-2021/small]
    obs: [wses-ibd-2021/obs]
    peri: [wses-ibd-2021/peri]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Crohn’s disease in the emergency department' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:start', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Crohn’s disease with<br/>an acute abdomen"] --> ct["CT with contrast"]
  ct --> find{"What is found?"}
  find -->|free perforation| perf["Surgery now"]
  find -->|abscess| size{"Above 3 cm?"}
  size -->|yes| drain["Drain through the skin<br/>+ antibiotics"]
  size -->|no| small["Antibiotics and<br/>close monitoring"]
  find -->|scarred narrowing with blockage| obs["Surgery"]
  start -->|abscess at the anus| peri["Drain it; do not search<br/>for a fistula"]
```

Point at a box to see the recommendation behind it.

Unstable patients with one of these complications need emergency surgical exploration.
