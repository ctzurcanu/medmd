---
title: "Reviewing immunosuppression in stable lupus"
license: cc-by-4.0
diagram:
  summary: "Use duration of complete response to guide a specialist discussion of gradual withdrawal."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Systemic lupus erythematosus"}]
  specialties: ["Rheumatology"]
  systems: ["Immune system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-sle/lupus-remission-review-1"]
    n1: ["saudi-sle/lupus-remission-review-2"]
    n2: ["saudi-sle/lupus-remission-review-3"]
    n3: ["saudi-sle/lupus-remission-review-4"]
    n4: ["saudi-sle/lupus-remission-review-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reviewing immunosuppression in stable lupus" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review each organ system and<br/>check drug toxicity"]
    n1{"Complete clinical response<br/>sustained for at least three to<br/>five years of therapy?"}
    n2["Discuss uncertainty about<br/>stopping treatment and possible<br/>gradual withdrawal of<br/>immunosuppressants"]
    n3["Continue long-term<br/>hydroxychloroquine if suitable<br/>and monitor for relapse"]
    n4["Aim for the lowest achievable<br/>activity across all organs and<br/>keep monitoring treatment<br/>safety"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 --> n3
```

Adapted as a clinical flowchart from Al-Jedai et al., Current Rheumatology Reviews, [Saudi National Clinical Practice Guidelines for Management of Adult Systemic Lupus Erythematosus](https://doi.org/10.2174/0115733971275638240429063041), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
