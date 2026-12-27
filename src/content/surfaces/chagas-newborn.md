---
title: 'Chagas disease: mother and baby'
license: cc-by-4.0
diagram:
  summary: 'Test in pregnancy, treat the baby early.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chagas disease' }]
  specialties: [Infectious diseases, Paediatrics, Obstetrics]
  systems: [Blood, Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Pregnant women, Children]
  boxes:
    start: [chagas-mtct-2019/two]
    pos: [chagas-mtct-2019/two]
    done: none
    birth: [chagas-mtct-2019/preg]
    par: none
    treat: [chagas-mtct-2019/benz, chagas-mtct-2019/nif]
    ten: [chagas-mtct-2019/ten]
    free: [chagas-mtct-2019/ten]
    mum: [chagas-mtct-2019/preg, chagas-mtct-2019/sib]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chagas disease: mother and baby' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:mum', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pregnant, and she or her mother from<br/>Latin America: two blood tests"] --> pos{"Both<br/>positive?"}
  pos -->|no| done["Disagree: third test.<br/>Negative: done"]
  pos -->|yes| birth["No medicine in pregnancy;<br/>test the baby at birth"]
  birth --> par{"Parasites in the<br/>baby's blood?"}
  par -->|yes| treat["Benznidazole or nifurtimox<br/>for 60 days"]
  par -->|no| ten{"Blood test at 10<br/>months positive?"}
  ten -->|yes| treat
  ten -->|no| free["Not<br/>infected"]
  birth --> mum["Mother: heart check, treatment after<br/>birth; test her other children"]
```

Point at a box to see the recommendation behind it.

Treated in the first year, almost all babies are cured. That and the heart check are general knowledge.
