---
title: 'Acne'
license: cc-by-4.0
diagram:
  summary: 'Creams, tablets and when isotretinoin.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Acne' }]
  specialties: [Dermatology]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adolescents, Adults]
  boxes:
    start: none
    sev: none
    top: [euroguiderm-acne-2026/top]
    ok: none
    keep: [euroguiderm-acne-2026/top]
    ab: [euroguiderm-acne-2026/ab]
    horm: [euroguiderm-acne-2026/horm]
    ok2: none
    iso: [euroguiderm-acne-2026/iso]
    preg: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Acne' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Blackheads, pimples:<br/>gentle washing"] --> sev{"Nodules<br/>or scars?"}
  sev -->|no| top["Adapalene with<br/>benzoyl peroxide"]
  top --> ok{"Better after<br/>12 weeks?"}
  ok -->|yes| keep["Go on with<br/>adapalene"]
  ok -->|no| ab["Add doxycycline or lymecycline,<br/>3 months at most"]
  ab --> ok2{"Better?"}
  ab -->|"women: another way"| horm["Hormonal<br/>contraceptive"]
  ok2 -->|yes| keep
  ok2 -->|no| iso["Isotretinoin, at<br/>least 6 months"]
  sev -->|yes| iso
  iso --> preg["Never in pregnancy: safe contraception;<br/>watch the mood"]
```

Point at a box to see the recommendation behind it.

Benzoyl peroxide, 12 weeks and the warnings on pregnancy and mood are general knowledge.
