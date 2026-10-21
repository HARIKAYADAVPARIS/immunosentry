# Clinical Validation Plan: Retrospective and Prospective Evaluation Framework

**Document ID:** IS-CVP-2026-003  
**Version:** 1.0  
**Date:** July 10, 2026  
**Authors:** Harika Yadav (Oncology Pharmacology), ImmunoSentry Clinical Operations Team  
**Target Audience:** Clinical Trial Sponsors, Principal Investigators, Institutional Review Boards (IRBs), Regulatory Affairs Executives (Servier, Roche, Novartis)

---

## Executive Summary

To transition from a promising machine learning concept to a clinically validated, regulatory-cleared diagnostic software, **ImmunoSentry** must undergo a rigorous, staged validation campaign. Clinical credibility is built progressively—from retrospective signal generation using historical datasets to prospective observational trials that prove clinical utility.

This **Clinical Validation Plan** outlines the statistical powering, inclusion/exclusion criteria, endpoint definitions, and prospective protocols required to validate the ImmunoSentry platform as a predictive safety biomarker in Non-Small Cell Lung Cancer (NSCLC), Melanoma, and Renal Cell Carcinoma (RCC) cohorts treated with Immune Checkpoint Inhibitors (ICIs).

---

## 1. Validation Staging & Framework

The validation program is divided into three progressive phases, aligning scientific evidence generation with commercial expansion milestones:

