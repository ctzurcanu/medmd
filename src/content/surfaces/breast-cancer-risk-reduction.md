---
title: "Breast cancer: medicines to reduce risk"
license: uspstf
diagram:
  summary: "Which women are offered a medicine to lower their risk of breast cancer."
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Breast neoplasms }]
  specialties: [General practice, Oncology]
  systems: [Reproductive system]
  stages: [Prevention]
  patients: [Women]
  boxes:
    start: [uspstf-breast-meds-2019/excluded]
    risk: [uspstf-breast-meds-2019/risk]
    no: [uspstf-breast-meds-2019/others]
    harms: [uspstf-breast-meds-2019/harms]
    avoid: [uspstf-breast-meds-2019/offer]
    offer: [uspstf-breast-meds-2019/offer]
    drug: [uspstf-breast-meds-2019/offer]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Breast cancer: medicines to reduce risk" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: breast, label: "Breast", latin: "mamma", select: ["TA98FEMALE:A16.0.02.001"], view: front }
      - { id: uterus, label: "Uterus", latin: "uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
links:
  - { from: 'box:start', to: breast, type: shown-on-body }
  - { from: 'box:harms', to: uterus, type: shown-on-body, note: "Tamoxifen raises the risk of endometrial cancer" }
---

```mermaid
flowchart TD
  start["Woman of 35 or older who never had breast cancer or ductal carcinoma in situ"]
  risk{"At increased risk by a risk tool or by history?"}
  no(["No routine use of these medicines"])
  harms{"High risk of adverse effects, such as blood clots?"}
  avoid(["Not offered: harms may outweigh benefit"])
  offer["Offer, and decide together"]
  drug(["Tamoxifen, raloxifene or an aromatase inhibitor"])
  start --> risk
  risk -->|"no"| no
  risk -->|"yes"| harms
  harms -->|"yes"| avoid
  harms -->|"no"| offer
  offer --> drug
```
