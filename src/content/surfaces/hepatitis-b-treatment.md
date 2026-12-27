---
title: "Chronic hepatitis B: who is treated"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Four reasons to treat, the choice of drug, and prevention in pregnancy."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: "Hepatitis B, chronic" }]
  specialties: [Hepatology, Infectious diseases, General practice]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Adolescents, Pregnant women]
  boxes:
    start: [who-hbv-2024/hdv]
    preg: [who-hbv-2024/pregnancy]
    tdfp: [who-hbv-2024/pregnancy]
    fib: [who-hbv-2024/fibrosis]
    grp: [who-hbv-2024/groups]
    can: [who-hbv-2024/dna, who-hbv-2024/alt]
    dna: [who-hbv-2024/dna]
    alt: [who-hbv-2024/alt]
    wait: [who-hbv-2024/dna, who-hbv-2024/alt]
    bone: [who-hbv-2024/drugs]
    taf: [who-hbv-2024/drugs]
    tdf: [who-hbv-2024/drugs]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Chronic hepatitis B: who is treated" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: "Liver", latin: "hepar", select: ["ZA:Liver"], view: front }
      - { id: kidneys, label: "Kidneys", latin: "renes", select: ["ZA:Kidney.l", "ZA:Kidney.r"], view: back }
links:
  - { from: 'box:fib', to: liver, type: shown-on-body }
  - { from: 'box:bone', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Chronic hepatitis B, 12 or older: also test for hepatitis D"]
  preg{"Pregnant, with HBV DNA of 200,000 or more, or HBeAg?"}
  tdfp(["Tenofovir disoproxil to protect the child, ideally from the second trimester"])
  fib{"APRI over 0.5, or elastography over 7 kPa?"}
  grp{"HIV, hepatitis C or D, family history, weak immunity, diabetes, fatty liver?"}
  can{"HBV DNA available?"}
  dna{"Over 2000 IU/mL and raised ALT?"}
  alt{"ALT stays abnormal?"}
  wait(["Not now: keep monitoring"])
  bone{"Kidney disease or osteoporosis, or at risk?"}
  taf(["Tenofovir alafenamide"])
  tdf(["Tenofovir disoproxil or entecavir"])
  start --> preg
  preg -->|"yes"| tdfp
  preg -->|"no"| fib
  fib -->|"yes"| bone
  fib -->|"no"| grp
  grp -->|"yes"| bone
  grp -->|"no"| can
  can -->|"yes"| dna
  can -->|"no"| alt
  dna -->|"yes"| bone
  dna -->|"no"| wait
  alt -->|"yes"| bone
  alt -->|"no"| wait
  bone -->|"yes"| taf
  bone -->|"no"| tdf
```

Prevention may also be offered to every pregnant woman with HBsAg (conditional recommendation).
