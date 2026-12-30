---
title: "HIV protease inhibitors and contraception"
license: cdc-public-domain
diagram:
  summary: "Other listed ritonavir combinations use atazanavir, darunavir, fosamprenavir, saquinavir or tipranavir."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Contraception"}, {"name": "Drug interaction"}, {"name": "HIV infection"}]
  specialties: ["Obstetrics and gynecology", "Family medicine", "Infectious diseases", "Clinical pharmacology"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Prevention"]
  patients: ["Adolescents", "Adults"]
  boxes:
    assess: ["cdc-usmec-2024/protease-1", "cdc-usmec-2024/protease-2", "cdc-usmec-2024/protease-3", "cdc-usmec-2024/protease-4"]
    choice1: ["cdc-usmec-2024/protease-1"]
    choice2: ["cdc-usmec-2024/protease-2"]
    choice3: ["cdc-usmec-2024/protease-3"]
    choice4: ["cdc-usmec-2024/protease-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "HIV protease inhibitors and contraception" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    assess{"Which protease inhibitor and<br/>booster?"}
    assess -->|"Lopinavir with ritonavir or<br/>unboosted indinavir"| choice1["Both IUDs start 1/2, continue<br/>1<br/>All four non-IUD methods 1"]
    assess -->|"Other listed ritonavir<br/>combinations or unboosted<br/>nelfinavir"| choice2["Both IUDs start 1/2, continue<br/>1<br/>Implant, POP, CHC 2<br/>DMPA 1"]
    assess -->|"Unboosted atazanavir"| choice3["Both IUDs start 1/2, continue<br/>1<br/>Implant, DMPA, POP 1<br/>CHC 2"]
    assess -->|"Unboosted fosamprenavir"| choice4["Both IUDs start 1/2, continue<br/>1<br/>Implant, DMPA, POP 2<br/>CHC 3"]
```

For HIV, IUD initiation is category 1 when clinically well on antiretroviral therapy and 2 if unwell or not receiving therapy. Check the current interaction tables for the complete regimen, including boosting agents.

[CDC progestin-only guidance](https://www.cdc.gov/contraception/hcp/usmec/progestin-only-contraceptives.html) and [CDC combined hormonal guidance](https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html) give the method-specific exceptions.

Categories apply to the selected condition alone. Check all other conditions and the CDC method-specific clarifications before choosing a method.

**U.S. MEC categories**

1 means no restriction for this condition. With 2, benefits generally outweigh risks. With 3, risks usually outweigh benefits. With 4, use poses an unacceptable health risk. A slash means the classification depends on the circumstances described by CDC.

LNG-IUD means levonorgestrel intrauterine device. DMPA is the progestin injection, POP the progestin-only pill and CHC combined hormonal contraception. “Both IUDs” refers to copper and levonorgestrel devices.
