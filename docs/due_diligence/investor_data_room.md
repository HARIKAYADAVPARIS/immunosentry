# Investor Data Room: Institutional Index & Virtual Data Room (VDR) Blueprint

**Document ID:** IS-IDR-2026-006  
**Version:** 1.0  
**Date:** July 10, 2026  
**Authors:** Harika Yadav (CEO), ImmunoSentry Executive Board  
**Target Audience:** Venture Capital (VC) Investors, Institutional Angel Networks, Biopharma Corporate Venture Funds (CVC), Investment Committee Leads

---

## Executive Summary

A highly organized, comprehensive **Virtual Data Room (VDR)** is a critical asset during Seed and Series A fundraises. It provides prospective institutional investors with immediate, structured access to all scientific, technical, clinical, regulatory, and corporate documentation.

This document serves as the master index and structural blueprint of the **ImmunoSentry Secure Investor Data Room**. Every folder is mapped to its corresponding compliance, verification, or operational file, establishing a standard of complete transparency and preparation for professional due diligence.

---

## Master VDR Index Structure

```
                  ┌─────────────────────────────────────────┐
                  │       IMMUNOSENTRY INVESTOR VDR         │
                  └────────────────────┬────────────────────┘
                                       │
     ┌───────────────┬─────────────────┼───────────────┬───────────────┐
     ▼               ▼                 ▼               ▼               ▼
[ 1. Corporate ] [ 2. Scientific ] [ 3. Product ] [ 4. Clinical ] [ 5. Regulatory ]
  Gov & Cap       IP & Research     Tech & Sec      Validation      MDR & AI Act
```

---

## 1. Folder 1: Corporate Governance & Capitalization

This folder contains the foundational legal and financial structures of ImmunoSentry.

* **1.1 Articles of Incorporation & Bylaws**
  * *File 1.1.1:* Certificate of Incorporation (Delaware C-Corp / European SAS equivalent).
  * *File 1.1.2:* Corporate Bylaws and Board of Directors resolutions.
* **1.2 Capitalization Table (Cap Table)**
  * *File 1.2.1:* Fully diluted capitalization ledger (Common stock, preferred shares, option pool, warrants).
  * *File 1.2.2:* Summary of outstanding convertible notes and SAFE agreements (Simple Agreement for Future Equity).
* **1.3 Material Contracts & Agreements**
  * *File 1.3.1:* Standard Mutual Non-Disclosure Agreement (mNDA) template.
  * *File 1.3.2:* Intercompany agreements, advisor contracts, and founder vesting schedules.

---

## 2. Folder 2: Scientific Foundation & Intellectual Property (IP)

Provides detailed verification of the biological mechanisms and patents driving the platform.

* **2.1 Patent Filings & IP Strategy**
  * *File 2.1.1:* Provisional Patent Application: *Algorithms for Calculating T-Cell Tolerant Fractions and Predictive Adverse Event Stratification.*
  * *File 2.1.2:* Freedom to Operate (FTO) preliminary assessment report by leading biotech IP counsel.
* **2.2 Peer-Reviewed Literature & Publications**
  * *File 2.2.1:* Replicating publication: *T-cell tolerant fraction as a predictor of immune-related adverse events* (Ostmeyer et al., Journal for ImmunoTherapy of Cancer).
  * *File 2.2.2:* ImmunoSentry Scientific White Paper (`scientific_white_paper.md`).
* **2.3 Academic & Institutional Collaborations**
  * *File 2.3.1:* Memorandum of Understanding (MoU) with cooperating research universities and biobanks.

---

## 3. Folder 3: Product & Technical Architecture

Details the technical infrastructure, model metrics, security, and data-protection protocols.

* **3.1 System Architecture Specifications**
  * *File 3.1.1:* ImmunoSentry Technical Architecture Document (`technical_architecture.md`).
  * *File 3.1.2:* API Documentation and software developer kits (SDKs) overview.
