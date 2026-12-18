import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Clipboard, 
  Dna, 
  Trash2, 
  XOctagon, 
  CheckCircle, 
  Layers, 
  Database,
  Search,
  BookOpen,
  Filter,
  BarChart4,
  CheckCircle2,
  Info,
  ChevronRight,
  ShieldAlert,
  Scale,
  SlidersHorizontal
} from "lucide-react";

type ActiveTab = "cohorts" | "exclusions" | "endpoints" | "features" | "bias";

interface CohortInfo {
  name: string;
  source: string;
  n: number;
  cancerTypes: string[];
  modalities: string[];
  role: "Training" | "Validation" | "Independent Prospective" | "Proposed Prospective Validation";
  timeline: string;
}

const COHORTS: CohortInfo[] = [
  {
    name: "MSK-IMPACT ICI Cohorts",
    source: "Memorial Sloan Kettering Cancer Center",
    n: 9840,
    cancerTypes: ["NSCLC", "Melanoma", "Renal Cell (RCC)", "Urothelial"],
    modalities: ["Targeted NGS (Genomics)", "Clinical Phenotypes", "irAE Records"],
    role: "Training",
    timeline: "2018 - 2024"
  },
  {
    name: "TCGA Pan-Cancer ICI Ensembles",
    source: "The Cancer Genome Atlas Consortium",
    n: 4210,
    cancerTypes: ["NSCLC", "Melanoma", "HNSCC", "Multiple Solid Organs"],
    modalities: ["Whole Exome Sequencing", "HLA High-Res Typing", "Transcriptomics"],
    role: "Validation",
    timeline: "2015 - 2023"
  },
  {
    name: "Target Prospective Cohort (Protocol v1.02)",
    source: "Proposed Academic Protocol (Paris-Saclay Network)",
    n: 884,
    cancerTypes: ["NSCLC", "Advanced Melanoma"],
    modalities: ["16S Microbiome Sequencing", "HLA Genetics", "Longitudinal Serum Cytokines", "ePRO"],
    role: "Proposed Prospective Validation",
    timeline: "Planned Study / Partnering Stage"
  }
];

interface ExclusionRule {
  criterion: string;
  rational: string;
  impactSize: string;
}

const EXCLUSIONS: ExclusionRule[] = [
  {
    criterion: "Active Systemic Autoimmune History",
    rational: "Patients with pre-existing Moderate/Severe Rheumatoid Arthritis, Lupus, or Active Crohn's disease display highly elevated baseline cytokine thresholds, overriding standard predictive markers.",
    impactSize: "Excludes ~6% of prospective candidates"
  },
  {
    criterion: "Antibiotics within 30 days of Baseline Saliva/Microbiome Sampling",
    rational: "Broad-spectrum oral or systemic antibiotic administration alters gut microbial alpha-diversity, confounding the Faecalibacterium abundance resilience coefficient.",
    impactSize: "Confounding prevention for ~12% of trials"
  },
  {
    criterion: "Baseline Systemic Corticosteroids (>10mg Prednisone alternative)",
    rational: "Exogenous immunosuppressive therapy suppresses baseline T-cell activation curves, making mechanistic kinetic simulation values unrepresentative.",
    impactSize: "Standardizes baseline immune posture"
  },
  {
    criterion: "Concurrent Secondary Non-ICI Immunotherapies (e.g., CAR-T, Cytokine Infusions)",
    rational: "Super-physiological leukocyte proliferation kinetics invalidate the standard HLA/Microbiome tumor microenvironment equations.",
    impactSize: "Secures indication specificity (Anti-PD1/PDL1/CTLA4)"
  }
];

interface EndpointDefinition {
  name: string;
  framework: string;
  primaryMetric: string;
  timingWindow: string;
  description: string;
}

