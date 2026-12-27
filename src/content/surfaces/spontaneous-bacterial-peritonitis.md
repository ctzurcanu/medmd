---
title: 'Infected ascites in cirrhosis (spontaneous bacterial peritonitis)'
license: cc-by-nc-4.0
diagram:
  summary: 'When the fluid is tested, what counts as infection, and treatment with antibiotics and albumin.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Peritonitis' }, { name: 'Liver cirrhosis' }]
  specialties: [Hepatology, Gastroenterology, Emergency medicine]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment, Prevention]
  patients: [Adults]
  boxes:
    start: [bsg-ascites-2020/2.1, bsg-ascites-2020/2.2]
    tap: [bsg-ascites-2020/2.1, bsg-ascites-2020/2.4]
    inf: [bsg-ascites-2020/2.3]
    no: [bsg-ascites-2020/2.3]
    ab: [bsg-ascites-2020/2.5]
    cr: [bsg-ascites-2020/6.3]
    alb: [bsg-ascites-2020/6.3]
    resp: [bsg-ascites-2020/2.6]
    again: [bsg-ascites-2020/2.6]
    prev: [bsg-ascites-2020/2.8]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Infected ascites in cirrhosis (spontaneous bacterial peritonitis)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cirrhosis with ascites: admitted,<br/>or bleeding, fever or worse"] --> tap["Test the fluid without delay;<br/>culture at the bedside"]
  tap --> inf{"Neutrophils above<br/>250/mm³?"}
  inf -->|no| no["Not spontaneous<br/>bacterial peritonitis"]
  inf -->|yes| ab["Antibiotics immediately,<br/>by local resistance"]
  ab --> cr{"Creatinine raised<br/>or rising?"}
  cr -->|yes| alb["Albumin 1.5 g/kg within 6 hours,<br/>1 g/kg on day 3"]
  cr -->|no| resp{"Good<br/>response?"}
  alb --> resp
  resp -->|no| again["Consider a second test<br/>at 48 hours"]
  resp -->|yes| prev["Consider a daily antibiotic<br/>to prevent another"]
```

Point at a box to see the recommendation behind it.

People with cirrhosis and ascites who have gastrointestinal bleeding receive preventive antibiotics.
