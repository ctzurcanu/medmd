---
title: 'Fluid in the abdomen from cirrhosis (ascites)'
license: cc-by-nc-4.0
diagram:
  summary: 'First tests, salt and water tablets, drainage with albumin, and refractory ascites.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Ascites' }, { name: 'Liver cirrhosis' }]
  specialties: [Hepatology, Gastroenterology]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    tap: [bsg-ascites-2020/1.1, bsg-ascites-2020/1.2]
    inf: [bsg-ascites-2020/2.3]
    sbp: none
    salt: [bsg-ascites-2020/3.1]
    which: [bsg-ascites-2020/4.1a, bsg-ascites-2020/4.1b]
    spiro: [bsg-ascites-2020/4.1a]
    both: [bsg-ascites-2020/4.1b]
    refr: [bsg-ascites-2020/7.1]
    drain: [bsg-ascites-2020/6.1]
    tips: [bsg-ascites-2020/7.1]
    pall: [bsg-ascites-2020/12.1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fluid in the abdomen from cirrhosis (ascites)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:tips', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["New ascites"] --> tap["Test the fluid: cells, protein,<br/>albumin gradient"]
  tap --> inf{"Neutrophils above<br/>250/mm³?"}
  inf -->|yes| sbp(["Infected ascites"])
  inf -->|no| salt["No added salt:<br/>5 to 6.5 g a day at most"]
  salt --> which{"Ascites is"}
  which -->|first and moderate| spiro["Spironolactone,<br/>100 to 400 mg"]
  which -->|severe and recurrent| both["Spironolactone and<br/>furosemide"]
  spiro --> refr{"Refractory?"}
  both --> refr
  refr -->|yes| drain["Drain; over 5 litres,<br/>8 g albumin per litre"]
  drain --> tips["Consider TIPSS"]
  tips --> pall["No transplant planned:<br/>offer palliative care"]
  click sbp "/diagrams/spontaneous-bacterial-peritonitis"
```

Point at a box to see the recommendation behind it.

**Take care with TIPSS** over 70 years of age, or with high bilirubin, low platelets, a MELD score of 18 or more, encephalopathy, infection or hepatorenal syndrome. Fluids are restricted only when sodium is below 125 mmol/l and there is too much volume.
