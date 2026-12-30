---
title: "Urine culture before treating a lower urinary infection"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Look for previous infection and resistance risk before treating suspected uncomplicated infection in adults."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Urinary tract infections"}]
  specialties: ["General practice", "Urology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-5806/lower-uti-pretreatment-culture-1"]
    n1: ["ietsi-5806/lower-uti-pretreatment-culture-2"]
    n2: ["ietsi-5806/lower-uti-pretreatment-culture-3"]
    n3: ["ietsi-5806/lower-uti-pretreatment-culture-4"]
    n4: ["ietsi-5806/lower-uti-pretreatment-culture-5"]
    n5: ["ietsi-5806/lower-uti-pretreatment-culture-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Urine culture before treating a lower urinary infection" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review eligibility for the<br/>uncomplicated urinary infection<br/>pathway"]
    n1{"Male sex, urinary tract<br/>abnormality, immunosuppression<br/>or poorly controlled diabetes?"}
    n2{"In the past 3 months, urinary<br/>infection, resistant urinary<br/>isolate or inpatient or<br/>residential healthcare stay?"}
    n3{"In that period, at least 7 days<br/>of fluoroquinolone,<br/>co-trimoxazole or<br/>broad-spectrum beta-lactam<br/>treatment?"}
    n4["Obtain a urine culture before<br/>antibiotics and review results<br/>when available"]
    n5["Continue the uncomplicated<br/>pathway without routine culture<br/>on these criteria"]
    n0 --> n1
    n1 -->|"Yes"| n4
    n1 -->|"No"| n2
    n2 -->|"Yes"| n4
    n2 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from [EsSalud, IETSI, Peru (2025)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5806) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