* **3.2 Machine Learning Model Performance Metrics**
  * *File 3.2.1:* Model Card: CatBoost irAE Classifier (Hyperparameter logs, precision-recall curves, ROC-AUC distributions).
  * *File 3.2.2:* Federated Learning Protocol (FedAvg specifications, homomorphic encryption algorithms, and differential privacy bounds).
* **3.3 Cybersecurity & Data Privacy Audits**
  * *File 3.3.1:* GDPR Data Protection Impact Assessment (DPIA) for zero-data-transfer nodes.
  * *File 3.3.2:* Penetration testing report and SOC2 Type II compliance readiness audit.

---

## 4. Folder 4: Clinical Validation & Evidence Traces

Houses the statistical validation and real-world evidence backing the platform's utility.

* **4.1 Clinical Validation Strategy**
  * *File 4.1.1:* ImmunoSentry Clinical Validation Plan (`clinical_validation_plan.md`).
  * *File 4.1.2:* NCI CTCAE v5.0 toxicities adjudication protocol and checklist.
* **4.2 Retrospective Validation Cohort Data**
  * *File 4.2.1:* Summary of performance on retrospective NSCLC (Pembrolizumab) cohort (N=150, blind performance report).
  * *File 4.2.2:* Summary of performance on retrospective Melanoma (Ipilimumab + Nivolumab) cohort (N=120, blind performance report).
* **4.3 SHAP-Based Feature Attribution & Case Studies**
  * *File 4.3.1:* Sample patient risk output report featuring SHAP attribution values and clinical trace links.

---

## 5. Folder 5: Regulatory Affairs & Compliance

Exhibits the certifications, regulatory strategies, and QMS infrastructure.

* **5.1 Regulatory Strategy & Roadmap**
  * *File 5.1.1:* ImmunoSentry Regulatory Roadmap (`regulatory_roadmap.md`).
  * *File 5.1.2:* Notified Body CE Mark submission preparation document (MDR Class IIa).
* **5.2 Quality Management System (QMS) Files**
  * *File 5.2.1:* ISO 13485 QMS Master Manual draft and implementation gap assessment.
  * *File 5.2.2:* IEC 62304 Software Lifecycle Process conformance audit.
* **5.3 Ethical & Regulatory Certifications**
  * *File 5.3.1:* Standard Institutional Review Board (IRB) ethical approval template.

---

## 6. Folder 6: Commercial GTM, Financials & Market Sizing

Outlines how the company intends to capture market share and generate recurring revenue.

* **6.1 Go-To-Market (GTM) & Commercial Strategy**
  * *File 6.1.1:* Data Partnership Deck (`data_partnership_deck.md`).
  * *File 6.1.2:* Target Account Mapping (Pharma oncology pipelines, top 50 sponsors).
* **6.2 Pilot Proposals & Contract Templates**
  * *File 6.2.1:* Template for Retrospective Pilot Study Proposal (`pilot_study_proposal.md`).
  * *File 6.2.2:* Software licensing price matrices for SaaS vs. local node deployments.
* **6.3 Financial Forecasts & Market Calculations**
  * *File 6.3.1:* 5-Year operating financial model (P&L, cash flow projection, headcount scaling, runway calculator).
  * *File 6.3.2:* Total Addressable Market (TAM), Serviceable Addressable Market (SAM), and Serviceable Obtainable Market (SOM) analysis.

---

## 7. Folder 7: Non-Dilutive Funding & Grant Operations

Tracks and details active government and multi-national grant proposals.

* **7.1 Active & Submitted Grant Applications**
  * *File 7.1.1:* ImmunoSentry Grant Application Blueprints (`grant_applications.md`).
  * *File 7.1.2:* Innosuisse Innovation Project narrative draft.
  * *File 7.1.3:* Horizon Europe / Eurostars consortia alignment profiles.
* **7.2 Compliance & Expenditure Audit Logs**
  * *File 7.2.1:* Grant funding allocation schema and auditing standards.
