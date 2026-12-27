---
title: 'Inflamed gallbladder (acute cholecystitis)'
license: cc-by-4.0
diagram:
  summary: 'Imaging, stones in the bile duct, timing of surgery, and what to do when surgery is not possible.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cholecystitis, acute' }, { name: 'Gallstones' }]
  specialties: [Surgery, Emergency medicine]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    us: [wses-cholecystitis-2020/1.2, wses-cholecystitis-2020/1.3]
    duct: [wses-cholecystitis-2020/2.4]
    mod: [wses-cholecystitis-2020/2.6]
    high: [wses-cholecystitis-2020/2.7]
    stones: [wses-cholecystitis-2020/2.8]
    fit: [wses-cholecystitis-2020/3.2, wses-cholecystitis-2020/6.1]
    time: [wses-cholecystitis-2020/4.1]
    early: [wses-cholecystitis-2020/3.1, wses-cholecystitis-2020/4.1]
    post: [wses-cholecystitis-2020/7.1]
    late: [wses-cholecystitis-2020/4.2]
    nom: [wses-cholecystitis-2020/6.1]
    drain: [wses-cholecystitis-2020/6.4]
    delay: [wses-cholecystitis-2020/6.5]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Inflamed gallbladder (acute cholecystitis)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gallbladder, label: Gallbladder, latin: 'vesica biliaris', select: ['ZA:Gallbladder'], around: [skeletal, digestive] }
links:
  - { from: 'box:us', to: gallbladder, type: shown-on-body }
  - { from: 'box:early', to: gallbladder, type: shown-on-body }
  - { from: 'box:drain', to: gallbladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected<br/>acute cholecystitis"] --> us["Examination, blood tests<br/>and ultrasound"]
  us --> duct{"Risk of stones in the<br/>common bile duct?"}
  duct -->|moderate| mod["MRCP or endoscopic ultrasound,<br/>or imaging during surgery"]
  duct -->|high| high["ERCP, or imaging<br/>during surgery"]
  mod --> stones["Remove<br/>any stones"]
  high --> stones
  duct -->|low| fit{"Suitable for<br/>surgery?"}
  stones --> fit
  fit -->|yes| time{"Within 7 days of admission<br/>and 10 of symptoms?"}
  time -->|yes| early["Laparoscopic<br/>cholecystectomy now"]
  early --> post["Uncomplicated: no routine<br/>antibiotics afterwards"]
  time -->|no| late["Operate after<br/>6 weeks"]
  fit -->|no| nom["Antibiotics<br/>and observation"]
  nom -->|fails| drain["Drain the<br/>gallbladder"]
  drain --> delay["Surgery later, once<br/>risks are lower"]
```

Point at a box to see the recommendation behind it.

A high risk because of illness is not by itself a reason to drain: the guideline prefers laparoscopic surgery to drainage in high-risk patients who can have it. Septic shock and absolute contraindications to anaesthesia rule surgery out.
