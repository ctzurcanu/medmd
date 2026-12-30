---
title: "Caffeine intake in pregnancy"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How to count caffeine from several sources and recognise high daily intake under WHO guidance."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Caffeine intake in pregnancy" }]
  specialties: ["Obstetrics", "Nutrition", "General practice"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Pregnant women"]
  boxes:
    daily: [who-maternal-2025/caffeine-sources]
    drinks: [who-maternal-2025/caffeine-sources]
    other: [who-maternal-2025/caffeine-sources]
    high: [who-maternal-2025/caffeine-sources, who-maternal-2025/caffeine-reduce]
    discuss: [who-maternal-2025/caffeine-reduce]
    reduce: [who-maternal-2025/caffeine-reduce]
    threshold: [who-maternal-2025/caffeine-reduce]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Caffeine intake in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
links:
  - { from: 'box:daily', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  daily["Review a typical<br/>day in pregnancy"]
  drinks["Count coffee, tea and caffeinated soft drinks"]
  other["Include chocolate, kola nuts and medicines with caffeine"]
  high{"Over 300 mg of<br/>caffeine daily?"}
  discuss["Discuss risks of<br/>pregnancy loss<br/>and low birth<br/>weight"]
  reduce["Advise reducing daily caffeine intake"]
  threshold["WHO high-intake<br/>advice does<br/>not apply"]
  daily --> drinks
  daily --> other
  drinks --> high
  other --> high
  high -->|Yes| discuss
  high -->|No| threshold
  discuss --> reduce
```

The WHO threshold identifies high intake for this recommendation. It does not establish a safe amount of caffeine or a target for pregnancy.
