# ImmunoSentry Open-Access Benchmark Data Provenance Dictionary

**DISCLOSURE & REGULATORY STATEMENT:**  
**All preset patient profiles in this distribution (including demonstration records `PT-SKCM-1001` through `PT-SKCM-1005`) are entirely synthetic vectors algorithmically constructed for software smoke-testing, functional unit tests, and reproducible pipeline validation. They do not represent real human participants, protected health information (PHI), or active clinical records. Under TRIPOD+AI guidelines and research governance standards, this software outputs an Uncalibrated Risk Index strictly for Research-Use-Only (RUO) and must never be utilized for diagnostic or therapeutic clinical management.**

---

### Feature Specification & Provenance Table

| Feature Name | Units / Scale | Original Published Source | Type | Missing-Value Handling |
| :--- | :--- | :--- | :--- | :--- |
| `patient_id` | Alphanumeric String (`PT-SKCM-XXXX`) | ImmunoSentry In Silico Testing Standard | Synthetic Identifier | Mandatory string. Script aborts (`stop()`) if null or empty. |
| `regimen` | Categorical: `nivo_ipi`, `anti_pd1`, `anti_ctla4` | CheckMate-067 (Larkin et al., *NEJM* 2015 / 2019) | Clinical Treatment Covariate | Mandatory. Non-matching strings trigger execution termination (`stop()`). |
| `hla_b27` | Binary Flag (`0` = Negative, `1` = Positive) | Good-Jacobson et al., *Immunity* 2021; Autoimmunity Consortium | Immunogenetic Allele Call | Mandatory integer. Aborts on non-binary values (`0`/`1`) or `NA`. |
| `hla_drb1_1101` | Binary Flag (`0` = Negative, `1` = Positive) | HLA Class II irAE Association Studies (Balko et al., *Nat Med* 2020) | Immunogenetic Allele Call | Mandatory integer. Aborts on non-binary values (`0`/`1`) or `NA`. |
| `lcp1_zscore` | Standard deviations from cohort mean (Z-score) | TCGA-SKCM & GeRI Melanoma Cohort Analysis | Standardized RNA Expression (Derived) | Mandatory float. Bounds enforced ($|z| \le 10$). Aborts on `NA`. |
| `adpgk_zscore` | Standard deviations from cohort mean (Z-score) | Neoantigen Presentation Profiling (Yadav et al., *Nature* 2014) | Standardized RNA Expression (Derived) | Mandatory float. Bounds enforced ($|z| \le 10$). Aborts on `NA`. |
| `il6_pg_ml` | Picograms per milliliter ($\text{pg/mL}$) | Valpione et al., *Ann Oncol* 2021; Tanaka et al. | Serum Cytokine Immunoassay | Mandatory float. Must be $\ge 0$ and $< 5000\text{ pg/mL}$. Aborts on `NA`. |
| `tnfa_pg_ml` | Picograms per milliliter ($\text{pg/mL}$) | Lim et al., *JITC* 2019; Postow et al. | Serum Cytokine Immunoassay | Mandatory float. Must be $\ge 0$ and $< 2000\text{ pg/mL}$. Aborts on `NA`. |
| `f_prausnitzii_pct` | Relative abundance percentage ($0.0\% - 100.0\%$) | Chaput et al., *Ann Oncol* 2017; Gopalakrishnan et al., *Science* 2018 | 16S rRNA / Metagenomic Shotgun Profiling | Mandatory float. Bound strictly within $[0.0, 100.0]$. Aborts on `NA`. |
| `fb_ratio` | Dimensionless ratio ($\text{Firmicutes} / \text{Bacteroidetes}$) | Frankel et al., *Science* 2017; Routy et al., *Science* 2018 | Taxon Ratio (Derived) | Mandatory float. Bound within physiological limits $[0, 50]$. Aborts on `NA`. |
| `age` | Years ($0 - 120$) | Retrospective Clinical Trial Demographics | Host Clinical Covariate | Mandatory numeric. Must satisfy $0 \le \text{age} \le 120$. Aborts on `NA`. |
| `prior_autoimmune` | Binary Flag (`0` = No history, `1` = Documented history) | Johnson et al., *JAMA Oncol* 2016; Menzies et al. | Clinical Baseline History | Mandatory binary integer (`0` or `1`). Aborts on `NA`. |

---

### Missing Value and Imputation Policy
In accordance with strict computational audit criteria:
1. **No Silent Zero-Filling:** The R engine will never silently substitute zeros, cohort medians, or dummy values for absent inputs.
2. **Explicit Halting:** Any record missing one or more of the 12 defined features will cause `predict_irae_risk()` to immediately halt via `stop()` with a descriptive error message stating the exact patient ID and missing field.
3. **Biological Outlier Rejection:** Values violating established physiological bounds (e.g., negative cytokine measurements, impossible age ranges, or percentages exceeding 100%) are rejected to prevent ungrounded risk predictions.
