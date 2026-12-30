---
title: "Blood pressure treatment in lupus"
license: cc-by-4.0
diagram:
  summary: "Select treatment in nonpregnant adults and schedule review until blood pressure reaches target."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Systemic lupus erythematosus"}]
  specialties: ["Rheumatology"]
  systems: ["Immune system", "Cardiovascular system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-sle/lupus-hypertension-1"]
    n1: ["saudi-sle/lupus-hypertension-2"]
    n2: ["saudi-sle/lupus-hypertension-3"]
    n3: ["saudi-sle/lupus-hypertension-4"]
    n4: ["saudi-sle/lupus-hypertension-5"]
    n5: ["saudi-sle/lupus-hypertension-6"]
    n6: ["saudi-sle/lupus-hypertension-7"]
    n7: ["saudi-sle/lupus-hypertension-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Blood pressure treatment in lupus" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Nonpregnant adult with lupus<br/>and hypertension, with no<br/>pregnancy plans"]
    n1{"Is renin–angiotensin blockade<br/>appropriate?"}
    n2["Prefer an ACE inhibitor or an<br/>angiotensin receptor blocker if<br/>ACE inhibitors are poorly<br/>tolerated"]
    n3["Review at least every two<br/>months until at goal, sooner<br/>when indicated"]
    n4{"Above target on one drug?"}
    n5["Consider adding a calcium<br/>channel blocker or thiazide<br/>diuretic"]
    n6["Seek an individual alternative<br/>based on the contraindication"]
    n7["Continue blood pressure<br/>surveillance"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n6
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n7
    n5 --> n3
```

Adapted as a clinical flowchart from Al-Jedai et al., Current Rheumatology Reviews, [Saudi National Clinical Practice Guidelines for Management of Adult Systemic Lupus Erythematosus](https://doi.org/10.2174/0115733971275638240429063041), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
