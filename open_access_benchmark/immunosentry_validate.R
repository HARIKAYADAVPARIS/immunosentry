# ==============================================================================
# ImmunoSentry: Open-Access Multi-Omic irAE Statistical Validation Framework
# File: open_access_benchmark/immunosentry_validate.R
# License: Apache License 2.0 (Copyright 2026 ImmunoSentry Contributors)
# TRIPOD+AI Compliance Notice:
#   This R script calculates an UNCALIBRATED RISK INDEX (0.00 - 1.00) based on
#   additive SHAP contribution offsets from published retrospective benchmarks.
#   It does NOT output a clinically calibrated probability of adverse events.
#   RESEARCH-USE-ONLY (RUO). NOT FOR DIAGNOSTIC OR THERAPEUTIC DECISION-MAKING.
#
# ADDITIVE SHAP MATRIX SPECIFICATION & SCALE:
#   Target Metric:      Uncalibrated Risk Index (URI) on continuous [0.01, 0.99] scale
#   Regimen Baselines:  CheckMate-067 Dual IO (Nivo+Ipi) = 0.540
#                       Anti-CTLA-4 Monotherapy (Ipilimumab) = 0.320
#                       Anti-PD-1 Monotherapy (Nivolumab/Pembro) = 0.220
#   Additive Offsets:
#     - HLA-B*27 positive (+0.085)
#     - HLA-DRB1*11:01 positive (+0.040)
#     - LCP1 Z-score > 1.0 (min(0.090, (z - 1.0) * 0.045)), z < -0.5 (-0.030)
#     - ADPGK Z-score > 1.0 (+0.025)
#     - IL-6 > 10.0 pg/mL (min(0.095, (IL6 - 10.0) * 0.015))
#     - TNF-alpha > 10.0 pg/mL (min(0.060, (TNF - 10.0) * 0.010))
#     - F. prausnitzii < 4.0% (+0.085), > 10.0% (-0.065 protective)
#     - Firmicutes/Bacteroidetes ratio > 2.5 (+0.030)
#     - Age >= 65 (+0.025)
#     - Prior Autoimmune History (+0.080)
# ==============================================================================

