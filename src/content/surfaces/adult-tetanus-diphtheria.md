---
title: "Routine tetanus and diphtheria vaccination in adults"
license: ogl-canada
diagram:
  summary: "Check the primary course and routine adult booster history separately from wound management."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Tetanus"}, {"name": "Diphtheria"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["cig-4-22/a422adulttetanusdip1", "cig-4-4/adult-td"]
    n1: ["cig-4-22/a422adulttetanusdip2", "cig-4-4/adult-td"]
    n2: ["cig-4-22/a422adulttetanusdip2", "cig-4-4/adult-td", "cig-3-2/polio"]
    n3: ["cig-4-22/a422adulttetanusdip2", "cig-4-4/adult-td"]
    n4: ["cig-4-22/a422adulttetanusdip2", "cig-4-4/adult-td", "cig-3-2/polio"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Routine tetanus and diphtheria vaccination in adults" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"At least three valid doses for<br/>both diseases?"}
    n1["Review ten-year Td boosters and<br/>adult pertussis coverage"]
    n2{"Any valid prior doses?"}
    n3["Complete missing doses<br/>including Tdap-IPV as indicated"]
    n4["Start Tdap-IPV. Give a<br/>Td-containing dose 4–8 weeks<br/>later and another 6–12 months<br/>after dose two"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

For injuries use [tetanus wound management](../tetanus-wounds/). Pregnancy has a [separate pertussis recommendation](../pertussis-vaccine-pregnancy/).

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
