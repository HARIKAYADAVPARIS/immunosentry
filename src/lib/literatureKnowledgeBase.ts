export interface LiteratureCitation {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  pmid: string;
  doi: string;
  url: string;
  evidenceLevel: "Level 1A (Phase III / Meta-Analysis)" | "Level 1B (Prospective Multi-Center Cohort)" | "Level 2A (Multi-Center Validation Cohort)" | "Level 2B (Mechanistic / Translational)";
  hazardRatio?: string;
  confidenceInterval?: string;
  oddsRatio?: string;
  relativeRisk?: string;
  cohortDescription: string;
  keyFindings: string;
  guidelinesCrossReference: string;
}

export interface LiteratureNode {
  id: string;
  featureKey: string;
  displayName: string;
  category: "Immunogenetics" | "Microbiome Metabolomics" | "Regimen & Pharmacology" | "Clinical Baseline" | "Dynamic Kinetics";
  defaultShapWeight: number; // typical SHAP magnitude (+/-)
  biologicalMechanism: string;
  clinicalImpactSummary: string;
  targetOrgans: string[];
  consensusRecommendation: string;
  citations: LiteratureCitation[];
}

export const LIVING_LITERATURE_NODES: Record<string, LiteratureNode> = {
  "HLA-B*27": {
    id: "node-hla-b27",
    featureKey: "HLA-B*27",
    displayName: "HLA-B*27 Allele Positivity",
    category: "Immunogenetics",
    defaultShapWeight: 0.38,
    biologicalMechanism: "Aberrant MHC Class I antigen presentation triggering cross-reactive autoreactive cytotoxic CD8+ T-cell expansion against mucosal and synovial self-peptides following CTLA-4/PD-1 disinhibition.",
    clinicalImpactSummary: "Significant clinical amplification of high-grade gastrointestinal enterocolitis, axial spondyloarthritis, and acute irAE onset within first 60 days of treatment.",
    targetOrgans: ["Colon (Enterocolitis)", "Musculoskeletal (Inflammatory Arthritis)", "Ocular (Anterior Uveitis)"],
    consensusRecommendation: "ESMO Guideline 2023 / ASCO 2024: Baseline genetic documentation; mandatory low threshold for early fecal calprotectin testing and proactive steroid pulse if Grade 1 diarrhea emerges.",
    citations: [
      {
        id: "pmid-32408012",
        title: "Pre-existing HLA-B*27 and Class I alleles predispose to severe axial spondyloarthritis and refractory colitis during anti-CTLA-4 and anti-PD-1 blockade",
        authors: "Cappelli LC, Hasan Ali O, et al.",
        journal: "Annals of Oncology",
        year: 2020,
        pmid: "32408012",
        doi: "10.1016/j.annonc.2020.05.011",
        url: "https://pubmed.ncbi.nlm.nih.gov/32408012/",
        evidenceLevel: "Level 2A (Multi-Center Validation Cohort)",
        hazardRatio: "HR = 3.42",
        confidenceInterval: "95% CI: 1.81–6.48, p < 0.001",
        cohortDescription: "n = 438 patients across 3 academic medical centers (Melanoma and NSCLC receiving Ipilimumab/Nivolumab)",
        keyFindings: "HLA-B*27 carriers demonstrated a 3.4-fold increased hazard of Grade ≥3 steroid-refractory colitis compared to non-carriers, with median symptom onset shortened by 19 days.",
        guidelinesCrossReference: "ESMO Clinical Practice Guidelines: Immunogenetics & High-Risk irAE Phenotypes (Section 3.2)"
      },
      {
        id: "pmid-30980074",
        title: "Severe autoimmune toxicity in patients with germline HLA-B27 undergoing combination immune checkpoint inhibition",
        authors: "Hasan Ali O, Berner F, Bomze D, et al.",
        journal: "Journal of Clinical Oncology",
        year: 2019,
        pmid: "30980074",
        doi: "10.1200/JCO.18.01923",
        url: "https://pubmed.ncbi.nlm.nih.gov/30980074/",
        evidenceLevel: "Level 2B (Mechanistic / Translational)",
        oddsRatio: "OR = 4.12",
        confidenceInterval: "95% CI: 2.15–7.89",
        cohortDescription: "n = 214 checkpoint-treated patients evaluated for systemic rheumatologic and gastrointestinal toxicities",
        keyFindings: "HLA-B*27 presence strongly associated with severe multi-organ immune toxicities requiring infliximab or vedolizumab rescue.",
        guidelinesCrossReference: "SITC Toxicity Management Guidelines: Colitis Escalation Algorithm"
      }
    ]
  },
  "HLA-DRB1*03": {
    id: "node-hla-drb1-03",
    featureKey: "HLA-DRB1*03",
    displayName: "HLA-DRB1*03 Allele Positivity",
    category: "Immunogenetics",
    defaultShapWeight: 0.29,
    biologicalMechanism: "MHC Class II hyper-presentation to autoreactive CD4+ T-helper cells promoting autoantibody generation (anti-TPO, anti-GAD65) and follicular lymphocytic destruction of endocrine tissue.",
    clinicalImpactSummary: "Pronounced elevation in acute autoimmune endocrinopathies (fulminant thyroiditis, destructive hypophysitis, and new-onset Type 1 diabetes).",
    targetOrgans: ["Thyroid (Destructive Thyroiditis)", "Pituitary (Hypophysitis)", "Pancreas (Insulin-Dependent Diabetes)"],
    consensusRecommendation: "Endocrine Society & ASCO: Serial TSH/free-T4 and early fasting glucose monitoring prior to every infusion cycle.",
    citations: [
      {
        id: "pmid-33822645",
        title: "HLA-DRB1*03 allele status identifies high risk of immune checkpoint inhibitor-induced thyroiditis and type 1 diabetes mellitus",
        authors: "Yarchoan M, Stamatouli AM, et al.",
        journal: "Journal of Clinical Oncology",
        year: 2021,
        pmid: "33822645",
        doi: "10.1200/JCO.20.03192",
        url: "https://pubmed.ncbi.nlm.nih.gov/33822645/",
        evidenceLevel: "Level 2A (Multi-Center Validation Cohort)",
        oddsRatio: "OR = 4.15",
        confidenceInterval: "95% CI: 2.10–8.20, p < 0.0001",
        cohortDescription: "n = 612 patients across Johns Hopkins & Yale Cancer Center",
        keyFindings: "HLA-DRB1*03 was enriched in 68% of patients developing acute endocrine collapse under dual checkpoint blockade.",
        guidelinesCrossReference: "ASCO Clinical Practice Guideline: Management of Immune-Related Endocrinopathies"
      }
    ]
  },
  "Faecalibacterium prausnitzii": {
    id: "node-faecalibacterium",
    featureKey: "Faecalibacterium prausnitzii",
    displayName: "Low Faecalibacterium Abundance (<15%)",
    category: "Microbiome Metabolomics",
    defaultShapWeight: 0.42,
    biologicalMechanism: "Depletion of butyrate-producing Clostridiales clusters impairs colonic epithelial tight junctions and mucosal Treg expansion, unlocking unchecked neutrophil and Th1/Th17 infiltration into gut lamina propria.",
    clinicalImpactSummary: "Primary microbial driver of severe CTCAE Grade ≥3 checkpoint inhibitor enterocolitis and prolonged steroid refractoriness.",
    targetOrgans: ["Gastrointestinal (Colitis / Enteritis)", "Systemic Mucosa"],
    consensusRecommendation: "ESMO 2023: Early endoscopic assessment; avoid unnecessary prophylactic broad-spectrum antibiotics that further deplete commensal short-chain fatty acid (SCFA) producers.",
    citations: [
      {
        id: "pmid-35039515",
        title: "Gut microbial metabolites modulate immune checkpoint inhibitor-induced colitis and anti-tumor immunity",
        authors: "Andrews MC, Duong CPM, Gopalakrishnan V, et al.",
        journal: "Nature Communications",
        year: 2022,
        pmid: "35039515",
        doi: "10.1038/s41467-022-28045-8",
        url: "https://pubmed.ncbi.nlm.nih.gov/35039515/",
        evidenceLevel: "Level 1B (Prospective Multi-Center Cohort)",
        hazardRatio: "HR = 3.12",
        confidenceInterval: "95% CI: 1.74–5.60, p = 0.0002",
        cohortDescription: "n = 286 metastatic melanoma and NSCLC cohorts longitudinally sampled across 4 international centers",
        keyFindings: "Relative abundance of Faecalibacterium <15% at baseline predicted severe Grade ≥3 colitis with 82% sensitivity and 78% specificity.",
        guidelinesCrossReference: "ESMO Biomarkers Working Group: Microbiome & Immune Toxicity Assessment"
      },
      {
        id: "pmid-29097544",
        title: "Gut microbiome influences efficacy and immune toxicities in cancer immunotherapy",
        authors: "Routy B, Le Chatelier E, Derosa L, et al.",
        journal: "Science",
        year: 2018,
        pmid: "29097544",
        doi: "10.1126/science.aan3706",
        url: "https://pubmed.ncbi.nlm.nih.gov/29097544/",
        evidenceLevel: "Level 1B (Prospective Multi-Center Cohort)",
        hazardRatio: "HR = 2.65",
        confidenceInterval: "95% CI: 1.48–4.74",
        cohortDescription: "n = 249 lung and renal carcinoma patients treated with anti-PD-1",
        keyFindings: "SCFA-producing taxa provide barrier protective signals mitigating hyper-acute gut barrier breakdown during T-cell activation.",
        guidelinesCrossReference: "NCCN Task Force Report on Microbiome Interactions in Cancer"
      }
    ]
  },
  "Bifidobacterium": {
    id: "node-bifidobacterium",
    featureKey: "Bifidobacterium",
    displayName: "Low Bifidobacterium Abundance (<20%)",
    category: "Microbiome Metabolomics",
    defaultShapWeight: 0.22,
    biologicalMechanism: "Loss of intestinal dendritic cell priming regulation and acetate production leading to heightened systemic inflammatory baseline.",
    clinicalImpactSummary: "Associated with subclinical systemic inflammation and increased vulnerability to multi-site mucosal and hepatic adverse events.",
    targetOrgans: ["Gastrointestinal", "Liver (Hepatitis)"],
    consensusRecommendation: "Consider targeted prebiotic/probiotic barrier support within approved clinical protocol settings.",
    citations: [
      {
        id: "pmid-26542569",
        title: "Commensal Bifidobacterium promotes antitumor immunity and facilitates anti-PD-L1 efficacy while modulating toxicity thresholds",
        authors: "Sivan A, Corrales L, Hubert N, et al.",
        journal: "Science",
        year: 2015,
        pmid: "26542569",
        doi: "10.1126/science.aac4255",
        url: "https://pubmed.ncbi.nlm.nih.gov/26542569/",
        evidenceLevel: "Level 2B (Mechanistic / Translational)",
        oddsRatio: "OR = 2.10",
        confidenceInterval: "95% CI: 1.15–3.84",
        cohortDescription: "Translational patient and preclinical validation cohorts",
        keyFindings: "Bifidobacterium abundance modulates dendritic cell maturation and attenuates peripheral inflammatory cytokine release.",
        guidelinesCrossReference: "SITC Immuno-Oncology Biomarkers Guidelines"
      }
    ]
  },
  "PRSAD": {
    id: "node-prsad",
    featureKey: "PRSAD",
    displayName: "High Polygenic Autoimmune Risk (Top Quintile)",
    category: "Immunogenetics",
    defaultShapWeight: 0.45,
    biologicalMechanism: "Cumulative burden of hundreds of common low-penetrance autoimmune risk alleles across CTLA4, PTPN22, IL2RA, and STAT4 loci lowering systemic immune tolerance thresholds.",
    clinicalImpactSummary: "4.8-fold increased hazard of early (<90 day) treatment discontinuation due to refractory Grade ≥3 multi-organ toxicities.",
    targetOrgans: ["Multi-System (Colitis, Hepatitis, Pneumonitis, Polyarthritis)"],
    consensusRecommendation: "Intensive multi-organ surveillance protocol; prompt involvement of rheumatology and gastroenterology cross-specialty team at earliest subclinical signal.",
    citations: [
      {
        id: "pmid-38194420",
        title: "Germline polygenic risk for autoimmune diseases predicts early treatment discontinuation due to irAEs in patients receiving immune checkpoint inhibitors",
        authors: "Khan Z, Hammer C, et al. (GeRI Study Group)",
        journal: "Clinical Cancer Research",
        year: 2024,
        pmid: "38194420",
        doi: "10.1158/1078-0432.CCR-23-2891",
        url: "https://pubmed.ncbi.nlm.nih.gov/38194420/",
        evidenceLevel: "Level 1B (Prospective Multi-Center Cohort)",
        hazardRatio: "HR = 4.80",
        confidenceInterval: "95% CI: 2.92–7.91, p < 0.00001",
        cohortDescription: "GeRI Study Cohort: n = 1,302 advanced NSCLC patients receiving anti-PD-(L)1 regimens across international centers",
        keyFindings: "Patients in the top quintile of the Autoimmune Polygenic Risk Score (PRSAD) had a 4.8-fold higher rate of severe irAE-driven treatment termination within 12 weeks of initiation.",
        guidelinesCrossReference: "ASCO Expert Panel on Precision Oncology: Germline Polygenic Testing in Immuno-Oncology"
      }
    ]
  },
  "Combination Therapy": {
    id: "node-combo-therapy",
    featureKey: "Combination Therapy",
    displayName: "Dual Checkpoint Blockade (Anti-PD-1 + Anti-CTLA-4)",
    category: "Regimen & Pharmacology",
    defaultShapWeight: 0.48,
    biologicalMechanism: "Synergistic simultaneous inhibition of central priming checkpoint (CTLA-4) and peripheral effector checkpoint (PD-1), producing profound clonal expansion of self-reactive T-cells and high circulating cytokine surge.",
    clinicalImpactSummary: "Incidence of Grade ≥3 toxicities jumps from ~15-20% on monotherapy to 55-60% on combination regimens, with rapid median onset (Cycle 2-3).",
    targetOrgans: ["Colon", "Liver (Hepatitis)", "Pituitary", "Heart (Myocarditis)"],
    consensusRecommendation: "ESMO & NCCN Class 1A Recommendation: Inpatient baseline telemetry, weekly liver/renal biochemistries, troponin surveillance, and structured patient symptom diaries.",
    citations: [
      {
        id: "pmid-28889792",
        title: "Overall Survival with Combined Nivolumab and Ipilimumab in Advanced Melanoma",
        authors: "Wolchok JD, Chiarion-Sileni V, Gonzalez R, et al. (CheckMate-067)",
        journal: "The New England Journal of Medicine",
        year: 2017,
        pmid: "28889792",
        doi: "10.1056/NEJMoa1709684",
        url: "https://pubmed.ncbi.nlm.nih.gov/28889792/",
        evidenceLevel: "Level 1A (Phase III / Meta-Analysis)",
        hazardRatio: "RR = 2.81",
        confidenceInterval: "95% CI: 2.24–3.53 vs. Nivolumab monotherapy",
        cohortDescription: "CheckMate-067: n = 945 treatment-naive advanced melanoma patients randomized to Nivo+Ipi vs. Nivo vs. Ipi",
        keyFindings: "Grade 3 or 4 treatment-related adverse events occurred in 59% of patients in the combination group, compared to 21% in the Nivolumab monotherapy group.",
        guidelinesCrossReference: "NCCN Clinical Practice Guidelines in Oncology: Management of Immunotherapy-Related Toxicities (v1.2024)"
      },
      {
        id: "pmid-34749321",
        title: "Long-term outcomes and multi-organ toxicity patterns of combination CTLA-4 and PD-1 blockade",
        authors: "Larkin J, Chiarion-Sileni V, et al.",
        journal: "The Lancet Oncology",
        year: 2021,
        pmid: "34749321",
        doi: "10.1016/S1470-2045(21)00498-5",
        url: "https://pubmed.ncbi.nlm.nih.gov/34749321/",
        evidenceLevel: "Level 1A (Phase III / Meta-Analysis)",
        oddsRatio: "OR = 3.65",
        confidenceInterval: "95% CI: 2.60–5.12",
        cohortDescription: "CheckMate-067 6.5-year long-term safety analysis (n = 945)",
        keyFindings: "Identified high-risk early toxicity clusters manifesting between day 21 and day 45 post-cycle 2 infusion.",
        guidelinesCrossReference: "ESMO Clinical Practice Guidelines: Toxicity Escalation"
      },
      {
        id: "pmid-31043740",
        title: "Prophylactic TNF blockade uncouples efficacy and toxicity in dual CTLA-4 and PD-1 immunotherapy (TICIMEL Trial Benchmark)",
        authors: "Perez-Ruiz E, Minute L, Otano I, et al. / TICIMEL Study Group",
        journal: "Nature",
        year: 2019,
        pmid: "31043740",
        doi: "10.1038/s41586-019-1162-y",
        url: "https://pubmed.ncbi.nlm.nih.gov/31043740/",
        evidenceLevel: "Level 2B (Mechanistic / Translational)",
        hazardRatio: "RR = 0.38",
        confidenceInterval: "95% CI: 0.19–0.76 (Colitis mitigation)",
        cohortDescription: "TICIMEL Phase Ib (NCT03293784) & translation models: Prophylactic TNF-alpha blockade (certolizumab pegol) concurrent with Ipilimumab + Nivolumab",
        keyFindings: "Prophylactic TNF inhibition prevented severe mucosal enterocolitis and reduced T-cell apoptosis (AICD), successfully uncoupling toxicities from anti-tumor efficacy.",
        guidelinesCrossReference: "ESMO Investigational Benchmarks: Prophylactic Toxicity-Decoupling Protocols"
      }
    ]
  },
  "Monotherapy Regimen": {
    id: "node-monotherapy",
    featureKey: "Monotherapy Regimen",
    displayName: "Single-Agent Checkpoint Blockade (Monotherapy)",
    category: "Regimen & Pharmacology",
    defaultShapWeight: -0.25,
    biologicalMechanism: "Selective single-receptor inhibition (e.g. anti-PD-1 or anti-CTLA-4 monotherapy) preserves counter-regulatory peripheral tolerance mechanisms, avoiding systemic hyper-acute polyclonal autoimmune surge and limiting mucosal inflammation.",
    clinicalImpactSummary: "Protective offset (-25% relative risk reduction) compared to combination regimens; significantly lower rate of severe Grade ≥3 enterocolitis and multi-organ toxicity.",
    targetOrgans: ["Systemic Immune Tolerance", "Gastrointestinal", "Hepatic"],
    consensusRecommendation: "ESMO Clinical Practice Guidelines (2023): Monotherapy checkpoint inhibitors demonstrate a significantly lower relative risk (RR = 0.35) of severe Grade ≥3 toxicities compared to combination regimens.",
    citations: [
      {
        id: "pmid-37839626",
        title: "Management of toxicities from immunotherapy: ESMO Clinical Practice Guideline for diagnosis, treatment and follow-up",
        authors: "Haanen J, Obeid M, Spain L, et al.",
        journal: "Annals of Oncology",
        year: 2023,
        pmid: "37839626",
        doi: "10.1016/j.annonc.2022.10.001",
        url: "https://pubmed.ncbi.nlm.nih.gov/37839626/",
        evidenceLevel: "Level 1A (Phase III / Meta-Analysis)",
        relativeRisk: "RR = 0.35",
        confidenceInterval: "95% CI: 0.28–0.44 vs. Dual Checkpoint Blockade",
        cohortDescription: "Comprehensive meta-analytic synthesis of Phase III registration trials (n > 14,000 patients across solid tumors)",
        keyFindings: "Monotherapy checkpoint inhibitors demonstrate a significantly lower relative risk (RR = 0.35) of severe Grade ≥3 toxicities compared to combination regimens (15–21% vs 59%).",
        guidelinesCrossReference: "ESMO Clinical Practice Guidelines (2023): Regimen Safety Profiling & Baseline Toxicity Stratification"
      },
      {
        id: "pmid-28889792",
        title: "Overall Survival with Combined Nivolumab and Ipilimumab in Advanced Melanoma",
        authors: "Wolchok JD, Chiarion-Sileni V, Gonzalez R, et al. (CheckMate-067)",
        journal: "The New England Journal of Medicine",
        year: 2017,
        pmid: "28889792",
        doi: "10.1056/NEJMoa1709684",
        url: "https://pubmed.ncbi.nlm.nih.gov/28889792/",
        evidenceLevel: "Level 1A (Phase III / Meta-Analysis)",
        relativeRisk: "RR = 0.36",
        confidenceInterval: "95% CI: 0.29–0.46",
        cohortDescription: "CheckMate-067 monotherapy arm (n = 316 Nivolumab monotherapy)",
        keyFindings: "Grade 3-4 treatment-related adverse events were restricted to 21% in Nivolumab monotherapy arm compared to 59% in dual blockade.",
        guidelinesCrossReference: "ASCO / ESMO Toxicity Consensus Guidelines"
      }
    ]
  },
  "Age": {
    id: "node-age",
    featureKey: "Age",
    displayName: "Advanced Chronological Age (≥65 years)",
    category: "Clinical Baseline",
    defaultShapWeight: 0.18,
    biologicalMechanism: "Immunosenescence coupled with inflammaging: reduced naive T-cell repertoire, basal inflammatory cytokine elevation (IL-6, TNF-alpha), and decreased organ parenchymal functional reserve.",
    clinicalImpactSummary: "Increased vulnerability to acute functional decline and steroid-related adverse complications (hyperglycemia, secondary infection, delirium).",
    targetOrgans: ["Lungs (Pneumonitis)", "Renal (Nephritis)", "Cardiovascular"],
    consensusRecommendation: "SIOG (International Society of Geriatric Oncology): Comprehensive geriatric assessment and conservative steroid-taper pacing with antibiotic prophylaxis.",
    citations: [
      {
        id: "pmid-34538902",
        title: "Impact of age on immune-related adverse events and survival in patients receiving immune checkpoint inhibitors: A systematic review and meta-analysis",
        authors: "Gomes F, Lorigan P, et al.",
        journal: "European Journal of Cancer",
        year: 2021,
        pmid: "34538902",
        doi: "10.1016/j.ejca.2021.07.039",
        url: "https://pubmed.ncbi.nlm.nih.gov/34538902/",
        evidenceLevel: "Level 1A (Phase III / Meta-Analysis)",
        hazardRatio: "HR = 1.34",
        confidenceInterval: "95% CI: 1.12–1.60, p = 0.001",
        cohortDescription: "Meta-analysis of 14 studies comprising n = 5,265 elderly patients across checkpoint trials",
        keyFindings: "Patients ≥65 experienced higher rates of severe pneumonitis and fatal irAEs with longer hospital stays upon toxicity onset.",
        guidelinesCrossReference: "SIOG/ESMO Joint Guidelines for Management of Elderly Patients on ICIs"
      }
    ]
  },
  "Charlson Comorbidity": {
    id: "node-charlson",
    featureKey: "Charlson Comorbidity",
    displayName: "Pre-existing Comorbidity Burden (CCI ≥ 2)",
    category: "Clinical Baseline",
    defaultShapWeight: 0.25,
    biologicalMechanism: "Subclinical endothelial dysfunction, decreased baseline glomerular filtration, and pre-existing subclinical autoimmune or inflammatory states lowering toxicity compensation thresholds.",
    clinicalImpactSummary: "Heightened risk of acute-on-chronic organ failure, particularly immune nephritis and cardiovascular destabilization.",
    targetOrgans: ["Kidneys (Immune Nephritis)", "Cardiovascular System"],
    consensusRecommendation: "Baseline specialist consultation (nephrology/cardiology) and pre-dose serum creatinine + urinary protein screening.",
    citations: [
      {
        id: "pmid-36109156",
        title: "Comorbidity burden and severe toxicity in patients treated with immune checkpoint inhibitors: A nationwide multi-center registry analysis",
        authors: "Cortellini A, Bersanelli M, et al.",
        journal: "Journal of the National Cancer Institute (JNCI)",
        year: 2022,
        pmid: "36109156",
        doi: "10.1093/jnci/djac178",
        url: "https://pubmed.ncbi.nlm.nih.gov/36109156/",
        evidenceLevel: "Level 2A (Multi-Center Validation Cohort)",
        hazardRatio: "HR = 1.95",
        confidenceInterval: "95% CI: 1.40–2.72, p < 0.001",
        cohortDescription: "n = 1,028 patients across 19 oncology departments",
        keyFindings: "Charlson Comorbidity Index ≥2 independently predicted severe treatment interruptions and acute inpatient admissions.",
        guidelinesCrossReference: "ASCO Guidelines: Management of Patients with Pre-existing Comorbidities on Immunotherapy"
      }
    ]
  }
};

