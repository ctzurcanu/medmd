---
title: 'A newly enlarged, tender lymph node'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How to assess a localised swollen node and decide between investigation, antibiotics and observation.'
  topic: 'Infections'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Lymphadenitis' }, { name: 'Lymphadenopathy' }]
  specialties: [General practice, Paediatrics, Infectious diseases]
  systems: [Lymphatic system]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Children, Adults]
  boxes:
    start: [who-aware-2022/9-exam]
    warn: [who-aware-2022/9-investigate, who-aware-2022/9-biopsy, who-aware-2022/9-watch]
    investigate: [who-aware-2022/9-investigate, who-aware-2022/9-biopsy]
    cause: [who-aware-2022/9-investigate]
    test: [who-aware-2022/9-investigate]
    bacterial: [who-aware-2022/9-exam, who-aware-2022/9-treat]
    treat: [who-aware-2022/9-treat]
    safe: [who-aware-2022/9-watch]
    watch: [who-aware-2022/9-watch]
    other: [who-aware-2022/9-investigate, who-aware-2022/9-watch]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A newly enlarged, tender lymph node' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Localised tender node in a stable patient<br/>Examine nearby skin, teeth and throat"] --> warn{"Weight loss, cancer<br/>concern or swelling<br/>over four weeks?"}
  warn -->|yes| investigate(["Investigate the cause<br/>Arrange biopsy if<br/>cancer is suspected"])
  warn -->|no| cause{"Suspect HIV<br/>or tuberculosis?"}
  cause -->|yes| test(["Arrange specific tests"])
  cause -->|no| bacterial{"Likely bacterial<br/>infection?"}
  bacterial -->|yes| treat(["Start empiric antibiotics<br/>for staphylococci and<br/>group A streptococci"])
  bacterial -->|no| safe{"Mild illness and<br/>reliable follow-up?"}
  safe -->|yes| watch(["Consider observation<br/>without antibiotics"])
  safe -->|no| other(["Assess further before<br/>choosing observation"])
```

A new one-sided swelling with fever, tenderness and inflammation suggests bacterial infection. Fluctuance or drainage adds support. Ultrasound can help find an abscess but cannot rule out cancer. Assess concurrent concerns together, including HIV or tuberculosis whenever suspected.
