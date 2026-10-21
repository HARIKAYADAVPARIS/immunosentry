# Technical Architecture Document: Federated Machine Learning & Zero-Data-Transfer Architecture

**Document ID:** IS-TAD-2026-002  
**Version:** 1.0  
**Date:** July 10, 2026  
**Authors:** Krishna Teja (Federated Machine Learning), Harika Yadav (Oncology Pharmacology)  
**Target Audience:** Chief Information Officers (CIOs), Data Protection Officers (DPOs), Enterprise Security Architects, Technical Due Diligence Committees (Servier, Roche, Novartis)

---

## Executive Summary

Hospital networks and pharmaceutical companies operate under strict regulatory constraints (HIPAA, GDPR, French Health Data Hub regulations) regarding patient genomic, microbial, and clinical data. Traditional centralized cloud-based AI models are frequently blocked during compliance reviews because they require sensitive health data to be transferred out of the secure institutional boundary.

**ImmunoSentry** solves this operational bottleneck through a **Federated Machine Learning (FML) and Zero-Data-Transfer architecture**. Instead of consolidating patient data into a central repository, ImmunoSentry deploys lightweight, pre-trained containerized inference and learning nodes directly inside the partner's secure perimeter (e.g., Servier’s on-premises virtual private cloud or clinical trial environment). 

This document outlines the technical specifications, security protocols, containerized deployments, and model architectures that make ImmunoSentry a "due-diligence-ready," highly secure, enterprise-grade clinical software system.

---

## 1. Federated Learning & Inference Topology

The ImmunoSentry framework operates on a hub-and-spoke model, separating the **Central Coordination Plane** from the **Local Execution Nodes (Spokes)**. 

```
┌─────────────────────────────────────────────────────────────┐
│                 IMMUNOSENTRY SECURE HUB                     │
│                 (Model Orchestration &                      │
│                  Encrypted Aggregation)                     │
└───────────────┬─────────────────────────────┬───────────────┘
                │                             │
                ▼ (Encrypted Gradients)       ▼ (Encrypted Gradients)
 ┌─────────────────────────────┐       ┌─────────────────────────────┐
 │    INSTITUTIONAL NODE A     │       │    INSTITUTIONAL NODE B     │
 │   (e.g., Hospital Network)  │       │  (e.g., Servier Clinical R&D)│
 │                             │       │                             │
 │  * Local Patient Genotypes  │       │  * Local Patient Genotypes  │
 │  * Local Microbes & TCRs    │       │  * Local Microbes & TCRs    │
 │  * CatBoost Local Inference │       │  * CatBoost Local Inference │
 └─────────────────────────────┘       └─────────────────────────────┘
```

### 1.1 Zero-Data-Transfer Protocol
No raw clinical data, genomic sequences, or patient-identifiable markers are ever transmitted to the ImmunoSentry cloud.
* **Local Inference:** Clinical investigators upload local sequence files (FASTQ/FASTA for TRB, FASTQ for Microbiome, or pre-aligned HLA calls) directly to their local browser interface or local container API. The processing and alignment are conducted entirely client-side using WebAssembly or local Docker infrastructure.
* **Local Training/Calibration:** When refining models on retrospective trial cohorts, only model gradients, weights, or high-level non-identifiable evaluation matrices (SHAP summary vectors, confusion matrices) are computed. These parameters are encrypted and sent to the central hub for federated averaging (Federated Stochastic Gradient Descent - FedSGD).

### 1.2 Mathematical Formulation of Federated Aggregation
To combine model parameters across multiple institutional nodes without consolidating data, we employ a secure variant of **Federated Averaging (FedAvg)**:

$$w_{t+1} = \sum_{k=1}^{K} \frac{n_k}{n} w_{t+1}^k$$

Where:
* $K$ is the total number of active institutional nodes.
* $n_k$ is the number of local patient records at node $k$.
* $n = \sum n_k$ is the total global sample size.
* $w_t^k$ represents the model weights at node $k$ at iteration $t$.

To prevent gradient inversion attacks (reconstructing patient records from gradient updates), all parameter transmissions are protected by **Differential Privacy (DP)** and **Additive Homomorphic Encryption**.

---

## 2. Core Model Architecture: CatBoost Classifier & Survival Analysis

ImmunoSentry’s analytical engine uses a dual-layered modeling approach to predict both the *probability* of an irAE occurring and the *time-to-event* dynamics.

```
                         [ Input Patient Profile ]
                                     │
                  ┌──────────────────┴──────────────────┐
                  ▼                                     ▼
      ┌───────────────────────┐             ┌───────────────────────┐
      │  CatBoost Classifier  │             │   Survival Engine     │
      │  (XGBoost / CatBoost) │             │ (Cox Proportional HR) │
      ├───────────────────────┤             ├───────────────────────┤
      │ Output: Binary risk   │             │ Output: Time-to-event │
      │ probability (0 - 100%)│             │ survival curves (days)│
      └───────────────────────┘             └───────────────────────┘
```

