# Grant Application Blueprints: Innosuisse, Horizon Europe (EIC), and Eurostars

**Document ID:** IS-GAP-2026-008  
**Version:** 1.0  
**Date:** July 10, 2026  
**Authors:** Harika Yadav (CEO), ImmunoSentry Grant Operations Team  
**Target Audience:** Grant Writing Advisors, Innovation Officers, Clinical Advisors, Executive Board

---

## Executive Summary

Non-dilutive funding represents a major strategic lever to extend ImmunoSentry's operational runway, fund clinical validation cohorts, and establish academic partnerships without diluting early equity. This document provides structured outlines, target milestones, and technical narrative templates for the three most prestigious European and Swiss innovation grant programs.

---

## 1. High-Priority Grant Funding Matrix

| Program | Organizing Body | Funding Capacity | Focus Area | Success Criteria |
| :--- | :--- | :--- | :--- | :--- |
| **Innosuisse Innovation Project** | Innosuisse (Swiss Confederation) | up to CHF 1M+ (Co-funded with Swiss Academic Partner) | Applied science, commercial translation, Swiss job creation | Strong academic partner (e.g., ETH, Uni Basel, USZ) and corporate implementation sponsor. |
| **EIC Accelerator** | European Innovation Council (Horizon Europe) | €2.5M Grant + up to €15M Equity | Radical, deep-tech, market-creating innovations | High technological risk, scalable business model, ready for Series A/B preparation (TRL 5/6 to TRL 8/9). |
| **Eurostars** | EUREKA Network & European Commission | up to €500K–€1M per partner | Cross-border R&D led by innovative, high-growth SMEs | Consortia of at least two Eurostars countries (e.g., Swiss startup + French clinical center + German sequencing lab). |

---

## 2. Innosuisse Innovation Project Blueprint

### 2.1 Project Title
*Development of a Federated, Privacy-Preserving Machine Learning Platform (ImmunoSentry) for the Prediction of Immunotherapy Toxicities in Oncology.*

### 2.2 Project Partners
* **SME Partner (Implementation Partner):** ImmunoSentry Ltd. (Zurich/Basel, Switzerland)
* **Academic Partner (Research Partner):** University Hospital Zurich (USZ) - Department of Oncology / Swiss Federal Institute of Technology (ETH Zurich) - Department of Biosystems Science and Engineering.

### 2.3 Narrative Abstract: Science & Innovation
> "The objective of this project is to build and clinically validate 'ImmunoSentry'—a first-in-class clinical decision support tool that predicts life-threatening immune-related adverse events (irAEs) before checkpoint therapy begins. By utilizing baseline host genomics (HLA), polygenic risk scores (PRSD), and a novel, patent-pending T-cell receptor beta sequencing metric termed the **T-cell Tolerant Fraction**, ImmunoSentry computes patient-specific hazard profiles. To circumvent stringent healthcare data privacy barriers, the software will be deployed on a decentralized, Federated Machine Learning (FML) model. Research activities at the USZ will focus on characterising baseline biological samples from 250 advanced melanoma and NSCLC patients. ETH Zurich will optimize the local CatBoost and survival regression algorithms, ensuring differential privacy constraints."

---

## 3. Horizon Europe: EIC Accelerator Blueprint

### 3.1 Project Acronym & Title
***IMMUNOSENTRY:** Precision Immunology AI: Mitigating Immune-Related Toxicity in Cancer Treatment.*

### 3.2 EIC Core Selection Themes & Elevator Pitch
* **The Disruptive Innovation:** First multi-modal, zero-data-transfer predictive platform that prevents patient dropouts and toxicity-related deaths in immunotherapy trials.
* **The Clinical Impact:** Reducing severe (Grade 3–5) toxicities by up to 40%, protecting clinical trial integrity, and saving up to $30M per Phase III trial for drug developers.
* **Technology Readiness Level (TRL):** Moving from TRL 5 (technology validated in industrially relevant environment—our retrospective cohort validations with baseline AUC of 0.79) to TRL 8 (system complete and qualified through clinical utility testing and CE Mark).

### 3.3 EIC Technical Excellence Narrative (Excerpts)
> "While modern oncology has embraced personalized diagnostics, clinical safety monitoring remains strictly reactive. Immunotherapy patients are treated under a 'one-size-fits-all' safety paradigm, resulting in high rates of severe, irreversible toxicities. ImmunoSentry represents a paradigm shift. Our core algorithmic innovation relies on the **T-cell Tolerant Fraction**, which identifies the presence of dormant, autoreactive T-cell clones before check-point blockade activation. Backed by extensive peer-reviewed literature (AUC-ROC = 0.79 compared to 0.60 for traditional clonality), we consolidate these adaptive immune signals with host HLA alleles and germline polygenic risk scores. Our platform solves the ultimate barrier to healthcare AI integration: **data sovereignty**. Through our API-native federated inference nodes, sensitive patient sequencing data never leaves the hospital's firewall, providing unmatched GDPR/HIPAA compliance."

---

## 4. Eurostars (EUREKA) Consortia Alignment Blueprint

### 4.1 Consortia Structure
* **Lead Partner (SME - Switzerland):** ImmunoSentry Ltd. (Zurich/Basel). Deploys the core machine learning software, federated orchestration hub, and coordinates the regulatory CE marking campaign.
* **Partner 2 (Clinical Research Center - France):** Paris-Saclay Cancer Center / R&D Institute (e.g., collaborating with Servier & local clinical networks). Recruits prospective NSCLC and Melanoma cohorts, performs baseline sample collection, and adjudicates CTCAE v5.0 toxicities.
* **Partner 3 (Next-Generation Sequencing Provider - Germany):** High-throughput clinical genomic core laboratory. Executes standardized, high-resolution HLA typing and TCR-beta sequencing.

### 4.2 Eurostars Project Work Packages

```
┌────────────────────────────────────────────────────────────────────────┐
│                        PROJECT WORK PACKAGES                           │
└──────────────────────────────────┬─────────────────────────────────────┘
                                   │
   ┌───────────────────────────────┼───────────────────────────────┐
   ▼                               ▼                               ▼
[ WP1: Cohort Setup ]      [ WP2: Algorithmic ]           [ WP3: Clinical ]
 Clinically adjudicating    Integrating HLA,               Prospective validation,
 historical data, sample    Microbiome, PRSD &             unblinding performance,
 processing protocols       T-cell tolerant fraction       CE conformity assessment
```

* **Work Package 1: Clinical Cohort Assembly & Sample Processing (Led by French Partner)**
  * Standardize baseline sample collection protocols (blood, stool) across three clinical centers.
  * Extract genomic DNA and perform clinical sequencing (HLA, TCR-seq, and 16S metagenomics).
* **Work Package 2: Multi-Modal Model Calibration (Led by Swiss Partner)**
  * Integrate the localized CatBoost decision tree model with the high-resolution genetic, genomic, and microbial features.
  * Implement robust local SHAP attribution values and link clinical evidence traces.
* **Work Package 3: Prospective Trial & Regulatory File Preparation (Jointly Led)**
  * Launch the multi-center prospective trial (Target N=200) to validate predictive sensitivity.
  * Author and assemble the technical file for CE marking (Class IIa Medical Device Software under EU MDR and EU AI Act conformity).
