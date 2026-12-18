# Regulatory Roadmap: EU AI Act, Medical Device Regulation (MDR), and FDA Approvals

**Document ID:** IS-REG-2026-004  
**Version:** 1.0  
**Date:** December 18, 2026  
**Authors:** Harika Yadav (Oncology Pharmacology), ImmunoSentry Regulatory Affairs Advisory  
**Target Audience:** Regulatory Affairs Officers, Corporate Legal Counsel, Product Managers, Compliance Auditors, Target Biopharma Partners (Servier, Roche, Novartis, Sanofi)
**Current Regulatory Status:** Research Use Only (RUO) — Not CE-marked or FDA-cleared.

---

## Executive Summary

Software as a Medical Device (SaMD) driven by Artificial Intelligence (AI) faces a dual-layer regulatory framework in the European Union (MDR and the EU AI Act) and a highly rigorous, performance-driven review process in the United States (FDA). 

**ImmunoSentry** provides clinical decision support to oncologists, stratifying safety risk (irAEs) prior to immunotherapy administration. This categorizes the software as a medical tool with direct patient-safety impact, mandating structured regulatory compliance.

This document outlines the clinical-regulatory roadmap for ImmunoSentry, defining the certification steps, classification thresholds, Quality Management Systems (QMS), and timelines required to achieve CE Mark under MDR/EU AI Act and FDA clearance.

---

## 1. Regulatory Jurisdiction Mapping

```
                                [ REGULATORY COMPLIANCE ]
                                            │
                    ┌───────────────────────┴───────────────────────┐
                    ▼                                               ▼
         [ EUROPEAN UNION (CE) ]                            [ UNITED STATES ]
     ┌──────────────┴──────────────┐                         (FDA Pathways)
     ▼                             ▼                                │
[ EU MDR 2017/745 ]        [ EU AI Act 2024 ]                       ▼
Class IIa/IIb SaMD         High-Risk (Annex III)           De Novo / 510(k) CDS
(Rule 11 Compliance)       (Article 6 Conformity)          (Software Pre-Cert)
```

---

## 2. European Union Regulatory Strategy

To commercialize ImmunoSentry within the European Economic Area (EEA), the platform must conform to both the **EU Medical Device Regulation (MDR 2017/745)** and the new **EU AI Act (Regulation (EU) 2024/1689)**.

### 2.1 EU MDR 2017/745: Software as a Medical Device (SaMD)
Under EU MDR Annex VIII, Rule 11, software intended to provide information used to take decisions with diagnostic or therapeutic purposes is classified as:
* **Class IIa:** If these decisions do not cause death or irreversible deterioration of a person's state of health.
* **Class IIb:** If these decisions have a potential to cause death or an irreversible deterioration of health (e.g., if a false negative from our safety engine leads to severe, life-threatening myocarditis).

**ImmunoSentry Position:** We are pursuing a **Class IIa** registration pathway as our software acts as a decision support tool (providing a predictive probability risk score), rather than an autonomous decision-maker. The final clinical selection of therapy remains strictly under the jurisdiction of the attending oncologist.

### 2.2 EU AI Act (2024) Compliance
The EU AI Act classifies AI systems based on risk. Under **Article 6** and **Annex III** (High-Risk AI Systems):
* AI systems used as safety components of products, or which are themselves products that require third-party conformity assessment under sectoral legislation (including MDR 2017/745), are automatically classified as **High-Risk AI Systems**.