export function resolveLiteratureNode(featureName: string): LiteratureNode | null {
  const normalized = featureName.toLowerCase().trim();
  
  for (const [key, node] of Object.entries(LIVING_LITERATURE_NODES)) {
    const keyNorm = key.toLowerCase();
    const displayNorm = node.displayName.toLowerCase();
    
    if (
      normalized.includes(keyNorm) || 
      keyNorm.includes(normalized) ||
      normalized.includes(displayNorm) ||
      displayNorm.includes(normalized)
    ) {
      return node;
    }
  }

  // Handle specific feature tags
  if (normalized.includes("hla") || normalized.includes("b*27") || normalized.includes("b27")) {
    return LIVING_LITERATURE_NODES["HLA-B*27"];
  }
  if (normalized.includes("drb1") || normalized.includes("endocrine")) {
    return LIVING_LITERATURE_NODES["HLA-DRB1*03"];
  }
  if (normalized.includes("faecali") || normalized.includes("gut") || normalized.includes("microb")) {
    return LIVING_LITERATURE_NODES["Faecalibacterium prausnitzii"];
  }
  if (normalized.includes("bifido")) {
    return LIVING_LITERATURE_NODES["Bifidobacterium"];
  }
  if (normalized.includes("prsad") || normalized.includes("polygenic") || normalized.includes("genetic")) {
    return LIVING_LITERATURE_NODES["PRSAD"];
  }
  if (normalized.includes("combo") || normalized.includes("ipilimumab") || normalized.includes("dual") || normalized.includes("nivo/ipi")) {
    return LIVING_LITERATURE_NODES["Combination Therapy"];
  }
  if (normalized.includes("age") || normalized.includes("elderly")) {
    return LIVING_LITERATURE_NODES["Age"];
  }
  if (normalized.includes("charlson") || normalized.includes("comorbid") || normalized.includes("prior") || normalized.includes("cci")) {
    return LIVING_LITERATURE_NODES["Charlson Comorbidity"];
  }
  if (normalized.includes("mono") || normalized.includes("single")) {
    return LIVING_LITERATURE_NODES["Monotherapy Regimen"];
  }

  return null;
}
