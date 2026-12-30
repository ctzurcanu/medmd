---
title: "Targeted scanning for vasa previa"
license: cc-by-4.0
diagram:
  summary: "Look for unprotected vessels near the cervix and reassess earlier findings."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Vasa previa"}]
  specialties: ["Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Screening", "Follow-up"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-third-2024/vasa-previa-scan-1"]
    n1: ["isuog-third-2024/vasa-previa-scan-2"]
    n2: ["isuog-third-2024/vasa-previa-scan-3"]
    n3: ["isuog-third-2024/vasa-previa-scan-4"]
    n4: ["isuog-third-2024/vasa-previa-scan-5"]
    n5: ["isuog-third-2024/vasa-previa-scan-6"]
    n6: ["isuog-third-2024/vasa-previa-scan-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Targeted scanning for vasa previa" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Vasa previa identified earlier<br/>in pregnancy?"}
    n1["Reassess in the third trimester<br/>because vessel position may<br/>change"]
    n2{"Risk factors such as<br/>velamentous insertion, low<br/>placenta, accessory lobes or<br/>assisted conception?"}
    n3["Arrange targeted transvaginal<br/>assessment where expertise and<br/>resources allow"]
    n4["Use colour Doppler to trace<br/>fetal vessels relative to the<br/>internal cervical opening"]
    n5["Document any unprotected<br/>vessels crossing over or close<br/>to the opening for specialist<br/>review"]
    n6["Continue the indicated<br/>obstetric assessment"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 --> n3
    n2 -->|"Yes"| n3
    n2 -->|"None identified"| n6
    n3 --> n4
    n4 --> n5
```

Adapted as a clinical flowchart from Khalil et al., Ultrasound in Obstetrics & Gynecology 63 (2024), 131–147, [ISUOG Practice Guidelines: performance of third-trimester obstetric ultrasound scan](https://doi.org/10.1002/uog.27538), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
