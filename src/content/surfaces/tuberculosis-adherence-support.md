---
title: "Support during TB treatment"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Choosing practical help and deciding when video contact can replace in-person support."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Tuberculosis" }]
  specialties: ["Infectious diseases", "Respiratory medicine"]
  systems: ["Respiratory system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults", "Adolescents", "Children"]
  boxes:
    teach: [who-tb-treatment-2026/support]
    needs: [who-tb-treatment-2026/barriers]
    practical: [who-tb-treatment-2026/barriers]
    reminders: [who-tb-treatment-2026/barriers]
    staff: [who-tb-treatment-2026/delivery]
    video: [who-tb-treatment-2026/delivery]
    remote: [who-tb-treatment-2026/delivery]
    local: [who-tb-treatment-2026/delivery]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Support during TB treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  teach["Explain TB and the treatment plan"]
  needs["Ask about barriers to taking medicines"]
  practical["Offer practical or emotional support as needed"]
  reminders["Discuss reminders or a medication monitor"]
  staff["Identify a trained community or health worker"]
  video{"Is video suitable and workable for both?"}
  remote["Video support is an option"]
  local["Prefer home or community visits"]
  teach --> needs
  needs --> practical
  needs --> reminders
  practical --> staff
  reminders --> staff
  staff --> video
  video -->|Yes| remote
  video -->|No| local
```

Select support with the person receiving treatment. Consider their preferences, the resources available and whether the proposed support can be sustained.
