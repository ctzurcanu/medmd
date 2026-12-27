---
title: 'Blocked or burst bowel from cancer'
license: cc-by-4.0
diagram:
  summary: 'CT when stable; surgery at once when not.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Colorectal cancer' }, { name: 'Bowel obstruction' }]
  specialties: [Surgery, Oncology]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    per: [wses-crc-em-2018/sep]
    now: [wses-crc-em-2018/sep]
    ct: [wses-crc-em-2018/us]
    what: [wses-crc-em-2018/us]
    rec: [wses-crc-em-2018/rect]
    blk: [wses-crc-em-2018/ana]
    side: [wses-crc-em-2018/right, wses-crc-em-2018/left, wses-crc-em-2018/far]
    r: [wses-crc-em-2018/right]
    l: [wses-crc-em-2018/left]
    f: [wses-crc-em-2018/far]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Blocked or burst bowel from cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
links:
  - { from: 'box:start', to: large-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Swollen belly, no stool or gas,<br/>or sudden strong pain"] --> per{"Peritonitis<br/>or shock?"}
  per -->|yes| now["Antibiotics and surgery;<br/>do not wait for CT"]
  per -->|no| ct["CT of<br/>the belly"]
  ct --> what{"Blocked<br/>or burst?"}
  what -->|blocked, rectum| rec["Loop<br/>colostomy"]
  what -->|blocked, colon| blk["Remove; join directly<br/>if condition allows"]
  what -->|burst| side{"Where?"}
  side -->|right| r["Right colectomy; ileostomy<br/>when very ill"]
  side -->|left| l["Remove, join, perhaps<br/>protective ileostomy"]
  side -->|far from tumour| f["Subtotal<br/>colectomy"]
```

Point at a box to see the recommendation behind it.

A stent through the endoscope is another way in centres that do it (general knowledge).