#### Mandatory High-Risk Compliance Requirements:
1. **Risk Management System (Article 9):** Establish a systematic, continuous risk management process throughout the lifecycle of the AI software (compliant with **ISO 14971**).
2. **Data Governance & Bias Mitigation (Article 10):** Validate model training, validation, and testing datasets for representation, data-integrity, and potential bias across demographics.
3. **Technical Documentation (Article 11 & Annex IV):** Produce exhaustive technical documentation detailing system design, model properties, hyperparameter tuning, and performance metrics before product launch.
4. **Logging & Traceability (Article 12):** Enable automatic recording of events (system logs, user actions, raw-data hashes) to trace the software's execution trail.
5. **Human Oversight (Article 14):** Design the user interface to allow clinicians to easily interpret, override, or disregard the software’s output.
6. **Robustness, Accuracy, and Cybersecurity (Article 15):** Protect the platform against adversarial attacks, feedback loops, and performance degradation.

---

## 3. United States FDA Regulatory Strategy

In the US, the Food and Drug Administration (FDA) regulates AI/ML-based algorithms under the Digital Health division.

### 3.1 FDA Product Classification
Under the 21 CFR regulations, ImmunoSentry falls under:
* **Product Code:** LLZ (Clinical Decision Support Software)
* **Classification Pathway:** **De Novo Classification** (for novel medical software where no direct predicate device exists in the market) or **510(k)** (if a suitable AI-driven safety stratifier predicate is established).

### 3.2 Action Plan for FDA Clearance:
1. **Presubmission (Pre-Sub) Meeting:** File a pre-submission package with the FDA to align on the retrospective validation data requirements, target clinical endpoints (CTCAE v5.0 Grade $\ge$ 2), and clinical study designs.
2. **Clinical Performance Testing:** Demonstrate that the algorithm meets pre-specified sensitivity, specificity, and Area Under the Curve (AUC) thresholds in an independent validation cohort.
3. **Predetermined Change Control Plan (PCCP):** Under FDA’s recent AI/ML draft guidance, submit a PCCP detailing how the CatBoost models will be retrained via federated learning over time without requiring a new regulatory submission for each model iteration.

---

## 4. Software Quality Management Systems (QMS) & Standards

Our software development, risk evaluation, and clinical validation operations conform to the following gold-standard medical device standards:

| Standard / Framework | Description | ImmunoSentry Implementation |
| :--- | :--- | :--- |
| **ISO 13485:2016** | Quality Management Systems for Medical Devices | Core corporate QMS, regulating document control, corrective/preventive actions (CAPA), and internal audits. |
| **IEC 62304:2006/AMD 1:2015** | Medical Device Software - Software Lifecycle Processes | Defines software development phases, release management, bug tracking, and risk classification (Class B Software). |
| **ISO 14971:2019** | Application of Risk Management to Medical Devices | Guides hazard identification, failure mode and effects analysis (FMEA), and mitigation of clinical software risks. |
| **IEC 82304-1:2016** | Health Software - Part 1: General Requirements for Product Safety | Governs overall software validation, validation testing in target environments, and post-market surveillance. |

---

## 5. Timeline to Certification & Market Entry

```
[ H1 2027: ISO 13485 QMS Gap Analysis & Design ] ──► [ H2 2027: Retrospective Biopharma Validation Pilot ]
                                                                          │
                                                                          ▼
[ H1 2028: FDA Pre-Sub & MDR Class IIa File ] ◄── [ Q1 2028: Prospective Observational Study Start ]
         │
         ▼
[ H2 2028+: CE Mark (MDR / EU AI Act) & FDA Clearance ]
```

* **H1 2027:** Establish ISO 13485 Quality Management System foundations, IEC 62304 software lifecycle documentation, and RUO research governance.
* **H2 2027:** Complete retrospective cohort validation pilots in collaboration with academic biobanks and pharmaceutical R&D sponsors.
* **Q1 2028:** Launch prospective multi-center observational clinical utility study across European oncology centers with diverse ancestry representation.
* **H1 2028:** File US FDA Pre-Submission (Pre-Sub) alignment package and compile CE Mark Technical File under EU MDR (Class IIa) and EU AI Act (Annex III).
* **H2 2028+:** Target Notified Body conformity assessment (CE Certificate) and FDA De Novo / 510(k) submission milestone.
