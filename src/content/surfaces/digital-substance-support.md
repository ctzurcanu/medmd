---
title: "Digital support for alcohol and drug use"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Review consent and privacy before adding a digital service to existing support."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Alcohol use disorder"}, {"name": "Drug use disorder"}]
  specialties: ["Psychiatry", "Family medicine"]
  systems: ["Mental health"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    step0: ["who-mhgap-2023/ALC3", "who-mhgap-2023/DRU4"]
    step1: ["who-mhgap-2023/ALC3"]
    step2: ["who-mhgap-2023/DRU4"]
    step3: ["who-mhgap-2023/ALC3", "who-mhgap-2023/DRU4"]
    step4: ["who-mhgap-2023/ALC3", "who-mhgap-2023/DRU4"]
    step5: ["who-mhgap-2023/ALC3", "who-mhgap-2023/DRU4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Digital support for alcohol and drug use" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    step0{"Which use is being addressed?"}
    step1["Hazardous drinking or alcohol<br/>use disorder"]
    step2["Drug use with or without a<br/>diagnosed disorder"]
    step3{"Informed consent, privacy,<br/>confidentiality and security<br/>assured?"}
    step4["Consider adding digital care<br/>while continuing other<br/>support"]
    step5["Resolve the safeguards before<br/>using this service"]
    step0 -->|"Alcohol"| step1
    step0 -->|"Other drugs"| step2
    step1 --> step3
    step2 --> step3
    step3 -->|"Yes"| step4
    step3 -->|"No"| step5
```

See the [WHO mhGAP recommendations](https://www.ncbi.nlm.nih.gov/sites/books/NBK598420/) and the implementation remarks for ALC3, DRU4.
