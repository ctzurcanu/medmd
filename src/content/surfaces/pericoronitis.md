---
title: 'Inflamed gum around an erupting tooth'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When dental care is enough for pericoronitis and which signs of spread require emergency care.'
  topic: 'Eyes, ears, nose and teeth'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Pericoronitis' }, { name: 'Dental infection' }]
  specialties: [Dentistry, Emergency medicine]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adolescents, Adults]
  boxes:
    start: [who-aware-2022/8-gum]
    spread: [who-aware-2022/8-spread]
    urgent: [who-aware-2022/8-spread, who-aware-2022/8-antibiotic]
    clean: [who-aware-2022/8-gum]
    pus: [who-aware-2022/8-drain]
    source: [who-aware-2022/8-drain]
    risk: [who-aware-2022/8-antibiotic]
    usual: [who-aware-2022/8-antibiotic]
    extra: [who-aware-2022/8-antibiotic]
    monitor: [who-aware-2022/8-gum, who-aware-2022/8-spread]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Inflamed gum around an erupting tooth' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: teeth, label: Teeth, select: ['ZA:collection:Teeth'], view: front }
links:
  - { from: 'box:start', to: teeth, type: shown-on-body }
  - { from: 'box:source', to: teeth, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sore gum around a partially<br/>erupted tooth"] --> spread{"Signs of spread or<br/>systemic illness?"}
  spread -->|yes| urgent(["Emergency hospital care<br/>Antibiotics and urgent<br/>dental treatment"])
  spread -->|no| clean["Professional cleaning<br/>and saline mouth rinses"]
  clean --> pus{"Pus under<br/>the gum flap?"}
  pus -->|yes| source["Dentist drains the collection<br/>or extracts the tooth if needed"]
  pus -->|no| risk{"Severely<br/>immunocompromised?"}
  source --> risk
  risk -->|yes| extra["Consider adding antibiotics"]
  risk -->|no| usual["No routine antibiotics"]
  extra --> monitor(["Monitor for spread"])
  usual --> monitor
```

Difficulty breathing, swallowing or opening the mouth, new facial or neck swelling, fever or a rapid pulse may signal spread. Neck infection can obstruct the airway. Escalate immediately if these signs develop.
