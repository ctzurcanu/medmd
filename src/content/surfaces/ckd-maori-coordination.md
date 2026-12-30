---
title: "Coordinating kidney care for Māori families"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Choose a lead service, connect referrals and address barriers to care across services."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}]
  specialties: ["Nephrology", "General practice"]
  systems: ["Urinary system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-nz-2023/ckd-maori-coordination-1"]
    n1: ["cari-nz-2023/ckd-maori-coordination-2"]
    n2: ["cari-nz-2023/ckd-maori-coordination-3"]
    n3: ["cari-nz-2023/ckd-maori-coordination-4"]
    n4: ["cari-nz-2023/ckd-maori-coordination-5"]
    n5: ["cari-nz-2023/ckd-maori-coordination-6"]
    n6: ["cari-nz-2023/ckd-maori-coordination-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Coordinating kidney care for Māori families" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Identify a primary care or<br/>Māori-led service to coordinate<br/>care for someone with kidney<br/>disease or at risk"]
    n1["Agree who will support the<br/>patient and family throughout<br/>care"]
    n2{"Are additional services<br/>involved?"}
    n3["Use a shared information and<br/>referral system to connect<br/>providers"]
    n4{"Do housing, financial or other<br/>social barriers affect care?"}
    n5["Coordinate support with<br/>relevant community<br/>organisations"]
    n6["Keep the agreed care<br/>coordinator involved at<br/>follow-up"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
    n5 --> n6
```

Adapted from Walker et al., CARI Guidelines, Sydney (2023), [Clinical practice guidelines for management of chronic kidney disease for Māori in Aotearoa New Zealand](https://www.cariguidelines.org/wp-content/uploads/2023/06/CARI-guideline-for-clinical-management-of-chronic-kidney-disease-for-Maori_V2.pdf), [CC BY-NC-SA 3.0 IGO](https://creativecommons.org/licenses/by-nc-sa/3.0/igo/). MedMD selected and reworded the recommendations for this flowchart.
