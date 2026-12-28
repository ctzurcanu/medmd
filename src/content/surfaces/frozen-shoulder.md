---
title: 'Frozen shoulder'
license: cc-by-nc-4.0
diagram:
  summary: 'First pain, then stiff, then better.'
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Adhesive capsulitis' }]
  specialties: [Orthopaedics, Rehabilitation, General practice]
  systems: [Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    out: none
    oth: none
    edu: [karm-frozen-2025/self]
    bad: [karm-frozen-2025/inj]
    inj: [karm-frozen-2025/inj, karm-frozen-2025/both, karm-frozen-2025/us]
    gen: [karm-frozen-2025/self]
    hyd: [karm-frozen-2025/hyd, karm-frozen-2025/ssn, karm-frozen-2025/ha]
    mua: [karm-frozen-2025/mua]
    good: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Frozen shoulder' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Shoulder painful and stiff,<br/>worse at night"] --> out{"Turning the arm outward<br/>limited, also when helped?"}
  out -->|no| oth["Tendon or<br/>other cause"]
  out -->|yes| edu["X-ray, blood sugar; explain:<br/>it takes 1–3 years"]
  edu --> bad{"Pain in the way of<br/>sleep or work?"}
  bad -->|yes| inj["Steroid injection into the joint<br/>and physiotherapy"]
  bad -->|no| gen["Gentle stretching<br/>every day"]
  inj -->|not enough after weeks| hyd["Injection with stretching by fluid;<br/>nerve block for pain"]
  hyd -->|still stiff after 6 months| mua["Moving under anaesthesia<br/>or keyhole surgery"]
  gen --> good["Most get well"]
  inj --> good
```

Point at a box to see the recommendation behind it.

How to recognise it, the X-ray, times and the last boxes are general knowledge. See [shoulder pain](../shoulder-pain/).
