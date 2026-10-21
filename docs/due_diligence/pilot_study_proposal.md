# Retrospective Pilot Study Proposal: Validating the ImmunoSentry Safety Engine

**Document ID:** IS-PSP-2026-007  
**Version:** 1.0  
**Date:** July 10, 2026  
**Proposed Partner:** Servier Clinical R&D & Translational Medicine Teams  
**Sponsor Liaison:** Harika Yadav (CEO, ImmunoSentry)  
**Technical Lead:** Krishna Teja (Machine Learning Lead, ImmunoSentry)  
**Project Status:** Draft / Under Review

---

## 1. Project Background & Rationale

Immunotherapy—specifically immune checkpoint inhibition (ICI)—has transformed oncological care. However, the occurrence of systemic, severe, and unpredictable **immune-related adverse events (irAEs)** remains a primary source of clinical trial attrition and patient dropout in active drug pipelines. 

At the *Servier Summer Connect*, **ImmunoSentry** demonstrated its state-of-the-art predictive safety framework, which utilizes host genomics (HLA genotyping), polygenic risk scoring (PRSD), gut microbiome relative abundance, and our proprietary **T-cell Tolerant Fraction** to stratify patient-specific toxicity risks prior to the initiation of therapy. 

This proposal outlines a collaborative, low-risk, retrospective pilot study designed to validate the predictive power of the ImmunoSentry platform using Servier’s historical clinical trial data. By conducting this study, both parties can establish a validated safety-stratifier tool that could directly optimize future clinical trials.

---

## 2. Study Objectives

1. **Evaluate Algorithmic Accuracy:** Determine the sensitivity, specificity, and Area Under the Receiver Operating Characteristic (AUC-ROC) curve of the ImmunoSentry CatBoost model in predicting the onset of clinically significant (CTCAE v5.0 Grade $\ge$ 2) irAEs.
2. **Verify Time-to-Event Dynamics:** Validate ImmunoSentry's Cox Proportional Hazards and Kaplan-Meier modeling capabilities in predicting the specific timeframe of adverse event occurrence.
3. **Establish Local Explainability:** Provide granular, patient-specific biological insights using SHAP (SHapley Additive exPlanations) values, connecting predictions to published medical evidence traces.
4. **Demonstrate Operational Feasibility:** Confirm the frictionless integration and execution of ImmunoSentry’s containerized, on-premises execution node inside Servier’s secure computing environment.

---

## 3. Scope of Collaboration: Split Responsibilities

To ensure maximum data privacy, the pilot is designed on a **Zero-Data-Transfer** architecture. Servier does not send any raw genomic, sequencing, or patient clinical records to ImmunoSentry.

```
┌──────────────────────────────────────┐       ┌──────────────────────────────────────┐
│          WHAT SERVIER BRINGS         │       │      WHAT IMMUNOSENTRY BRINGS        │
├──────────────────────────────────────┤       ├──────────────────────────────────────┤
│ * Anonymized cohort data (N=200-300) │       │ * Pre-trained containerized Docker   │
│   (NSCLC, Melanoma, or RCC)          │       │   node (CatBoost + Survival Model)   │
│ * Baseline pre-treatment samples     │       │ * Local installation & technical     │
│   (HLA alleles, TRB sequences)       │──────►│   support for deployment             │
│ * Blinded clinical outcome logs      │       │ * Local execution, data-hashing, and │
│   (Occurrence of Grade ≥2 irAEs)     │       │   blinded prediction generation      │
└──────────────────────────────────────┘       └──────────────────────────────────────┘
                                   │               │
                                   ▼               ▼
                        ┌─────────────────────────────────────┐
                        │        JOINT AUDIT & ANALYSIS       │
                        ├─────────────────────────────────────┤
                        │ * Unblinding of clinical outcomes   │
                        │ * Statistical comparison (AUC-ROC)  │
                        │ * Co-authored validation paper      │
                        └─────────────────────────────────────┘
```

### 3.1 What Servier Provides:
* **Cohort Selection:** A cohort of 200–300 anonymized, completed patient records from historical immunotherapy trials (specifically Non-Small Cell Lung Cancer, Melanoma, or Renal Cell Carcinoma).
* **Baseline Predictors (Anonymized):** Pre-treatment clinical characteristics (Age, Gender, Tumor Grade, Charlson Comorbidity Index), baseline HLA genotyping calls, and TCR-beta raw sequence files.
* **Blinded Outcome Registry:** Clinically adjudicated toxicity records (CTCAE v5.0 grade of irAEs, time-to-event in days, corticosteroid administration logs) kept separate from the analysis team until the unblinding phase.