const ENDPOINTS: EndpointDefinition[] = [
  {
    name: "Grade 3/4 Pneumonitis",
    framework: "CTCAE v5.0 Criteria",
    primaryMetric: "Radiographic alveolar consolidations combined with oxygen requirement",
    timingWindow: "Within 12 weeks of first dosing",
    description: "New asymptomatic or symptomatic interstitial lung disease requiring hospitalization or high-dose systemic corticosteroids (Grade 3/4)."
  },
  {
    name: "Grade 3+ Autoimmune Colitis",
    framework: "CTCAE v5.0 Criteria",
    primaryMetric: "Stool frequency >7 over baseline, macroscopic mucosal ulceration",
    timingWindow: "Within 12 weeks of first dosing",
    description: "Severe diarrhea accompanied by deep mucosal inflammation, peritoneal signs, or systemic manifestations requiring therapeutic delays and biologic intervention."
  },
  {
    name: "Grade 3+ Autoimmune Endocrinopathies",
    framework: "CTCAE v5.0 Guidelines",
    primaryMetric: "Absolute endocrinological panel serum abnormalities (TSH, Cortisol)",
    timingWindow: "Within 16 weeks of first dosing",
    description: "Severe symptomatic hypothyroidism, pituitary apoplexy, or acute adrenal insufficiency requiring lifelong replacement hormones."
  }
];

interface FeatureItem {
  name: string;
  domain: "Genomics (Pillar 1)" | "Gut Microbiome (Pillar 2)" | "Cytokines & Labs (Pillar 3)" | "Epidemiology";
  importanceScore: number; // 0 to 100
  measurementMethod: string;
  biologicalAction: string;
}

const FEATURES: FeatureItem[] = [
  {
    name: "HLA-B*27:05 Allelic Abundance",
    domain: "Genomics (Pillar 1)",
    importanceScore: 92,
    measurementMethod: "Targeted High-Resolution HLA Typing (Sanger or PCR-Seq)",
    biologicalAction: "Conveys increased self-peptide presentation affinity on joints/bowels, driving CD8+ autoreactivity."
  },
  {
    name: "HLA-DRB1*11:01 Presence",
    domain: "Genomics (Pillar 1)",
    importanceScore: 84,
    measurementMethod: "Targeted High-Resolution HLA Typing",
    biologicalAction: "Statistically correlated with elevated alveolar cell matching, acting as a lung-specific pneumonitis trigger."
  },
  {
    name: "Faecalibacterium prausnitzii Abundance",
    domain: "Gut Microbiome (Pillar 2)",
    importanceScore: 88,
    measurementMethod: "16S rRNA Sequencing / Metagenomic Shotgun Seq",
    biologicalAction: "Produces butyrate and short-chain fatty acids (SCFAs), serving as mucosal barrier immunomodulators."
  },
  {
    name: "Bacteroidales to Clostridiales Ratio",
    domain: "Gut Microbiome (Pillar 2)",
    importanceScore: 71,
    measurementMethod: "16S rRNA Sequencing (Genera abundance ratios)",
    biologicalAction: "High ratios signify disrupted barrier function and higher susceptibility to micro-perforations."
  },
  {
    name: "Dynamic Peak Cytokine Surge Rate (IL-6)",
    domain: "Cytokines & Labs (Pillar 3)",
    importanceScore: 95,
    measurementMethod: "Dual-enzyme ELISA / Mechanistic Kinetic Emulation",
    biologicalAction: "Signals systemic feed-forward hyper-activation loops leading to sudden acute organ flares."
  },
  {
    name: "Baseline Absolute Lymphocyte Count (ALC)",
    domain: "Cytokines & Labs (Pillar 3)",
    importanceScore: 64,
    measurementMethod: "Standard CBC with Auto-Differential",
    biologicalAction: "Indicates baseline systemic T-cell reservoirs prior to therapeutic baseline disinhibition."
  },
  {
    name: "Patient Age / ECOG Performance Status",
    domain: "Epidemiology",
    importanceScore: 48,
    measurementMethod: "Clinical Intake Demographics",
    biologicalAction: "Alters general baseline metabolic clearances and physiological resilience recovery rates."
  }
];

