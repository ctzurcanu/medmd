---
title: "Low back and pelvic pain in pregnancy"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How the role of exercise changes when pelvic pain comes from pubic symphysis dysfunction."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Low back pain" }, { name: "Pelvic girdle pain" }]
  specialties: ["Obstetrics", "General practice", "Physiotherapy"]
  systems: ["Musculoskeletal system"]
  stages: ["Prevention", "Treatment"]
  patients: ["Pregnant women"]
  boxes:
    goal: [who-maternal-2025/back-prevention, who-maternal-2025/back-options]
    prevent: [who-maternal-2025/back-prevention]
    site: [who-maternal-2025/back-exercise, who-maternal-2025/back-options]
    low: [who-maternal-2025/back-exercise]
    pubic: [who-maternal-2025/back-exercise]
    options: [who-maternal-2025/back-options]
    choose: [who-maternal-2025/back-options]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Low back and pelvic pain in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: spine, label: "Lumbar vertebrae", select: ["TA98FEMALE:A02.2.04.001"], view: back }
      - { id: pubis, label: "Pubic symphysis", select: ["TA98FEMALE:A03.6.02.001"], view: front }
links:
  - { from: 'box:low', to: spine, type: shown-on-body }
  - { from: 'box:pubic', to: pubis, type: shown-on-body }
---

```mermaid
flowchart TD
  goal{"Aim of care?"}
  prevent["Recommend regular exercise on land or in water"]
  site{"Pain source?"}
  low["Exercise may ease low back pain"]
  pubic["Avoid exercise<br/>as treatment<br/>It may worsen pain"]
  options["Discuss physiotherapy, a support belt or acupuncture"]
  choose["Choose together based on preferences and access"]
  goal -->|Prevention| prevent
  goal -->|Relief| site
  site -->|Low back pain| low
  site -->|Pubic symphysis dysfunction| pubic
  site -->|Other pelvic pain| options
  low --> options
  pubic --> options
  options --> choose
```

These options apply to pregnancy-related musculoskeletal pain after assessment. Explain that symptoms usually improve in the months after birth. Evidence on side effects of alternative therapies is limited.