predict_irae_risk <- function(patient_data) {
  # ---------------------------------------------------------------------------
  # 1. STRICT INPUT VALIDATION & BIOLOGICAL BOUNDS CHECKING
  # ---------------------------------------------------------------------------
  if (!is.data.frame(patient_data)) {
    stop("Input validation failure: 'patient_data' must be a data.frame or tibble.")
  }
  
  if (nrow(patient_data) == 0) {
    stop("Input validation failure: 'patient_data' contains 0 rows.")
  }

  mandatory_fields <- c(
    "patient_id", "regimen", "hla_b27", "hla_drb1_1101", 
    "lcp1_zscore", "adpgk_zscore", "il6_pg_ml", "tnfa_pg_ml", 
    "f_prausnitzii_pct", "fb_ratio", "age", "prior_autoimmune"
  )

  missing_cols <- setdiff(mandatory_fields, colnames(patient_data))
  if (length(missing_cols) > 0) {
    stop(sprintf(
      "Input validation failure: Missing mandatory column(s): [%s]. Never supply partial vectors without imputation.",
      paste(missing_cols, collapse = ", ")
    ))
  }

  results_list <- vector("list", nrow(patient_data))

  for (i in seq_len(nrow(patient_data))) {
    row <- patient_data[i, , drop = FALSE]
    pid <- as.character(row$patient_id)

    # Check for NA / NaN / Inf across mandatory features
    for (col_name in mandatory_fields) {
      val <- row[[col_name]]
      if (is.na(val) || is.nan(val) || is.infinite(val)) {
        stop(sprintf(
          "Data integrity error at patient '%s': Field '%s' is NA, NaN, or Infinite. Missing data must be handled explicitly prior to execution.",
          pid, col_name
        ))
      }
    }

    # Regimen validation
    regimen_clean <- tolower(trimws(as.character(row$regimen)))
    valid_regimens <- c("nivo_ipi", "anti_pd1", "anti_ctla4", "dual_io", "pembrolizumab", "nivolumab", "ipilimumab")
    if (!regimen_clean %in% valid_regimens) {
      stop(sprintf(
        "Invalid regimen '%s' for patient '%s'. Permitted values: 'nivo_ipi', 'anti_pd1', 'anti_ctla4'.",
        regimen_clean, pid
      ))
    }

    # Binary flag checks
    hla_b27 <- as.numeric(row$hla_b27)
    if (!hla_b27 %in% c(0, 1)) {
      stop(sprintf("Biological bounds error for '%s': 'hla_b27' must be binary (0 or 1), got: %s", pid, hla_b27))
    }

    hla_drb1 <- as.numeric(row$hla_drb1_1101)
    if (!hla_drb1 %in% c(0, 1)) {
      stop(sprintf("Biological bounds error for '%s': 'hla_drb1_1101' must be binary (0 or 1), got: %s", pid, hla_drb1))
    }

    prior_ai <- as.numeric(row$prior_autoimmune)
    if (!prior_ai %in% c(0, 1)) {
      stop(sprintf("Biological bounds error for '%s': 'prior_autoimmune' must be binary (0 or 1), got: %s", pid, prior_ai))
    }

    # Numerical biological bounds checks
    age <- as.numeric(row$age)
    if (age < 0 || age > 120) {
      stop(sprintf("Biological bounds error for '%s': 'age' must be between 0 and 120, got: %s", pid, age))
    }

    f_prausnitzii <- as.numeric(row$f_prausnitzii_pct)
    if (f_prausnitzii < 0 || f_prausnitzii > 100) {
      stop(sprintf("Biological bounds error for '%s': 'f_prausnitzii_pct' must be between 0.0%% and 100.0%%, got: %s", pid, f_prausnitzii))
    }

    fb_ratio <- as.numeric(row$fb_ratio)
    if (fb_ratio < 0 || fb_ratio > 50) {
      stop(sprintf("Biological bounds error for '%s': 'fb_ratio' is outside credible physiological limits [0, 50], got: %s", pid, fb_ratio))
    }

    il6 <- as.numeric(row$il6_pg_ml)
    if (il6 < 0 || il6 > 5000) {
      stop(sprintf("Biological bounds error for '%s': 'il6_pg_ml' must be non-negative and < 5000 pg/mL, got: %s", pid, il6))
    }

    tnfa <- as.numeric(row$tnfa_pg_ml)
    if (tnfa < 0 || tnfa > 2000) {
      stop(sprintf("Biological bounds error for '%s': 'tnfa_pg_ml' must be non-negative and < 2000 pg/mL, got: %s", pid, tnfa))
    }

    lcp1_z <- as.numeric(row$lcp1_zscore)
    if (abs(lcp1_z) > 10) {
      stop(sprintf("Transcriptomic boundary warning/error for '%s': 'lcp1_zscore' |z| > 10 exceeds credible Z-score bounds, got: %s", pid, lcp1_z))
    }

    adpgk_z <- as.numeric(row$adpgk_zscore)
    if (abs(adpgk_z) > 10) {
      stop(sprintf("Transcriptomic boundary warning/error for '%s': 'adpgk_zscore' |z| > 10 exceeds credible Z-score bounds, got: %s", pid, adpgk_z))
    }

    # -------------------------------------------------------------------------
    # 2. DETERMINISTIC ADDITIVE SHAP DECOMPOSITION
    # -------------------------------------------------------------------------
    # Regimen Baseline (CheckMate-067 benchmark anchor)
    if (regimen_clean %in% c("nivo_ipi", "dual_io")) {
      base_offset <- 0.540
    } else if (regimen_clean %in% c("anti_ctla4", "ipilimumab")) {
      base_offset <- 0.320
    } else {
      base_offset <- 0.220
    }

    # HLA Genotype SHAP offsets
    shap_hla_b27  <- if (hla_b27 == 1) 0.085 else 0.000
    shap_hla_drb1 <- if (hla_drb1 == 1) 0.040 else 0.000
    shap_hla_total <- shap_hla_b27 + shap_hla_drb1

    # Transcriptomics SHAP offsets
    shap_lcp1 <- if (lcp1_z > 1.0) min(0.090, (lcp1_z - 1.0) * 0.045) else if (lcp1_z < -0.5) -0.030 else 0.000
    shap_adpgk <- if (adpgk_z > 1.0) 0.025 else 0.000
    shap_rna_total <- shap_lcp1 + shap_adpgk

    # Baseline Cytokines SHAP offsets
    shap_il6  <- if (il6 > 10.0) min(0.095, (il6 - 10.0) * 0.015) else 0.000
    shap_tnfa <- if (tnfa > 10.0) min(0.060, (tnfa - 10.0) * 0.010) else 0.000
    shap_cytokine_total <- shap_il6 + shap_tnfa

    # Gut Microbiome SHAP offsets
    shap_micro <- 0.000
    if (f_prausnitzii < 4.0) {
      shap_micro <- shap_micro + 0.085
    } else if (f_prausnitzii > 10.0) {
      shap_micro <- shap_micro - 0.065 # Protective abundance
    }
    if (fb_ratio > 2.5) {
      shap_micro <- shap_micro + 0.030
    }
    shap_microbiome_total <- shap_micro

    # Clinical Covariates SHAP offsets
    shap_age <- if (age >= 65) 0.025 else 0.000
    shap_ai  <- if (prior_ai == 1) 0.080 else 0.000
    shap_clinical_total <- shap_age + shap_ai

    # Uncalibrated Risk Index calculation
    raw_index <- base_offset + shap_hla_total + shap_rna_total + 
                 shap_cytokine_total + shap_microbiome_total + shap_clinical_total

    # Clamped bounds [0.010, 0.990]
    uncalibrated_risk_index <- round(max(0.010, min(0.990, raw_index)), 3)

    # Risk Tier assignment
    if (uncalibrated_risk_index >= 0.750) {
      risk_tier <- "Extreme Risk"
    } else if (uncalibrated_risk_index >= 0.500) {
      risk_tier <- "High Risk"
    } else if (uncalibrated_risk_index >= 0.300) {
      risk_tier <- "Moderate Risk"
    } else {
      risk_tier <- "Low Risk"
    }

    # Organ Vulnerability Estimates (relative affinity indices)
    colitis_mult <- if (f_prausnitzii < 4.0) 1.25 else 0.85
    colitis_pct <- min(95, round(uncalibrated_risk_index * 100 * colitis_mult))
    dermatitis_pct <- min(90, round(uncalibrated_risk_index * 100 * 0.70))
    hypophysitis_mult <- if (regimen_clean %in% c("anti_ctla4", "ipilimumab", "nivo_ipi", "dual_io")) 0.65 else 0.20
    hypophysitis_pct <- min(85, round(uncalibrated_risk_index * 100 * hypophysitis_mult))
    hepatitis_mult <- if (il6 > 10.0) 0.55 else 0.35
    hepatitis_pct <- min(80, round(uncalibrated_risk_index * 100 * hepatitis_mult))
    pneumonitis_mult <- if (lcp1_z > 1.5) 0.50 else 0.25
    pneumonitis_pct <- min(75, round(uncalibrated_risk_index * 100 * pneumonitis_mult))

    results_list[[i]] <- list(
      patient_id = pid,
      uncalibrated_risk_index = uncalibrated_risk_index,
      risk_tier = risk_tier,
      shap_decomposition = list(
        regimen_baseline = round(base_offset, 3),
        hla_genotypes = round(shap_hla_total, 3),
        transcriptomics = round(shap_rna_total, 3),
        cytokines = round(shap_cytokine_total, 3),
        microbiome = round(shap_microbiome_total, 3),
        clinical_covariates = round(shap_clinical_total, 3)
      ),
      organ_vulnerability_index = list(
        colitis_pct = colitis_pct,
        dermatitis_pct = dermatitis_pct,
        hypophysitis_pct = hypophysitis_pct,
        hepatitis_pct = hepatitis_pct,
        pneumonitis_pct = pneumonitis_pct
      ),
      model_metadata = list(
        framework = "ImmunoSentry Open-Access Validation Engine",
        version = "2.1.0-RUO",
        metric = "Uncalibrated Risk Index (URI)",
        deterministic = TRUE,
        license = "Apache 2.0"
      )
    )
  }

  return(results_list)
}
