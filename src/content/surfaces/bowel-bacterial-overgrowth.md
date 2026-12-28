---
title: 'Too many bacteria in the small bowel (SIBO)'
license: cc-by-4.0
diagram:
  summary: 'Bloating with a cause: test before antibiotics.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Small intestinal bacterial overgrowth' }]
  specialties: [Gastroenterology]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    red: none
    oth: none
    why: none
    test: [fbg-sibo-2025/test, fbg-sibo-2025/prep]
    pos: [fbg-sibo-2025/test]
    no1: none
    rif: [fbg-sibo-2025/rif, fbg-sibo-2025/alt, fbg-sibo-2025/imo]
    food: [fbg-sibo-2025/fod]
    back: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Too many bacteria in the small bowel (SIBO)' }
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
  start["Bloating, wind, loose<br/>stool or constipation"] --> red{"Weight loss, blood, anaemia,<br/>or over 50 and new?"}
  red -->|yes| oth["Endoscopy and<br/>blood tests first"]
  red -->|no| why{"Bowel surgery, diabetes, scleroderma,<br/>narrow bowel?"}
  why -->|yes| test["Breath test, prepared<br/>correctly"]
  why -->|"no, but complaints stay"| test
  test --> pos{"Positive?"}
  pos -->|no| no1["Irritable bowel or<br/>other cause"]
  pos -->|yes| rif["Rifaximin about 2 weeks,<br/>or another antibiotic"]
  rif --> food["Lighter food for<br/>at most 6 weeks"]
  food --> back["Returns: treat the cause;<br/>check vitamin B12"]
```

Point at a box to see the recommendation behind it.

Warning signs, risks, the 2 weeks and vitamin B12 are general knowledge.
