---
title: "When to repeat HER2 testing in breast cancer"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Check core biopsy quality before interpreting a HER2 score in non-metastatic disease."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Breast cancer"}]
  specialties: ["Oncology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Women"]
  boxes:
    n0: ["ietsi-2187/her2-stain-review-1"]
    n1: ["ietsi-2187/her2-stain-review-2"]
    n2: ["ietsi-2187/her2-stain-review-3"]
    n3: ["ietsi-2187/her2-stain-review-4"]
    n4: ["ietsi-2187/her2-stain-review-5"]
    n5: ["ietsi-2187/her2-stain-review-6"]
    n6: ["ietsi-2187/her2-stain-review-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to repeat HER2 testing in breast cancer" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Use tissue from the primary<br/>tumour for HER2 testing"]
    n1{"Is adequate core biopsy<br/>material available?"}
    n2{"Failed controls, extensive<br/>artefact or strong membrane<br/>staining of normal ducts?"}
    n3["Reject the stain and repeat<br/>immunohistochemistry"]
    n4{"Uninterpretable result,<br/>concerning heterogeneity or<br/>discordance with surgical<br/>morphology?"}
    n5["Obtain a suitable second<br/>specimen or assess the surgical<br/>specimen with pathology"]
    n6["Proceed to HER2 scoring and<br/>resolve equivocal staining with<br/>in situ hybridisation"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from [EsSalud, IETSI, Peru (2021)](https://repositorio.essalud.gob.pe/handle/20.500.12959/2187) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
