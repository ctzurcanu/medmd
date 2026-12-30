---
title: "Intravenous zidovudine during labour"
license: us-government-work
diagram:
  summary: "Use recent HIV RNA, adherence and any new positive test to guide intrapartum prophylaxis."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection in pregnancy"}]
  specialties: ["Obstetrics", "Infectious diseases"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Prevention"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["nih-hiv-perinatal/hiv-intrapartum-zidovudine-1"]
    n1: ["nih-hiv-perinatal/hiv-intrapartum-zidovudine-2"]
    n2: ["nih-hiv-perinatal/hiv-intrapartum-zidovudine-3"]
    n3: ["nih-hiv-perinatal/hiv-intrapartum-zidovudine-4"]
    n4: ["nih-hiv-perinatal/hiv-intrapartum-zidovudine-5"]
    n5: ["nih-hiv-perinatal/hiv-intrapartum-zidovudine-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Intravenous zidovudine during labour" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Continue prescribed<br/>antiretrovirals on schedule<br/>through labour and planned<br/>caesarean birth"]
    n1{"Positive expedited screen,<br/>uncertain adherence, unknown<br/>HIV RNA or above 1000 copies<br/>per mL?"}
    n2["Give intravenous zidovudine at<br/>presentation in labour or at<br/>least 3 hours before planned<br/>caesarean birth"]
    n3{"On treatment with reliable<br/>adherence and HIV RNA below 50<br/>copies per mL within 4 weeks of<br/>birth?"}
    n4["Intravenous zidovudine is<br/>unnecessary"]
    n5["For 50 to 1000 copies per mL on<br/>treatment, discuss possible<br/>added benefit case by case with<br/>the patient and HIV team"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
