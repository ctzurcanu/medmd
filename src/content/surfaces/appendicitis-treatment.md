---
title: 'Appendicitis: surgery or antibiotics'
license: cc-by-4.0
diagram:
  summary: 'When acute appendicitis is operated on, when antibiotics alone are an option, and what follows.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Appendicitis' }]
  specialties: [Surgery, Emergency medicine]
  systems: [Digestive system]
  stages: [Treatment, Follow-up]
  patients: [Adults, Children]
  boxes:
    start: none
    comp: [wses-appendicitis-2020/6.1, wses-appendicitis-2020/6.2]
    preg: [wses-appendicitis-2020/2.1.2]
    lith: [wses-appendicitis-2020/2.1.1]
    choice: [wses-appendicitis-2020/2.1.1]
    nom: [wses-appendicitis-2020/2.3]
    surg: [wses-appendicitis-2020/3.1, wses-appendicitis-2020/4.1]
    dose: [wses-appendicitis-2020/7.1]
    expert: [wses-appendicitis-2020/6.1, wses-appendicitis-2020/6.2]
    lap: [wses-appendicitis-2020/6.2]
    short: [wses-appendicitis-2020/7.2]
    drain: [wses-appendicitis-2020/6.1]
    age: [wses-appendicitis-2020/6.3, wses-appendicitis-2020/6.4]
    colon: [wses-appendicitis-2020/6.4]
    wait: [wses-appendicitis-2020/6.3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Appendicitis: surgery or antibiotics' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: appendix, label: Appendix, latin: 'appendix vermiformis', select: ['ZA:Vermiform appendix'], view: front, around: [skeletal, digestive] }
links:
  - { from: 'box:surg', to: appendix, type: shown-on-body }
  - { from: 'box:lap', to: appendix, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Acute appendicitis"] --> comp{"Phlegmon<br/>or abscess?"}
  comp -->|no| preg{"Pregnant?"}
  preg -->|yes| surg["Laparoscopic appendectomy<br/>within 24 hours"]
  preg -->|no| lith{"Stone in the<br/>appendix?"}
  lith -->|yes| surg
  lith -->|no| choice{"After discussion,<br/>patient prefers"}
  choice -->|surgery| surg
  choice -->|antibiotics| nom["Antibiotics into a vein,<br/>then by mouth"]
  surg --> dose["One antibiotic dose before,<br/>none after"]
  comp -->|yes| expert{"Advanced laparoscopic<br/>expertise?"}
  expert -->|yes| lap["Laparoscopic<br/>surgery"]
  lap --> short["Antibiotics no longer<br/>than 3 to 5 days after"]
  expert -->|no| drain["Antibiotics, and<br/>drainage if available"]
  drain --> age{"Age"}
  age -->|40 or older| colon["Colonoscopy and<br/>interval CT scan"]
  age -->|younger| wait["Appendectomy later only<br/>if symptoms return"]
```

Point at a box to see the recommendation behind it.

Antibiotics alone can fail, and complicated appendicitis can be missed; the guideline asks that patients are told so.