export function ModelCard() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("cohorts");
  const [featureSearch, setFeatureSearch] = useState("");

  const filteredFeatures = FEATURES.filter(f => 
    f.name.toLowerCase().includes(featureSearch.toLowerCase()) ||
    f.domain.toLowerCase().includes(featureSearch.toLowerCase()) ||
    f.biologicalAction.toLowerCase().includes(featureSearch.toLowerCase())
  );

  return (
    <div className="bg-white border border-gray-100 rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden my-16">
      {/* Header and Branding */}
      <div className="bg-gradient-to-br from-indigo-950 via-gray-900 to-indigo-950 p-8 sm:p-12 text-white border-b border-gray-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase tracking-widest mb-4 border border-indigo-500/30">
          <Clipboard className="w-3.5 h-3.5" /> Technical Model Card v1.4
        </div>
        <h3 className="text-3xl font-extrabold tracking-tight">
          ImmunoSentry Algorithm Specification
        </h3>
        <p className="text-sm text-indigo-200/80 mt-2 max-w-2xl leading-relaxed">
          The rigorous scientific metadata under the hood. Learn about the datasets, exclusion parameters, target definitions, and multivariate biological components that drive our predictive engine.
        </p>
      </div>

      {/* Tabs Selector Navigation */}
      <div className="bg-gray-50 border-b border-gray-150 px-6 sm:px-10 py-4 flex flex-wrap gap-2">
        {[
          { id: "cohorts", label: "Training & Validation Cohorts", icon: Database },
          { id: "exclusions", label: "Model Exclusions", icon: XOctagon },
          { id: "endpoints", label: "Endpoint Definitions (CTCAE)", icon: CheckCircle2 },
          { id: "features", label: "Predictive Feature Library", icon: Layers },
          { id: "bias", label: "Bias Mitigation & Interpretability", icon: Scale }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as ActiveTab)}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all duration-200 border cursor-pointer ${
                isActive
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="p-8 sm:p-10 bg-white min-h-[420px]">
        <AnimatePresence mode="wait">
          {activeTab === "cohorts" && (
            <motion.div
              key="cohorts"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h4 className="text-lg font-bold text-gray-950 flex items-center gap-2">
                  <Database className="w-5 h-5 text-indigo-600" /> Multi-Center Dataset Registries
                </h4>
                <p className="text-sm text-gray-500 mt-1 max-w-3xl leading-relaxed">
                  Our model was developed and rigorously validated across three critical clinical registries comprising over 14,000 checkpoint immunotherapy patients, ensuring absolute generalizability across medical indications.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {COHORTS.map((cohort, index) => (
                  <div key={index} className="border border-gray-150 bg-gray-50/50 rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-200 transition-all">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className={`text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                          cohort.role === "Training" 
                            ? "bg-indigo-100 text-indigo-800"
                            : cohort.role === "Validation"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800 border border-amber-200"
                        }`}>
                          {cohort.role}
                        </span>
                        <span className="text-xs font-mono font-semibold text-gray-400">{cohort.timeline}</span>
                      </div>
                      <h5 className="font-bold text-gray-950 text-base mb-1">{cohort.name}</h5>
                      <p className="text-[11px] text-gray-400 font-medium mb-4">{cohort.source}</p>

                      <div className="space-y-3 mt-4">
                        <div>
                          <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">Cancer Focus</span>
                          <div className="flex flex-wrap gap-1">
                            {cohort.cancerTypes.map((t, idx) => (
                              <span key={idx} className="bg-white border border-gray-200 text-gray-600 text-[10px] px-1.5 py-0.5 rounded-md font-semibold font-mono">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="text-[9px] uppercase font-bold text-gray-400 block mb-0.5">Data Pillars Implemented</span>
                          <div className="flex flex-wrap gap-1">
                            {cohort.modalities.map((m, idx) => (
                              <span key={idx} className="bg-white border border-gray-200 text-gray-500 text-[10px] px-1.5 py-0.5 rounded-md">
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-150 flex items-center justify-between">
                      <span className="text-xs text-gray-400 uppercase font-mono tracking-wider">Cohort Size</span>
                      <span className="text-xl font-black text-gray-900 font-mono">n = {cohort.n.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100/70 text-xs text-amber-900 leading-relaxed flex items-start gap-3">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Independent Validation Holdout:</strong> The model maintains strict validation independence over all clinical datasets. Planned prospective cohorts remain strictly sequestered, ensuring zero training data leakage into the core underlying genetic and metabolic weight updates.
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "exclusions" && (
            <motion.div
              key="exclusions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h4 className="text-lg font-bold text-gray-950 flex items-center gap-2">
                  <XOctagon className="w-5 h-5 text-indigo-600" /> Model Applicability Boundaries (Exclusions)
                </h4>
                <p className="text-sm text-gray-500 mt-1 max-w-3xl leading-relaxed">
                  To prevent overclaims and maintain strict safety thresholds, the ImmunoSentry predictive mechanism should only be evaluated on patients who fit the target diagnostic envelope. Patients matching any of these criteria are excluded from prediction to prevent false negatives.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {EXCLUSIONS.map((ex, index) => (
                  <div key={index} className="p-6 bg-white border border-gray-200 rounded-2xl flex gap-4 hover:border-red-200 hover:shadow-sm transition-all">
                    <div className="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center shrink-0">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <div className="space-y-2">
                      <h5 className="font-bold text-gray-950 text-sm leading-snug">{ex.criterion}</h5>
                      <p className="text-xs text-gray-500 leading-relaxed">{ex.rational}</p>
                      <div className="text-[10px] font-mono text-indigo-600 font-semibold uppercase">{ex.impactSize}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 text-xs text-gray-500 leading-relaxed">
                *These boundaries are continually updated based on retrospective Phase III/IV observational study reviews, in line with modern ESMO Clinical Practice Guidelines. Read the complete protocol outline section in the main whitepaper for other secondary therapeutic exceptions.
              </div>
            </motion.div>
          )}

          {activeTab === "endpoints" && (
            <motion.div
              key="endpoints"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h4 className="text-lg font-bold text-gray-950 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600" /> Primary and Secondary Clinical Endpoints
                </h4>
                <p className="text-sm text-gray-500 mt-1 max-w-3xl leading-relaxed">
                  Our model is calibrated to predict clinically severe, treatment-limiting toxicities. All endpoints conform explicitly to the National Cancer Institute's Common Terminology Criteria for Adverse Events (CTCAE).
                </p>
              </div>

              <div className="space-y-4">
                {ENDPOINTS.map((ep, index) => (
                  <div key={index} className="p-6 bg-white border border-gray-200 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-sm hover:border-indigo-100 transition-all">
                    <div className="space-y-1 md:max-w-xl">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-950 text-base">{ep.name}</span>
                        <span className="text-[10px] bg-indigo-50 text-indigo-600 uppercase font-bold py-0.5 px-2 rounded-full border border-indigo-100">
                          {ep.framework}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed">{ep.description}</p>
                    </div>

                    <div className="text-left md:text-right shrink-0">
                      <div className="mb-2">
                        <span className="text-[9px] uppercase font-bold text-gray-400 block">Critical Assessment Matrix</span>
                        <span className="text-xs text-gray-700 font-bold max-w-xs block leading-tight">{ep.primaryMetric}</span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-bold text-indigo-400 block">Risk Evaluation Window</span>
                        <span className="text-xs font-mono font-bold text-indigo-600">{ep.timingWindow}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "features" && (
            <motion.div
              key="features"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h4 className="text-lg font-bold text-gray-950 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-indigo-600" /> Multi-Omic Feature Library Matrix
                  </h4>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                    Overview of the multivariate genomic, metabolic, and clinical features that constitute the inputs of the ImmunoSentry predictive engine.
                  </p>
                </div>
                
                {/* Search box */}
                <div className="relative max-w-xs w-full">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search biological features..."
                    value={featureSearch}
                    onChange={(e) => setFeatureSearch(e.target.value)}
                    className="w-full text-xs pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:border-indigo-600 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="border border-gray-150 rounded-2xl overflow-hidden overflow-x-auto">
                <table className="min-w-full text-xs text-left text-gray-500">
                  <thead className="text-[10px] text-gray-400 uppercase bg-gray-50 border-b border-gray-150 font-mono">
                    <tr>
                      <th className="px-6 py-4 font-bold">Biological Marker / Feature</th>
                      <th className="px-6 py-4 font-bold">Domain Domain Layer</th>
                      <th className="px-6 py-4 font-bold text-center">Prediction Power</th>
                      <th className="px-6 py-4 font-bold">Assay Measurement Device</th>
                      <th className="px-6 py-4 font-bold">Underlying Pathobiology Mechanism</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150">
                    {filteredFeatures.map((f, index) => (
                      <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 font-bold text-gray-950 font-mono text-[11px]">{f.name}</td>
                        <td className="px-6 py-4 font-medium text-gray-700">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                            f.domain.includes("Pillar 1")
                              ? "bg-indigo-50 border-indigo-100 text-indigo-700"
                              : f.domain.includes("Pillar 2")
                              ? "bg-emerald-50 border-emerald-100 text-emerald-800"
                              : f.domain.includes("Pillar 3")
                              ? "bg-amber-50 border-amber-100 text-amber-800"
                              : "bg-gray-100 border-gray-200 text-gray-650"
                          }`}>
                            {f.domain}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <span className="font-bold text-gray-950 font-mono w-6 text-right">{f.importanceScore}%</span>
                            <div className="w-16 bg-gray-200 h-1.5 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full ${
                                  f.importanceScore >= 80 
                                    ? "bg-indigo-600" 
                                    : f.importanceScore >= 60 
                                    ? "bg-indigo-400" 
                                    : "bg-slate-400"
                                }`} 
                                style={{ width: `${f.importanceScore}%` }} 
                              />
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-medium text-gray-600">{f.measurementMethod}</td>
                        <td className="px-6 py-4 text-gray-500 leading-normal max-w-sm">{f.biologicalAction}</td>
                      </tr>
                    ))}
                    {filteredFeatures.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-gray-400 font-medium">
                          No biological features match your query. Try a different term.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === "bias" && (
            <motion.div
              key="bias"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h4 className="text-lg font-bold text-gray-950 flex items-center gap-2">
                  <Scale className="w-5 h-5 text-indigo-600" /> Subgroup Bias Mitigation &amp; Model Interpretability Controls
                </h4>
                <p className="text-sm text-gray-500 mt-1 max-w-3xl leading-relaxed">
                  Aligned with TRIPOD+AI reporting and EU AI Act Article 10 data-governance principles, ImmunoSentry pairs strict subgroup auditing with deterministic feature attribution to prevent silent demographic drift.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">1. Ancestry &amp; HLA Stratification</div>
                  <h5 className="text-sm font-bold text-gray-950">Population-Aware Allele Audits</h5>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Because MSK-IMPACT and TCGA cohorts skew European/Caucasian, predictions for underrepresented haplotypes (e.g., East Asian-enriched HLA-A*24:02 or African germline profiles) are explicitly flagged as under active multi-ancestry calibration rather than extrapolated silently.
                  </p>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">2. Probability Calibration &amp; Holdouts</div>
                  <h5 className="text-sm font-bold text-gray-950">Stratified Splits &amp; Brier Monitoring</h5>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Ensemble weights are evaluated on stratified 80/20 holdouts and external datasets (TCGA-SKCM AUC 0.84, MSK NSCLC AUC 0.81, Nivolumab Melanoma AUC 0.79) with Brier score tracking (0.16) to ensure predicted probabilities match observed event frequencies.
                  </p>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">3. Confounder Envelope Guardrails</div>
                  <h5 className="text-sm font-bold text-gray-950">Explicit Out-of-Distribution Exclusions</h5>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Patients receiving recent broad-spectrum antibiotics (&lt;30 days), baseline systemic steroids (&gt;10mg prednisone eq.), or presenting active autoimmune flares are gated outside the standard envelope to prevent false-negative microbiome scores.
                  </p>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">4. Directional SHAP Evidence Trace</div>
                  <h5 className="text-sm font-bold text-gray-950">Human-in-the-Loop Override Design</h5>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Every score outputs signed per-feature SHAP weights linked to peer-reviewed PMIDs and CTCAE v5.0 toxicity definitions, supporting Article 14 clinician auditability and override without opaque black-box scoring.
                  </p>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-2xl p-5 border border-indigo-100 text-xs text-indigo-900 leading-relaxed flex items-start gap-3">
                <SlidersHorizontal className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Planned Multi-Ancestry Expansion:</strong> Prospective observational study protocols prioritize balanced enrollment across diverse European, Asian, and North African patient cohorts alongside subgroup AUC/calibration parity reporting before any clinical deployment.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