### 3.2 What ImmunoSentry Provides:
* **Localized Docker Node:** A secure, containerized software deployment package that installs inside Servier’s on-premise servers.
* **Algorithmic Inference:** Automated, local alignment of TCR-beta CDR3 sequences, calculation of the T-cell Tolerant Fraction, calculation of PRSD profiles, and generation of local risk predictions.
* **Blinded Prediction Log:** A secure, timestamped CSV containing patient-specific risk scores ($0.0$ to $1.0$) and calculated Hazard Ratios (HR).

---

## 4. Operational Timeline & Milestones

The entire retrospective validation pilot is structured to complete within **10 weeks**:

```
[ Week 1-2: Setup ] ──► [ Week 3-4: Deploy ] ──► [ Week 5-8: Run ] ──► [ Week 9-10: Audit ]
```

* **Weeks 1–2: Protocol Alignment & mNDA Sign-off**
  * Establish a mutual Non-Disclosure Agreement (mNDA) and execute the Pilot Protocol.
  * Define target cohort and verify sequence-data quality (read depths, sample counts).
* **Weeks 3–4: Container Deployment & Local Verification**
  * Deploy the ImmunoSentry Docker container inside Servier’s secure computing sandbox.
  * Execute a mock data-trace run on 10 practice profiles to ensure local alignment, processing, and output pipelines are functioning correctly.
* **Weeks 5–8: Blinded Model Execution & Prediction Generation**
  * Ingest the full 200–300 patient baseline sequences into the local node.
  * Execute local inference: calculate T-cell Tolerant Fractions, PRSD quintile values, and output encrypted, blinded prediction matrices.
* **Weeks 9–10: Joint Unblinding, Analysis, & Report**
  * Jointly unblind the actual clinical outcomes.
  * Compare the predicted safety scores against actual CTCAE v5.0 toxicities.
  * Deliver a comprehensive validation report detailing AUC-ROC, ROC Curves, Hazard Ratios, and local SHAP explanations.
  * Initiate the drafting of a co-authored scientific publication.

---

## 5. Strategic Benefits & Scientific Rigor

1. **Zero Data Security Risk (On-Premises execution):** Deployed using a zero-data-transfer architecture. Raw genomic, microbiome, and clinical trial datasets never cross Servier's network boundaries, preserving total clinical compliance and eliminating GDPR/HIPAA friction.
2. **Gold-Standard Biostatistical Integrity:** The validation analysis follows strict pre-specified statistical protocols. All prediction metrics (including PR-AUC, ROC-AUC, F1-score, and Brier calibration curves) are audited and validated with robust bootstrap resampling and out-of-bag validation to guarantee clinical and statistical reproducibility.
3. **No Upfront Capital Commitment:** This validation pilot is conducted with **zero upfront software licensing costs** to Servier, allowing R&D teams to verify model efficacy before committing budget.
4. **Scientific Leadership & Peer Co-Authorship:** Deliver co-authored scientific findings in high-impact oncology journals (e.g., JCO, JITC, or Nature Medicine), positioning Servier at the absolute forefront of AI-driven precision medicine.
5. **Clinical Pipeline Risk Reduction:** Directly assess how integrating the ImmunoSentry Safety Engine as a biomarker in your active and upcoming pipeline can screen out patients at high risk for Grade 3–4 toxicities, keeping patients on-therapy longer and preserving efficacy signals.

---

## 6. Commercial Framework & Future Co-Development

To ensure alignment on long-term value creation, the transition from this zero-licensing retrospective pilot to a commercial partnership follows a transparent, success-based roadmap:

```
[ Retrospective Pilot (Zero Cost) ] 
               │
               ▼ (Successful AUC Validation)
[ Paid Prospective Trial Integration ] ──► (Companion Diagnostic co-development)
               │                                      │
               ▼                                      ▼
   [ Per-Patient Testing Fee ]            [ Milestone & Royalty Stream ]
```

* **Phase 1: Retrospective Pilot (Current Proposal):** Completed at no software-licensing cost to Servier. Validates the performance of the model on historical cohort data.
* **Phase 2: Paid Prospective Integration (Clinical Trial Biomarker):** Upon successful validation, both parties will establish a clinical integration agreement. Servier will utilize ImmunoSentry under a fee-per-patient-profile model to stratify risk in active Phase I/II trials.
* **Phase 3: Joint Companion Diagnostic (CDx) Development:** For successful therapeutic candidates, ImmunoSentry and Servier will co-develop and co-submit a Software-as-a-Companion-Diagnostic. Under this framework, ImmunoSentry shares in the commercial success of the therapeutic asset through regulatory milestone payments and downstream royalties on commercial companion diagnostic sales.