```
┌────────────────────────────────────────────────────────────────────────┐
│               PHASE 1: RETROSPECTIVE COHORT VALIDATION                 │
│               Objective: Establish algorithm baseline AUC              │
│               Datasets: Historical Clinical Trial Metadata             │
└──────────────────────────────────┬─────────────────────────────────────┘
                                   │
                                   ▼
┌────────────────────────────────────────────────────────────────────────┐
│                PHASE 2: MODEL REFINEMENT & CALIBRATION                 │
│               Objective: Multi-center cohort calibration               │
│               Datasets: Real-World Evidence (RWE) Registries            │
└──────────────────────────────────┬─────────────────────────────────────┘
                                   │
                                   ▼
┌────────────────────────────────────────────────────────────────────────┐
│                 PHASE 3: PROSPECTIVE OBSERVATIONAL TRIAL               │
│               Objective: Prove clinical utility & safety impact         │
│               Endpoints: Grade ≥2 irAEs, treatment-free survival       │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Phase 1: Retrospective Validation on Historical Pharma Data

The immediate milestone is validating the pre-trained **CatBoost irAE + survival models** on historical, anonymized patient cohorts.

### 2.1 Indication Selection & Target Cohorts
Validation will focus on three primary indications representing the largest clinical user bases of ICIs:
1. **Non-Small Cell Lung Cancer (NSCLC):** Patients treated with anti-PD1/PD-L1 monotherapy (e.g., Pembrolizumab, Nivolumab) or combination chemotherapy-checkpoint regimens.
2. **Melanoma:** Patients treated with combination anti-CTLA4 (Ipilimumab) + anti-PD1 (Nivolumab), where the historical irAE rate exceeds 55%.
3. **Renal Cell Carcinoma (RCC):** Patients receiving combination tyrosine kinase inhibitors (TKIs) + ICIs, or combination double-checkpoint therapies.

### 2.2 Patient Inclusion & Exclusion Criteria

#### Inclusion Criteria:
1. Histologically confirmed diagnosis of advanced/metastatic NSCLC, Melanoma, or RCC.
2. Initiated on FDA/EMA-approved ICI therapy (Anti-PD1, Anti-PD-L1, Anti-CTLA4, or Combination).
3. Availability of baseline pre-treatment biological samples:
   * Peripheral blood mononuclear cells (PBMCs) or whole blood for HLA-genotyping and TRB-sequencing.
   * Stool/Microbiome baseline sample (optional but highly preferred for gastrointestinal toxicity modeling).
4. Minimum of 6 months follow-up or documented occurrence of a clinically significant adverse event.

#### Exclusion Criteria:
1. Prior history of severe systemic autoimmune disease (e.g., active Crohn's disease, severe rheumatoid arthritis requiring high-dose systemic immunosuppressants).
2. Prior therapeutic checkpoint exposure (re-treatment trials).
3. Insufficient sequencing quality (DNA/RNA degradation or low read depths).

---

## 3. Target Endpoints & Clinical Classification

### 3.1 Primary Endpoint: Clinically Significant irAEs (Grade ≥2)
The primary endpoint is the occurrence of any confirmed immune-related adverse event classified as **Grade $\ge$ 2** within 180 days of initiating ICI therapy.
* **Toxicity Standards:** Graded according to the National Cancer Institute (NCI) **Common Terminology Criteria for Adverse Events (CTCAE) version 5.0**.
* **Clinical Adjudication:** To prevent misclassification, colitis, pneumonitis, and hepatitis events must be clinically adjudicated based on radiology, pathology, or treatment records (initiation of high-dose systemic corticosteroids $\ge$ 1 mg/kg/day methylprednisolone equivalent).

### 3.2 Secondary Endpoints
1. **Grade 3–5 Severe irAEs:** Life-threatening toxicities requiring hospitalization, intensive care, or leading to death.
2. **Time to First irAE (Days):** The interval between the first dose of immunotherapy and the onset of the index toxicity.
3. **Early Treatment Cessation Rate:** The rate of premature permanent drug discontinuation due to toxicity rather than disease progression.
4. **Progression-Free Survival (PFS):** Evaluated to ensure that predicting high-risk toxicity does not negatively compromise therapeutic efficacy.

---

## 4. Statistical Powering & Hypothesis Testing

To ensure statistical rigor, our sample size calculation is powered to detect differences in the Area Under the Receiver Operating Characteristic (AUC-ROC) curve.

### 4.1 Statistical Hypotheses
* **Null Hypothesis ($H_0$):** The ImmunoSentry predictive model has no discriminative ability for Grade $\ge$ 2 irAEs (AUC-ROC = 0.50).
* **Alternative Hypothesis ($H_1$):** The ImmunoSentry predictive model possesses a clinically meaningful discriminative accuracy (AUC-ROC $\ge$ 0.75).

### 4.2 Power Calculations
Assuming an alpha level ($\alpha$) of 0.05, a power ($1-\beta$) of 0.90, and an expected ratio of non-events to events of 2:1 (reflecting a 33% baseline toxicity rate in the clinical cohort):

* **Required Sample Size:** A total of **210 evaluable patients** (70 events, 140 non-events) are required to reject the null hypothesis.
* **Target Pilot Cohort:** For our retrospective pilot with pharmaceutical partners (e.g., Servier), we aim for a cohort size of **250–300 patients** to account for sample dropouts or sequencing failures.

---

## 5. Phase 3: Prospective Validation Protocol Outline

Following successful retrospective validation, ImmunoSentry will transition to a prospective, multi-center, observational clinical study to prove real-world utility.

```
[ Patients Screened & Samples Collected ]
                     │
                     ▼
[ Baseline Pre-Treatment Profiling (HLA, TRB, Microbiome) ]
                     │
                     ▼
[ ImmunoSentry Baseline Risk Assessment (High vs Low Risk) ]
                     │
                     ▼
[ Standard-of-Care Immunotherapy Administered ]
                     │
                     ▼
[ Active Monitoring for 180 Days (CTCAE v5.0 Adjudication) ]
                     │
                     ▼
[ Primary Analysis: Compare Event Rates in High vs Low Risk Cohorts ]
```

### 5.1 Protocol Design
* **Study Type:** Prospective, multi-center, non-interventional cohort study.
* **Endpoints Assessment:** Investigator-blinded endpoint adjudication.
* **Primary Utility Measure:** Demonstrating that patients identified as "Low Risk" have a statistically lower rate of treatment discontinuation ($p < 0.05$), validating ImmunoSentry's potential to enrich cohorts for long-term clinical trial completion.
