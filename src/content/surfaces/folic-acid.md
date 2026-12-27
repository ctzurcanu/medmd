---
title: "Folic acid: preventing neural tube defects"
license: uspstf
diagram:
  summary: "Who takes folic acid, how much, and when."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Neural tube defects }]
  specialties: [Obstetrics, General practice]
  systems: [Reproductive system, Nervous system]
  stages: [Prevention]
  patients: [Women, Pregnant women]
  boxes:
    start: none
    special: [uspstf-folic-acid-2023/special]
    high: [uspstf-folic-acid-2023/special]
    take: [uspstf-folic-acid-2023/take]
    from: [uspstf-folic-acid-2023/when]
    until: [uspstf-folic-acid-2023/when]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Folic acid: preventing neural tube defects" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", latin: "uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Plans to or could become pregnant"]
  special{"Earlier pregnancy with a neural tube defect, family history, or medicine that blocks folate?"}
  high(["Individual advice: higher dose may be needed"])
  take["Folic acid 0.4 to 0.8 mg every day"]
  from["Start at least 1 month before conception"]
  until(["Continue for the first 2 to 3 months of pregnancy"])
  start --> special
  special -->|"yes"| high
  special -->|"no"| take
  take --> from
  from --> until
```
