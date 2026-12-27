---
title: 'High blood pressure: starting treatment'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: Who is offered drug treatment once hypertension is confirmed, how soon, and with which classes of drugs.
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Hypertension, mesh: D006973 }]
  icd11: [{ code: BA00, title: Essential hypertension }]
  specialties: [General practice, Cardiology, Nephrology]
  systems: [Cardiovascular system, Urinary system]
  stages: [Treatment]
  patients: [Adults, Adults with diabetes, Adults with chronic kidney disease, Adults with cardiovascular disease]
  boxes:
    start: none
    high: [who-htn-2021/1a]
    middle: [who-htn-2021/1b, who-htn-2021/1c]
    cvd: [who-htn-2021/1b]
    risk: [who-htn-2021/1c]
    watch: none
    treat: [who-htn-2021/1a, who-htn-2021/1-timing]
    tests: [who-htn-2021/2, who-htn-2021/3]
    drugs: [who-htn-2021/4]
    combine: [who-htn-2021/5]
    follow: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'High blood pressure: starting treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:cvd', to: heart, type: shown-on-body }
  - { from: 'box:cvd', to: brain, type: shown-on-body }
  - { from: 'box:risk', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start(["Hypertension confirmed"]) --> high{"Systolic 140 or more, or<br/>diastolic 90 or more?"}
  high -->|yes| treat["Start drug treatment<br/>within four weeks,<br/>faster if pressure is high or<br/>organs are damaged"]
  high -->|no| middle{"Systolic 130 to 139?"}
  middle -->|yes| cvd{"Cardiovascular<br/>disease?"}
  middle -->|no| watch["No drug treatment under<br/>these recommendations"]
  cvd -->|yes| treat
  cvd -->|no| risk{"High cardiovascular risk,<br/>diabetes or chronic<br/>kidney disease?"}
  risk -->|"yes (suggested)"| treat
  risk -->|no| watch
  treat --> drugs["Thiazide or thiazide-like,<br/>ACE inhibitor or ARB, or<br/>long-acting dihydropyridine CCB"]
  treat -.->|"only if no delay"| tests["Tests and assessment<br/>of cardiovascular risk"]
  drugs --> combine["Consider two of these classes<br/>from the start, preferably<br/>in a single pill"]
  combine --> follow(["Targets and follow-up"])
  click follow "/diagrams/hypertension-follow-up"
```

Pressures are in mmHg. ARB: angiotensin-receptor blocker. CCB: calcium channel blocker.

**What this diagram leaves out.** It gives no doses, contraindications or interactions, and it does not cover pregnancy or emergencies.