### 2.1 The CatBoost Classifier (Binary Toxicity Risk)
For binary classification (Grade 0–1 vs Grade ≥2 irAEs within 12 months of initiating therapy), we use a optimized gradient-boosted decision tree algorithm (**CatBoost**). 
* **Why CatBoost?** Unlike standard XGBoost, CatBoost natively and securely handles categorical data (such as HLA allele combinations and cancer stages) without requiring intensive one-hot encoding which can introduce sparsity and leak patient profiles.
* **Hyperparameter Strategy:**
  * Depth: 6 (to prevent overfitting on moderate clinical cohorts)
  * L2 Leaf Regularization: 3.5
  * Learning Rate: 0.03
  * Loss Function: `Logloss`

### 2.2 Survival Analysis (Time-to-Event Modeling)
To guide clinical trials on active treatment intervals, we model the hazard rate of toxicity development using **Cox Proportional Hazards (Cox-PH)** and **Kaplan-Meier survival curves**.

The hazard function $h(t|X)$ for a patient with biomarker profile $X$ is modeled as:

$$h(t|X) = h_0(t) \exp\left( \sum_{j=1}^{p} \beta_j X_j \right)$$

Where:
* $h_0(t)$ is the baseline hazard representing the cohort’s average risk over time (days).
* $X_j$ are features such as T-cell tolerant fraction, PRSD score, and age.
* $\beta_j$ are the regression coefficients representing the Log-Hazard Ratio (HR).
* High-risk patients are flagged with an aggregate Hazard Ratio of $>3.5$ relative to the baseline cohort.

---

## 3. Data Ingestion, Privacy-Preserving Alignment, and Preprocessing

The local execution node handles highly heterogeneous biological files through a standardized ETL (Extract, Transform, Load) pipeline:

### 3.1 Host Genomics (HLA) Processing
* Deploys a local container running high-resolution, in-silico HLA typing (e.g., `HLA-HD` or `OptiType`) from standard whole-exome sequencing (WES) or RNA-Seq BAM files.
* Extracts 4-digit alleles for class I ($A$, $B$, $C$) and class II ($DRB1$, $DQB1$, $DQA1$) loci.

### 3.2 T-Cell Receptor (TCR) Beta Sequencing Analysis
* Ingests adaptive TCR immune-sequencing files (from ImmunoSEQ or direct FASTQ files).
* Executes local V(D)J alignment using `MiXCR` or `IMGT/HighV-QUEST` to identify CDR3 beta sequences.
* Calculates the **T-cell Tolerant Fraction**: computes the fraction of total clones that correlate with non-self reactive templates, filtered against known autoimmune and healthy target sequence databases.

### 3.3 Gut Microbiome Profiling
* Accepts metagenomic shotgun sequencing (FASTQ) or 16S rRNA gene profiling data.
* Quantifies relative taxonomic abundance using a localized, lightweight version of `Kraken2` or `MetaPhlAn`.
* Normalizes abundance using Centered Log-Ratio (CLR) transformation before injection into the CatBoost engine.

---

## 4. API Specification & Enterprise Security

### 4.1 On-Premise REST API Structure
The local node exposes a secure, token-authorized REST API on port `3000` (or custom internal port) using Docker/Kubernetes orchestration:

#### POST `/api/v1/analyze`
Submits a patient biological profile for local processing and risk prediction.

**Sample Request Body:**
```json
{
  "drug": "Nivolumab_Ipilimumab",
  "cancer_type": "Urothelial",
  "patient_demographics": {
    "age": 65,
    "gender": "male",
    "charlson_score": 0
  },
  "genetic_markers": {
    "hla_alleles": ["HLA-B*27", "HLA-DRB1*03", "HLA-DQB1*02", "HLA-A*02", "HLA-B*51"],
    "prsd_score": "high_quintile"
  },
  "microbiome": {
    "faecalibacterium_prausnitzii": 0.50,
    "bacteroides_thetaiotaomicron": 0.12
  },
  "t_cell_metrics": {
    "tolerant_fraction": 0.042,
    "shannon_diversity": 4.12
  }
}
```

**Sample Response Body:**
```json
{
  "patient_id_hashed": "8f3e221a9c8b",
  "risk_score": 0.78,
  "risk_classification": "High Risk (Top Quintile)",
  "time_to_event_days_median": 112,
  "hazard_ratio": 4.21,
  "shap_attributions": {
    "hla_alleles": 0.24,
    "prsd_score": 0.18,
    "t_cell_tolerant_fraction": -0.15,
    "faecalibacterium_prausnitzii": -0.08,
    "bacteroides_thetaiotaomicron": 0.09
  }
}
```

### 4.2 Security Certifications Compliance Strategy
ImmunoSentry is built to easily clear institutional Infosec reviews:
* **AES-256 Encryption:** Applied to all data at rest and TLS 1.3 for data in transit.
* **SOC2 Type II Audit Pathway:** Designed according to standard trust services criteria (Security, Confidentiality, Processing Integrity).
* **Anonymization Assurance:** No HIPAA-defined direct identifiers (names, MRNs, phone numbers) are processed or accepted by the API. Hashing (SHA-256) is applied locally before any model processing occurs.
