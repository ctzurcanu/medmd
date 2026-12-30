---
title: "Preventive deworming in pregnancy"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How local infection and anaemia rates combine with gestational timing to determine eligibility."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Hookworm infection" }, { name: "Trichuriasis" }, { name: "Anaemia in pregnancy" }]
  specialties: ["Obstetrics", "Infectious diseases", "Public health"]
  systems: ["Digestive system", "Reproductive system"]
  stages: ["Prevention"]
  patients: ["Pregnant women"]
  boxes:
    area: [who-maternal-2025/worm-criteria]
    worms: [who-maternal-2025/worm-criteria]
    anaemia: [who-maternal-2025/worm-criteria]
    outside: [who-maternal-2025/worm-criteria]
    timing: [who-maternal-2025/worm-timing]
    later: [who-maternal-2025/worm-timing]
    offer: [who-maternal-2025/worm-timing, who-maternal-2025/worm-prevention]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preventive deworming in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
      - { id: bowel, label: "Jejunum and colon", select: ["TA98FEMALE:A05.6.03.001","TA98FEMALE:A05.7.03.001"], view: front }
links:
  - { from: 'box:worms', to: bowel, type: shown-on-body }
  - { from: 'box:timing', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  area["Check local rates<br/>among pregnant<br/>women at baseline"]
  worms{"Hookworm or<br/>whipworm in<br/>at least 20%?"}
  anaemia{"Anaemia in<br/>at least 40%?"}
  outside["Population criteria not met"]
  timing{"First trimester complete?"}
  later["Defer prevention until after the first trimester"]
  offer["Offer one dose<br/>of albendazole or<br/>mebendazole"]
  area --> worms
  worms -->|No| outside
  worms -->|Yes| anaemia
  anaemia -->|No| outside
  anaemia -->|Yes| timing
  timing -->|No| later
  timing -->|Yes| offer
```

Both percentages refer to pregnant women in the area. This chart addresses a prevention programme. A woman with a diagnosed infection needs individual assessment.
