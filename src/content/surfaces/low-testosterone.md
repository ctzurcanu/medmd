---
title: 'Low testosterone in men'
license: cc-by-4.0
diagram:
  summary: 'Two morning tests, the cause, and who should be treated.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Male hypogonadism' }]
  specialties: [Endocrinology, Urology, General practice]
  systems: [Endocrine system, Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Men]
  boxes:
    start: [sbem-hypogonadism-2026/dx, sbem-hypogonadism-2026/noscr]
    val: [sbem-hypogonadism-2026/cut]
    no: [sbem-hypogonadism-2026/cut]
    free: [sbem-hypogonadism-2026/cut]
    lh: [sbem-hypogonadism-2026/lh, sbem-hypogonadism-2026/mri, sbem-hypogonadism-2026/meds]
    fun: [sbem-hypogonadism-2026/life]
    life: [sbem-hypogonadism-2026/life]
    child: [sbem-hypogonadism-2026/contra, sbem-hypogonadism-2026/fert]
    serm: [sbem-hypogonadism-2026/fert]
    trt: [sbem-hypogonadism-2026/trt, sbem-hypogonadism-2026/contra]
    mon: [sbem-hypogonadism-2026/mon]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Low testosterone in men' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Symptoms: total testosterone on<br/>two fasting mornings"] --> val{"ng/dl?"}
  val -->|above 350| no["Usually not<br/>hypogonadism"]
  val -->|264 to 350| free["Free testosterone"]
  val -->|below 264| lh["LH and FSH; medicines;<br/>pituitary MRI if suspected"]
  free -->|low| lh
  lh --> fun{"Overweight, no other<br/>cause found?"}
  fun -->|yes| life["Weight loss and<br/>exercise first"]
  fun -->|no| child{"Wants children<br/>soon?"}
  child -->|yes| serm["Not testosterone: SERM<br/>or hCG"]
  child -->|no| trt["Testosterone, if no prostate<br/>or breast cancer"]
  trt --> mon["Testosterone and haematocrit<br/>at 3, 6 and 12 months"]
```

Point at a box to see the recommendation behind it.

Treatment stops for a time if the haematocrit goes above 54%. Recent heart attack or stroke, severe heart failure and untreated sleep apnoea need care first.
