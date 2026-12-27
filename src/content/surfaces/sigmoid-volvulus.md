---
title: 'Twisted sigmoid colon (volvulus)'
license: cc-by-4.0
diagram:
  summary: 'Untwisting by endoscopy, urgent surgery, and the operation that prevents the next episode.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Intestinal volvulus' }]
  specialties: [Surgery, Emergency medicine, Gastroenterology]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    xray: [wses-volvulus-2023/1, wses-volvulus-2023/2]
    danger: [wses-volvulus-2023/3, wses-volvulus-2023/4]
    ct: [wses-volvulus-2023/3]
    endo: [wses-volvulus-2023/4]
    ok: [wses-volvulus-2023/5, wses-volvulus-2023/6]
    urgent: [wses-volvulus-2023/5]
    risk: [wses-volvulus-2023/6, wses-volvulus-2023/8]
    mega: [wses-volvulus-2023/9]
    sigm: [wses-volvulus-2023/6]
    sub: [wses-volvulus-2023/9]
    fix: [wses-volvulus-2023/8]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Twisted sigmoid colon (volvulus)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: sigmoid, label: Sigmoid colon, latin: 'colon sigmoideum', select: ['ZA:Sigmoid colon'], view: front, around: [skeletal, digestive] }
links:
  - { from: 'box:endo', to: sigmoid, type: shown-on-body }
  - { from: 'box:urgent', to: sigmoid, type: shown-on-body }
  - { from: 'box:sigm', to: sigmoid, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected<br/>sigmoid volvulus"] --> xray["Blood tests with lactate,<br/>plain radiograph"]
  xray -->|doubt| ct["CT scan"]
  ct --> danger
  xray --> danger{"Ischaemia or<br/>perforation?"}
  danger -->|no| endo["Untwist with a<br/>flexible endoscope"]
  danger -->|yes| urgent["Urgent sigmoid<br/>resection"]
  endo --> ok{"Successful?"}
  ok -->|no, or colon not viable| urgent
  ok -->|yes| risk{"Fit for<br/>an operation?"}
  risk -->|no| fix["Endoscopic fixation<br/>may be considered"]
  risk -->|yes| mega{"Megacolon?"}
  mega -->|no| sigm["Sigmoid colectomy early,<br/>even in this admission"]
  mega -->|yes| sub["Subtotal<br/>colectomy"]
```

Point at a box to see the recommendation behind it.

Operations that only untwist or fix the colon prevent the next episode less well than removing it, and the guideline asks to avoid them.
