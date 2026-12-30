---
title: 'Infant feeding choices for mothers living with HIV'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How national feeding policy, treatment and viral suppression inform a supported choice.'
  topic: 'Infections'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'HIV infection' }, { name: 'Breastfeeding' }]
  specialties: [Infectious diseases, Paediatrics]
  systems: [Immune system]
  stages: [Prevention, Follow-up]
  patients: [Women, Infants]
  boxes:
    start: [who-hiv-clinical-2025/4-prevention]
    setting: [who-hiv-clinical-2025/4-duration, who-hiv-clinical-2025/4-choice]
    duration: [who-hiv-clinical-2025/4-duration]
    status: [who-hiv-clinical-2025/4-choice]
    choice: [who-hiv-clinical-2025/4-choice]
    team: [who-hiv-clinical-2025/4-choice, who-hiv-clinical-2025/4-prevention]
    follow: [who-hiv-clinical-2025/4-support, who-hiv-clinical-2025/4-prevention]
    more: [who-hiv-clinical-2025/4-support]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Infant feeding choices for mothers living with HIV' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Review maternal HIV treatment<br/>and viral suppression"] --> setting{"National feeding policy?"}
  setting -->|breastfeeding with treatment| duration["Support at least 12 months<br/>May continue to 24 months<br/>or longer with treatment"]
  setting -->|replacement feeding| status{"On treatment and<br/>virally suppressed?"}
  status -->|yes| choice["Offer breastfeeding as an option<br/>Support the informed choice"]
  status -->|no or uncertain| team["Review promptly with the HIV team<br/>Arrange safe feeding and treatment"]
  duration --> follow["Coordinate infant prophylaxis<br/>and follow-up for both"]
  choice --> follow
  team --> follow
  follow --> more(["Offer clinic and community support<br/>for breastfeeding and adherence"])
```

Continue maternal antiretroviral therapy. During breastfeeding, maintain HIV care and assess infant prevention needs. Sustained viral suppression greatly reduces transmission risk but does not eliminate it. Avoid coercion in feeding decisions.
