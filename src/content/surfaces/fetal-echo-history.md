---
title: "Family and maternal indications for fetal echocardiography"
license: cc-by-4.0
diagram:
  summary: "Distinguish common indications from circumstances where referral is discretionary."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Congenital heart disease"}]
  specialties: ["Obstetrics", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Screening"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-heart-2023/fetal-echo-history-1"]
    n1: ["isuog-heart-2023/fetal-echo-history-2"]
    n2: ["isuog-heart-2023/fetal-echo-history-3"]
    n3: ["isuog-heart-2023/fetal-echo-history-4"]
    n4: ["isuog-heart-2023/fetal-echo-history-5"]
    n5: ["isuog-heart-2023/fetal-echo-history-6"]
    n6: ["isuog-heart-2023/fetal-echo-history-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Family and maternal indications for fetal echocardiography" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review family history on both<br/>sides and maternal exposures"]
    n1{"Congenital heart disease in a<br/>parent or sibling, or inherited<br/>childhood cardiac disease in a<br/>close relative?"}
    n2["Arrange fetal echocardiography"]
    n3{"Pregestational diabetes,<br/>anti-Ro antibodies or retinoid<br/>exposure?"}
    n4{"Second-degree relative with<br/>congenital heart disease, early<br/>gestational diabetes or<br/>assisted conception by IVF?"}
    n5["Consider fetal echocardiography<br/>after individual risk review"]
    n6["Complete the remaining fetal<br/>and exposure risk assessment"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n2
    n3 -->|"No"| n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted as a clinical flowchart from Carvalho et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 788–803, [ISUOG Practice Guidelines (updated): fetal cardiac screening](https://doi.org/10.1002/uog.26224), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
