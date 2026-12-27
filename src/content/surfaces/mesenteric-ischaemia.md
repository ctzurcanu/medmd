---
title: 'Blocked blood supply of the bowel (acute mesenteric ischaemia)'
license: cc-by-4.0
diagram:
  summary: 'CT angiography without delay, then a treatment for each cause.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Mesenteric ischaemia' }]
  specialties: [Surgery, Emergency medicine, Vascular surgery]
  systems: [Digestive system, Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [wses-ischaemia-2022/1]
    cta: [wses-ischaemia-2022/5]
    resus: [wses-ischaemia-2022/7, wses-ischaemia-2022/8]
    perit: [wses-ischaemia-2022/9]
    lap: [wses-ischaemia-2022/9]
    cause: [wses-ischaemia-2022/10, wses-ischaemia-2022/12, wses-ischaemia-2022/13]
    art: [wses-ischaemia-2022/10]
    after: [wses-ischaemia-2022/18]
    ven: [wses-ischaemia-2022/12]
    nomi: [wses-ischaemia-2022/6, wses-ischaemia-2022/13]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Blocked blood supply of the bowel (acute mesenteric ischaemia)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: sma, label: Superior mesenteric artery, latin: 'a. mesenterica superior', select: ['BDM:male:human_20_male_cardiovascular_system-superior_mesenteric_artery_ID'], view: front }
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:art', to: sma, type: shown-on-body }
  - { from: 'box:lap', to: small-intestine, type: shown-on-body }
  - { from: 'box:nomi', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Severe abdominal pain, out of<br/>proportion to the examination"] --> cta["CT angiography<br/>without delay"]
  cta -->|confirmed| resus["Fluids, nasogastric tube,<br/>broad antibiotics"]
  resus --> perit{"Overt<br/>peritonitis?"}
  perit -->|yes| lap["Prompt laparoscopy<br/>or laparotomy"]
  perit -->|no| cause{"Cause?"}
  cause -->|artery blocked| art["Endovascular<br/>revascularisation"]
  art --> after["Surveillance imaging and<br/>long-term anticoagulation"]
  cause -->|vein thrombosis| ven["Continuous<br/>heparin infusion"]
  cause -->|low flow| nomi["Correct the cause; resect<br/>infarcted bowel promptly"]
```

Point at a box to see the recommendation behind it.

**Low flow (non-occlusive)** is suspected in critically ill patients with abdominal pain or distension who need vasopressors. No blood test is accurate enough to rule ischaemia in or out.
