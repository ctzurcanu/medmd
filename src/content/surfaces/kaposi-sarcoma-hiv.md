---
title: "Kaposi sarcoma with HIV: treatment"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Antiretrovirals for all, and chemotherapy when severe."
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: "Sarcoma, Kaposi" }, { name: HIV infections }]
  specialties: [Infectious diseases, Oncology, Dermatology]
  systems: [Skin, Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    art: [who-ahd-2025/ks-mild, who-ahd-2025/ks-severe]
    sev: [who-ahd-2025/ks-severe, who-ahd-2025/ks-mild]
    mild: [who-ahd-2025/ks-mild]
    chemo: [who-ahd-2025/ks-severe]
    drug: [who-ahd-2025/ks-drugs]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Kaposi sarcoma with HIV: treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Kaposi sarcoma in a person with HIV"]
  art["Antiretrovirals at once"]
  sev{"Severe or with symptoms?"}
  mild(["Antiretrovirals alone"])
  chemo["Add chemotherapy"]
  drug(["Paclitaxel or pegylated liposomal doxorubicin"])
  start --> art
  art --> sev
  sev -->|"no"| mild
  sev -->|"yes"| chemo
  chemo --> drug
```
