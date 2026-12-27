---
title: 'Major bleeding after an injury'
license: cc-by-4.0
diagram:
  summary: 'Stopping the bleeding, tranexamic acid, careful fluids and support of coagulation.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Haemorrhage' }, { name: 'Wounds and injuries' }]
  specialties: [Emergency medicine, Surgery, Traumatology, Intensive care]
  systems: [Blood and immune, Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    stop: [trauma-bleeding-2023/press, trauma-bleeding-2023/tourn, trauma-bleeding-2023/binder]
    txa: [trauma-bleeding-2023/txa]
    fluid: [trauma-bleeding-2023/bp, trauma-bleeding-2023/fluid, trauma-bleeding-2023/warm]
    src: [trauma-bleeding-2023/now, trauma-bleeding-2023/look]
    find: [trauma-bleeding-2023/look]
    ctrl: [trauma-bleeding-2023/now]
    bad: [trauma-bleeding-2023/dcs, trauma-bleeding-2023/def]
    dcs: [trauma-bleeding-2023/dcs]
    def: [trauma-bleeding-2023/def]
    coag: [trauma-bleeding-2023/coag, trauma-bleeding-2023/fib, trauma-bleeding-2023/plt, trauma-bleeding-2023/ca]
    vte: [trauma-bleeding-2023/vte]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Major bleeding after an injury' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Severe injury,<br/>bleeding"] --> stop["Press on wounds; tourniquet,<br/>pelvic binder"]
  stop --> txa["Tranexamic acid<br/>within 3 hours"]
  txa --> fluid["Restricted fluids to systolic<br/>80 to 90 mmHg; keep warm"]
  fluid --> src{"Source of the<br/>bleeding known?"}
  src -->|no| find["Investigate<br/>at once"]
  src -->|yes| ctrl["Immediate control<br/>of the bleeding"]
  find --> ctrl
  ctrl --> bad{"Shock, ongoing bleeding<br/>or coagulopathy?"}
  bad -->|yes| dcs["Damage control<br/>surgery"]
  bad -->|no| def["Definitive<br/>surgery"]
  dcs --> coag["Fibrinogen, platelets and<br/>calcium, guided by tests"]
  def --> vte["Prevent thrombosis within<br/>24 hours of control"]
  coag --> vte
```

Point at a box to see the recommendation behind it.

**The low blood pressure target does not apply when there are signs of brain injury.** Tranexamic acid does not wait for the results of clotting tests.
