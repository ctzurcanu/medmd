---
title: "Safety tests before targeted therapy for psoriatic arthritis"
license: cc-by-4.0
diagram:
  summary: "Select infection and laboratory checks before a biologic or JAK inhibitor."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Psoriatic arthritis"}]
  specialties: ["Rheumatology"]
  systems: ["Musculoskeletal system", "Skin"]
  stages: ["Screening", "Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-psa/psa-baseline-tests-1"]
    n1: ["saudi-psa/psa-baseline-tests-2"]
    n2: ["saudi-psa/psa-baseline-tests-3"]
    n3: ["saudi-psa/psa-baseline-tests-4"]
    n4: ["saudi-psa/psa-baseline-tests-5"]
    n5: ["saudi-psa/psa-baseline-tests-6"]
    n6: ["saudi-psa/psa-baseline-tests-7"]
    n7: ["saudi-psa/psa-baseline-tests-8"]
    n8: ["saudi-psa/psa-baseline-tests-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Safety tests before targeted therapy for psoriatic arthritis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Before a biologic or JAK<br/>inhibitor, check blood count<br/>with differential, creatinine,<br/>ALT and AST"]
    n1["Screen for hepatitis B and C.<br/>Add HIV testing in higher-risk<br/>patients"]
    n2["Obtain a chest X-ray and assess<br/>immune status for tuberculosis<br/>screening"]
    n3{"Is the patient<br/>immunocompromised?"}
    n4["Use both tuberculin skin<br/>testing and an interferon-gamma<br/>release assay"]
    n5["Use either skin testing or an<br/>interferon-gamma release assay"]
    n6{"Review all results before<br/>starting. Is a JAK inhibitor<br/>planned?"}
    n7["Include baseline lipids and<br/>repeat them with monitoring"]
    n8["Recheck blood count, creatinine<br/>and liver enzymes at three to<br/>six months or earlier as<br/>indicated"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n6
    n5 --> n6
    n6 -->|"Yes"| n7
    n6 -->|"No"| n8
    n7 --> n8
```

Adapted as a clinical flowchart from Al-Homood et al., Clinical Rheumatology 43 (2024), 879–894, [The Saudi consensus recommendations for the management of psoriatic arthritis (2023)](https://doi.org/10.1007/s10067-024-06867-x), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
