---
title: "Bone health in adults with lupus"
license: cc-by-4.0
diagram:
  summary: "Identify who particularly needs bone density testing and address vitamin D deficiency."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Systemic lupus erythematosus"}]
  specialties: ["Rheumatology"]
  systems: ["Immune system", "Musculoskeletal system"]
  stages: ["Prevention", "Screening"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-sle/lupus-bone-protection-1"]
    n1: ["saudi-sle/lupus-bone-protection-2"]
    n2: ["saudi-sle/lupus-bone-protection-3"]
    n3: ["saudi-sle/lupus-bone-protection-4"]
    n4: ["saudi-sle/lupus-bone-protection-5"]
    n5: ["saudi-sle/lupus-bone-protection-6"]
    n6: ["saudi-sle/lupus-bone-protection-7"]
    n7: ["saudi-sle/lupus-bone-protection-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Bone health in adults with lupus" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review risk of bone loss in<br/>systemic lupus"]
    n1{"Older age, prolonged<br/>glucocorticoid use or other<br/>high risk?"}
    n2["Prioritise bone density<br/>screening and address steroid<br/>exposure"]
    n3["Discuss bone density screening<br/>in the local risk context"]
    n4["Encourage weight-bearing<br/>exercise and smoking cessation<br/>as appropriate"]
    n5{"Vitamin D deficient?"}
    n6["Consider calcium and vitamin D<br/>replacement"]
    n7["Continue risk-based bone health<br/>follow-up"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Adapted as a clinical flowchart from Al-Jedai et al., Current Rheumatology Reviews, [Saudi National Clinical Practice Guidelines for Management of Adult Systemic Lupus Erythematosus](https://doi.org/10.2174/0115733971275638240429063041), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
