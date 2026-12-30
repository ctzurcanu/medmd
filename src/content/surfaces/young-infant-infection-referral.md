---
title: "Possible serious infection in infants under 60 days"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Which signs outside hospital require hospital referral and when isolated fast breathing follows a different path."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Serious bacterial infection" }]
  specialties: ["Paediatrics", "Neonatology"]
  systems: ["Respiratory system"]
  stages: ["Diagnosis"]
  patients: ["Newborns", "Infants"]
  boxes:
    critical: [who-infant-infection-2024/critical]
    urgent: [who-infant-infection-2024/critical]
    feeding: [who-infant-infection-2024/severe]
    temp: [who-infant-infection-2024/severe]
    chest: [who-infant-infection-2024/severe]
    hospital: [who-infant-infection-2024/severe, who-infant-infection-2024/first-week]
    breaths: [who-infant-infection-2024/severe]
    age: [who-infant-infection-2024/first-week, who-infant-infection-2024/later]
    oral: [who-infant-infection-2024/later]
    other: [who-infant-infection-2024/critical, who-infant-infection-2024/severe, who-infant-infection-2024/first-week, who-infant-infection-2024/later]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Possible serious infection in infants under 60 days" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", select: ["TA98PULMONARY:male:whole"], view: front }
links:
  - { from: 'box:chest', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  critical{"Cannot feed at all, no movement or convulsions?"}
  urgent["Critical illness<br/>Refer immediately"]
  feeding["Poor feeding or movement only with stimulation"]
  temp["Temperature at least 38 °C or below 35.5 °C"]
  chest["Severe chest indrawing"]
  hospital["Refer to hospital"]
  breaths{"Any of these signs?"}
  age{"If at least 60 breaths a minute is the only sign, what age?"}
  oral["Oral amoxicillin for at least seven days<br/>Outpatient care possible"]
  other["Outside this referral pathway"]
  critical -->|Yes| urgent
  critical -->|No| feeding
  critical -->|No| temp
  critical -->|No| chest
  feeding --> breaths
  temp --> breaths
  chest --> breaths
  breaths -->|Yes| hospital
  breaths -->|No| age
  age -->|0–6 days| hospital
  age -->|7–59 days| oral
  age -->|No isolated fast breathing| other
```

For trained clinicians assessing a sick infant aged 0–59 days outside hospital. WHO’s seven-sign assessment is one part of care. This diagram assumes hospital referral is possible and omits emergency treatment and alternatives when transfer is impossible.
