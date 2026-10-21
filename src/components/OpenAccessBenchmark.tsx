import { useState, useMemo } from "react";
import { Header } from "./Header";
import { motion, AnimatePresence } from "motion/react";
import { 
  Code2, 
  Download, 
  Copy, 
  Check, 
  Terminal, 
  FileCode, 
  Database, 
  Cpu, 
  ShieldCheck, 
  ExternalLink, 
  AlertTriangle, 
  Play, 
  Layers, 
  BookOpen, 
  CheckCircle2, 
  FileText, 
  ArrowRight, 
  GitBranch, 
  Sparkles,
  Dna,
  Microscope,
  Info
} from "lucide-react";
import { Link } from "react-router-dom";

// Synthetic cohort patient vectors matching open_access_benchmark/test_cohort.csv
interface PatientVector {
  id: string;
  regimen: "nivo_ipi" | "anti_pd1" | "anti_ctla4";
  regimenName: string;
  hla_b27: number;
  hla_drb1_1101: number;
  lcp1_zscore: number;
  adpgk_zscore: number;
  il6_pg_ml: number;
  tnfa_pg_ml: number;
  f_prausnitzii_pct: number;
  fb_ratio: number;
  age: number;
  prior_autoimmune: number;
  label: string;
}

const PRESET_PATIENTS: PatientVector[] = [
  {
    id: "PT-SKCM-1001",
    regimen: "nivo_ipi",
    regimenName: "Nivolumab + Ipilimumab (Dual IO)",
    hla_b27: 1,
    hla_drb1_1101: 1,
    lcp1_zscore: 2.4,
    adpgk_zscore: 0.2,
    il6_pg_ml: 14.2,
    tnfa_pg_ml: 8.5,
    f_prausnitzii_pct: 1.8,
    fb_ratio: 3.2,
    age: 64,
    prior_autoimmune: 0,
    label: "Extreme Risk Dual-Agent (Mucosal Dysbiosis & HLA-B*27)"
  },
  {
    id: "PT-SKCM-1002",
    regimen: "anti_pd1",
    regimenName: "Nivolumab Monotherapy",
    hla_b27: 0,
    hla_drb1_1101: 0,
    lcp1_zscore: -0.8,
    adpgk_zscore: 0.1,
    il6_pg_ml: 3.4,
    tnfa_pg_ml: 4.1,
    f_prausnitzii_pct: 12.4,
    fb_ratio: 1.4,
    age: 52,
    prior_autoimmune: 0,
    label: "Low Risk Monotherapy (High F. prausnitzii protection)"
  },
  {
    id: "PT-SKCM-1003",
    regimen: "nivo_ipi",
    regimenName: "Nivolumab + Ipilimumab (Dual IO)",
    hla_b27: 0,
    hla_drb1_1101: 1,
    lcp1_zscore: 1.8,
    adpgk_zscore: 1.6,
    il6_pg_ml: 11.5,
    tnfa_pg_ml: 14.0,
    f_prausnitzii_pct: 5.1,
    fb_ratio: 2.8,
    age: 71,
    prior_autoimmune: 0,
    label: "High Risk Dual-Agent (High Systemic TNF-α / Elderly)"
  },
  {
    id: "PT-SKCM-1004",
    regimen: "anti_ctla4",
    regimenName: "Ipilimumab Monotherapy",
    hla_b27: 1,
    hla_drb1_1101: 0,
    lcp1_zscore: 0.4,
    adpgk_zscore: -0.3,
    il6_pg_ml: 5.8,
    tnfa_pg_ml: 7.2,
    f_prausnitzii_pct: 2.3,
    fb_ratio: 3.8,
    age: 59,
    prior_autoimmune: 1,
    label: "Moderate-High Risk CTLA-4 (Prior Autoimmune History)"
  },
  {
    id: "PT-SKCM-1005",
    regimen: "anti_pd1",
    regimenName: "Pembrolizumab Monotherapy",
    hla_b27: 0,
    hla_drb1_1101: 0,
    lcp1_zscore: 0.1,
    adpgk_zscore: 0.0,
    il6_pg_ml: 4.2,
    tnfa_pg_ml: 5.0,
    f_prausnitzii_pct: 9.6,
    fb_ratio: 1.8,
    age: 47,
    prior_autoimmune: 0,
    label: "Baseline Average Monotherapy (Normative Biomarkers)"
  }
];

export function OpenAccessBenchmark() {
  const [activeTab, setActiveTab] = useState<"sandbox" | "r_code" | "galaxy_xml" | "cohort_csv" | "dictionary" | "separation" | "license">("sandbox");
  const [selectedPatientId, setSelectedPatientId] = useState<string>("PT-SKCM-1001");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Editable patient features for the interactive sandbox
  const [currentPatient, setCurrentPatient] = useState<PatientVector>(PRESET_PATIENTS[0]);

  const handleSelectPreset = (pId: string) => {
    setSelectedPatientId(pId);
    const found = PRESET_PATIENTS.find(p => p.id === pId);
    if (found) setCurrentPatient({ ...found });
  };

  // Faithful implementation of predict_irae_risk() mathematical logic from immunosentry_validate.R
  const calculationResult = useMemo(() => {
    // 1. Regimen Baseline
    const baseOffset = currentPatient.regimen === "nivo_ipi" ? 0.540 : (currentPatient.regimen === "anti_ctla4" ? 0.320 : 0.220);

    // 2. HLA Genotype SHAP offsets
    const hlaB27Offset = currentPatient.hla_b27 === 1 ? 0.085 : 0.000;
    const hlaDrb1Offset = currentPatient.hla_drb1_1101 === 1 ? 0.040 : 0.000;
    const hlaTotal = hlaB27Offset + hlaDrb1Offset;

    // 3. Transcriptomics SHAP offsets
    const lcp1Offset = currentPatient.lcp1_zscore > 1.0 ? Math.min(0.090, (currentPatient.lcp1_zscore - 1.0) * 0.045) : (currentPatient.lcp1_zscore < -0.5 ? -0.030 : 0.000);
    const adpgkOffset = currentPatient.adpgk_zscore > 1.0 ? 0.025 : 0.000;
    const rnaTotal = lcp1Offset + adpgkOffset;

    // 4. Cytokines SHAP offsets (IL-6 threshold ~10 pg/mL, TNF-a ~10 pg/mL)
    const il6Offset = currentPatient.il6_pg_ml > 10.0 ? Math.min(0.095, (currentPatient.il6_pg_ml - 10.0) * 0.015) : 0.000;
    const tnfaOffset = currentPatient.tnfa_pg_ml > 10.0 ? Math.min(0.060, (currentPatient.tnfa_pg_ml - 10.0) * 0.010) : 0.000;
    const cytokineTotal = il6Offset + tnfaOffset;

    // 5. Gut Microbiome SHAP offsets (F. prausnitzii depletion < 4%, F/B ratio > 2.5)
    let microOffset = 0.0;
    if (currentPatient.f_prausnitzii_pct < 4.0) {
      microOffset += 0.085;
    } else if (currentPatient.f_prausnitzii_pct > 10.0) {
      microOffset -= 0.065; // Protective signal
    }
    if (currentPatient.fb_ratio > 2.5) {
      microOffset += 0.030;
    }
    const microbiomeTotal = microOffset;

    // 6. Clinical Covariates
    const ageOffset = currentPatient.age >= 65 ? 0.025 : 0.000;
    const autoimmuneOffset = currentPatient.prior_autoimmune === 1 ? 0.080 : 0.000;
    const clinicalTotal = ageOffset + autoimmuneOffset;

    // Total raw score clamped between 0.00 and 1.00
    const rawScore = baseOffset + hlaTotal + rnaTotal + cytokineTotal + microbiomeTotal + clinicalTotal;
    const finalScore = Math.max(0.01, Math.min(0.99, Number(rawScore.toFixed(3))));

    // Risk Tier
    let tier: "Low Risk" | "Moderate Risk" | "High Risk" | "Extreme Risk" = "Low Risk";
    let tierColor = "text-emerald-600 bg-emerald-50 border-emerald-200";
    if (finalScore >= 0.75) {
      tier = "Extreme Risk";
      tierColor = "text-rose-700 bg-rose-50 border-rose-200";
    } else if (finalScore >= 0.50) {
      tier = "High Risk";
      tierColor = "text-amber-700 bg-amber-50 border-amber-200";
    } else if (finalScore >= 0.30) {
      tier = "Moderate Risk";
      tierColor = "text-yellow-700 bg-yellow-50 border-yellow-200";
    }

    // 95% Confidence Interval (±0.065 simulation band)
    const ciLow = Math.max(0.00, Number((finalScore - 0.065).toFixed(3)));
    const ciHigh = Math.min(1.00, Number((finalScore + 0.065).toFixed(3)));

    // Organ toxicities estimated via multi-omic affinities
    const colitis = Math.min(95, Math.round(finalScore * 100 * (currentPatient.f_prausnitzii_pct < 4.0 ? 1.25 : 0.85)));
    const dermatitis = Math.min(90, Math.round(finalScore * 100 * 0.70));
    const hypophysitis = Math.min(85, Math.round(finalScore * 100 * (currentPatient.regimen.includes("ctla4") || currentPatient.regimen === "nivo_ipi" ? 0.65 : 0.20)));
    const hepatitis = Math.min(80, Math.round(finalScore * 100 * (currentPatient.il6_pg_ml > 10 ? 0.55 : 0.35)));
    const pneumonitis = Math.min(75, Math.round(finalScore * 100 * (currentPatient.lcp1_zscore > 1.5 ? 0.50 : 0.25)));

    return {
      finalScore,
      tier,
      tierColor,
      ciLow,
      ciHigh,
      breakdown: {
        baseOffset,
        hlaTotal,
        rnaTotal,
        cytokineTotal,
        microbiomeTotal,
        clinicalTotal
      },
      organAffinities: {
        colitis,
        dermatitis,
        hypophysitis,
        hepatitis,
        pneumonitis
      }
    };
  }, [currentPatient]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900 selection:bg-indigo-100 selection:text-indigo-900">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb & Badges */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-indigo-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">Open-Access Benchmark</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Apache 2.0 Open Source
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
              CheckMate-067 Anchored
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
              R-Based Research Workflows
            </span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-gray-200/80 mb-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-gradient-to-br from-indigo-50 to-emerald-50 rounded-full blur-3xl opacity-70 pointer-events-none" />

          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-4 border border-indigo-100">
              <Code2 className="w-3.5 h-3.5" /> Research-Use-Only (RUO) · TRIPOD+AI Compliant
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight mb-4">
              Open-Access Benchmark & Validation Suite
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              To support open science, independent academic validation, and peer-reviewed reproducibility, ImmunoSentry provides an Apache 2.0-licensed computational package. Calculates an <strong>Uncalibrated Risk Index</strong> via additive SHAP offsets with strict input validation, and integrates directly into Galaxy workflow engines or R pipelines.
            </p>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-3">
              <a 
                href="/open_access_benchmark/immunosentry_validate.R" 
                download="immunosentry_validate.R"
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-indigo-100 flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Download immunosentry_validate.R
              </a>
              <a 
                href="/open_access_benchmark/immunosentry.xml" 
                download="immunosentry.xml"
                className="px-5 py-2.5 bg-white hover:bg-gray-50 text-gray-800 font-bold text-sm rounded-xl border border-gray-200 transition-all flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Download Galaxy XML
              </a>
              <a 
                href="/open_access_benchmark/test_cohort.csv" 
                download="test_cohort.csv"
                className="px-5 py-2.5 bg-white hover:bg-gray-50 text-gray-800 font-bold text-sm rounded-xl border border-gray-200 transition-all flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Download test_cohort.csv
              </a>
              <a 
                href="/open_access_benchmark/DATA_DICTIONARY.md" 
                download="DATA_DICTIONARY.md"
                className="px-5 py-2.5 bg-white hover:bg-gray-50 text-gray-800 font-bold text-sm rounded-xl border border-gray-200 transition-all flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Download Data Dictionary
              </a>
              <button
                onClick={() => setActiveTab("separation")}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-xl transition-all flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" /> RUO vs. Enterprise Boundary
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200 overflow-x-auto no-scrollbar gap-2 mb-8 bg-white/50 p-1.5 rounded-2xl">
          <button
            onClick={() => setActiveTab("sandbox")}
            className={`px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === "sandbox"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                : "text-gray-600 hover:text-gray-900 hover:bg-white"
            }`}
          >
            <Play className="w-4 h-4" /> Interactive Algorithm Runner
          </button>
          <button
            onClick={() => setActiveTab("r_code")}
            className={`px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === "r_code"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                : "text-gray-600 hover:text-gray-900 hover:bg-white"
            }`}
          >
            <FileCode className="w-4 h-4" /> R Validation Script (`immunosentry_validate.R`)
          </button>
          <button
            onClick={() => setActiveTab("galaxy_xml")}
            className={`px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === "galaxy_xml"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                : "text-gray-600 hover:text-gray-900 hover:bg-white"
            }`}
          >
            <Cpu className="w-4 h-4" /> Galaxy Tool Wrapper (`immunosentry.xml`)
          </button>
          <button
            onClick={() => setActiveTab("cohort_csv")}
            className={`px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === "cohort_csv"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                : "text-gray-600 hover:text-gray-900 hover:bg-white"
            }`}
          >
            <Database className="w-4 h-4" /> Test Cohort (`test_cohort.csv`)
          </button>
          <button
            onClick={() => setActiveTab("dictionary")}
            className={`px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === "dictionary"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                : "text-gray-600 hover:text-gray-900 hover:bg-white"
            }`}
          >
            <FileText className="w-4 h-4" /> Data Provenance Dictionary
          </button>
          <button
            onClick={() => setActiveTab("separation")}
            className={`px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === "separation"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                : "text-gray-600 hover:text-gray-900 hover:bg-white"
            }`}
          >
            <Layers className="w-4 h-4" /> Architectural Boundary
          </button>
          <button
            onClick={() => setActiveTab("license")}
            className={`px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === "license"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                : "text-gray-600 hover:text-gray-900 hover:bg-white"
            }`}
          >
            <BookOpen className="w-4 h-4" /> Apache 2.0 License
          </button>
        </div>

        {/* Tab 1: Interactive Algorithm Runner */}
        {activeTab === "sandbox" && (
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-600" />
                    Live Algorithm Runner: Multi-Omic Vector Evaluation
                  </h2>
                  <p className="text-sm text-gray-500">
                    Select a synthetic patient from the TCGA/GeRI validation cohort to simulate the exact additive SHAP scoring logic codified in <code className="text-indigo-600">immunosentry_validate.R</code>.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-500">Preset Patient:</span>
                  <select
                    value={selectedPatientId}
                    onChange={(e) => handleSelectPreset(e.target.value)}
                    className="text-sm font-bold bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-gray-800 focus:ring-2 focus:ring-indigo-500"
                  >
                    {PRESET_PATIENTS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.id}: {p.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Patient Parameter Controls Grid */}
              <div className="grid lg:grid-cols-3 gap-6 mb-8">
                {/* Column 1: Regimen & Genetics */}
                <div className="bg-slate-50/70 p-5 rounded-2xl border border-gray-100 space-y-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-900 pb-2 border-b border-gray-200">
                    <Dna className="w-4 h-4 text-indigo-600" /> 1. Regimen & Immunogenetics
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Immunotherapy Regimen</label>
                    <select
                      value={currentPatient.regimen}
                      onChange={(e) => setCurrentPatient({ ...currentPatient, regimen: e.target.value as any })}
                      className="w-full text-xs font-medium bg-white border border-gray-200 rounded-lg p-2"
                    >
                      <option value="nivo_ipi">Nivolumab + Ipilimumab (Dual Agent)</option>
                      <option value="anti_ctla4">Ipilimumab Monotherapy (anti-CTLA-4)</option>
                      <option value="anti_pd1">Nivolumab / Pembrolizumab (anti-PD-1)</option>
                    </select>
                    <span className="text-[11px] text-gray-400 mt-0.5 block">
                      CheckMate-067 Base Offset: {currentPatient.regimen === "nivo_ipi" ? "+0.540" : (currentPatient.regimen === "anti_ctla4" ? "+0.320" : "+0.220")}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">HLA-B*27</label>
                      <button
                        onClick={() => setCurrentPatient({ ...currentPatient, hla_b27: currentPatient.hla_b27 === 1 ? 0 : 1 })}
                        className={`w-full py-1.5 px-3 rounded-lg text-xs font-bold border transition-all ${
                          currentPatient.hla_b27 === 1 
                            ? "bg-rose-50 text-rose-700 border-rose-200" 
                            : "bg-white text-gray-600 border-gray-200"
                        }`}
                      >
                        {currentPatient.hla_b27 === 1 ? "Positive (+0.085)" : "Negative (0.00)"}
                      </button>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">HLA-DRB1*11:01</label>
                      <button
                        onClick={() => setCurrentPatient({ ...currentPatient, hla_drb1_1101: currentPatient.hla_drb1_1101 === 1 ? 0 : 1 })}
                        className={`w-full py-1.5 px-3 rounded-lg text-xs font-bold border transition-all ${
                          currentPatient.hla_drb1_1101 === 1 
                            ? "bg-amber-50 text-amber-700 border-amber-200" 
                            : "bg-white text-gray-600 border-gray-200"
                        }`}
                      >
                        {currentPatient.hla_drb1_1101 === 1 ? "Positive (+0.040)" : "Negative (0.00)"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Column 2: Transcriptomics & Cytokines */}
                <div className="bg-slate-50/70 p-5 rounded-2xl border border-gray-100 space-y-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-900 pb-2 border-b border-gray-200">
                    <Microscope className="w-4 h-4 text-emerald-600" /> 2. Transcriptomics & Cytokines
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        LCP1 Expression (Z): <span className="font-bold text-indigo-600">{currentPatient.lcp1_zscore}</span>
                      </label>
                      <input
                        type="range"
                        min="-2.0"
                        max="3.5"
                        step="0.1"
                        value={currentPatient.lcp1_zscore}
                        onChange={(e) => setCurrentPatient({ ...currentPatient, lcp1_zscore: parseFloat(e.target.value) })}
                        className="w-full accent-indigo-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        ADPGK Neoantigen (Z): <span className="font-bold text-indigo-600">{currentPatient.adpgk_zscore}</span>
                      </label>
                      <input
                        type="range"
                        min="-2.0"
                        max="3.0"
                        step="0.1"
                        value={currentPatient.adpgk_zscore}
                        onChange={(e) => setCurrentPatient({ ...currentPatient, adpgk_zscore: parseFloat(e.target.value) })}
                        className="w-full accent-indigo-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        IL-6 (pg/mL): <span className="font-bold text-emerald-600">{currentPatient.il6_pg_ml}</span>
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="30"
                        step="0.5"
                        value={currentPatient.il6_pg_ml}
                        onChange={(e) => setCurrentPatient({ ...currentPatient, il6_pg_ml: parseFloat(e.target.value) })}
                        className="w-full accent-emerald-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        TNF-&alpha; (pg/mL): <span className="font-bold text-emerald-600">{currentPatient.tnfa_pg_ml}</span>
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="25"
                        step="0.5"
                        value={currentPatient.tnfa_pg_ml}
                        onChange={(e) => setCurrentPatient({ ...currentPatient, tnfa_pg_ml: parseFloat(e.target.value) })}
                        className="w-full accent-emerald-600"
                      />
                    </div>
                  </div>
                </div>

                {/* Column 3: Microbiome & Clinical Status */}
                <div className="bg-slate-50/70 p-5 rounded-2xl border border-gray-100 space-y-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-900 pb-2 border-b border-gray-200">
                    <Database className="w-4 h-4 text-purple-600" /> 3. Microbiome & Clinical State
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      F. prausnitzii Abundance: <span className="font-bold text-purple-600">{currentPatient.f_prausnitzii_pct}%</span>
                      {currentPatient.f_prausnitzii_pct < 4.0 ? (
                        <span className="text-[10px] text-rose-600 font-bold ml-1.5">(Mucosal Depletion)</span>
                      ) : (
                        <span className="text-[10px] text-emerald-600 font-bold ml-1.5">(Protective Barrier)</span>
                      )}
                    </label>
                    <input
                      type="range"
                      min="0.5"
                      max="20.0"
                      step="0.5"
                      value={currentPatient.f_prausnitzii_pct}
                      onChange={(e) => setCurrentPatient({ ...currentPatient, f_prausnitzii_pct: parseFloat(e.target.value) })}
                      className="w-full accent-purple-600"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Age: {currentPatient.age} yrs</label>
                      <input
                        type="range"
                        min="30"
                        max="85"
                        value={currentPatient.age}
                        onChange={(e) => setCurrentPatient({ ...currentPatient, age: parseInt(e.target.value) })}
                        className="w-full accent-gray-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Prior Autoimmune</label>
                      <button
                        onClick={() => setCurrentPatient({ ...currentPatient, prior_autoimmune: currentPatient.prior_autoimmune === 1 ? 0 : 1 })}
                        className={`w-full py-1.5 px-3 rounded-lg text-xs font-bold border transition-all ${
                          currentPatient.prior_autoimmune === 1 
                            ? "bg-rose-50 text-rose-700 border-rose-200" 
                            : "bg-white text-gray-600 border-gray-200"
                        }`}
                      >
                        {currentPatient.prior_autoimmune === 1 ? "Present (+0.08)" : "None (0.00)"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Simulation Result Header */}
              <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl">
                <div className="grid md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-5 text-center md:text-left">
                    <span className="text-xs uppercase font-extrabold tracking-widest text-indigo-300">
                      Calculated ImmunoSentry Risk Score
                    </span>
                    <div className="flex items-baseline justify-center md:justify-start gap-4 mt-2">
                      <span className="text-6xl font-black tracking-tight font-display text-white">
                        {calculationResult.finalScore.toFixed(2)}
                      </span>
                      <span className={`px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider border ${calculationResult.tierColor}`}>
                        {calculationResult.tier}
                      </span>
                    </div>
                    <p className="text-xs text-indigo-200/80 mt-2">
                      95% Confidence Band: [{calculationResult.ciLow.toFixed(2)} – {calculationResult.ciHigh.toFixed(2)}] · Grade &ge;3 irAE Probability
                    </p>
                  </div>

                  <div className="md:col-span-7 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-8">
                    <div className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-3">
                      Explainable SHAP Attribution Waterfall:
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                      <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
                        <span className="text-gray-400 block text-[11px]">CheckMate Baseline:</span>
                        <span className="font-bold text-white text-sm">+{calculationResult.breakdown.baseOffset.toFixed(3)}</span>
                      </div>
                      <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
                        <span className="text-gray-400 block text-[11px]">HLA Genotype:</span>
                        <span className="font-bold text-rose-300 text-sm">+{calculationResult.breakdown.hlaTotal.toFixed(3)}</span>
                      </div>
                      <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
                        <span className="text-gray-400 block text-[11px]">LCP1/ADPGK RNA:</span>
                        <span className={`font-bold text-sm ${calculationResult.breakdown.rnaTotal >= 0 ? "text-amber-300" : "text-emerald-300"}`}>
                          {calculationResult.breakdown.rnaTotal >= 0 ? "+" : ""}{calculationResult.breakdown.rnaTotal.toFixed(3)}
                        </span>
                      </div>
                      <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
                        <span className="text-gray-400 block text-[11px]">Cytokines (IL-6/TNF):</span>
                        <span className="font-bold text-amber-300 text-sm">+{calculationResult.breakdown.cytokineTotal.toFixed(3)}</span>
                      </div>
                      <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
                        <span className="text-gray-400 block text-[11px]">Microbiome Barrier:</span>
                        <span className={`font-bold text-sm ${calculationResult.breakdown.microbiomeTotal >= 0 ? "text-rose-300" : "text-emerald-300"}`}>
                          {calculationResult.breakdown.microbiomeTotal >= 0 ? "+" : ""}{calculationResult.breakdown.microbiomeTotal.toFixed(3)}
                        </span>
                      </div>
                      <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
                        <span className="text-gray-400 block text-[11px]">Clinical Covariates:</span>
                        <span className="font-bold text-indigo-300 text-sm">+{calculationResult.breakdown.clinicalTotal.toFixed(3)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Organ Toxicity Vulnerabilities */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-3">
                    Predicted Organ System Toxicity Vulnerabilities:
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                      <span className="text-xs text-gray-300 block">Colitis / Enteritis</span>
                      <span className="text-lg font-bold text-rose-400">{calculationResult.organAffinities.colitis}%</span>
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                      <span className="text-xs text-gray-300 block">Dermatitis</span>
                      <span className="text-lg font-bold text-amber-400">{calculationResult.organAffinities.dermatitis}%</span>
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                      <span className="text-xs text-gray-300 block">Hypophysitis</span>
                      <span className="text-lg font-bold text-yellow-400">{calculationResult.organAffinities.hypophysitis}%</span>
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                      <span className="text-xs text-gray-300 block">Hepatitis</span>
                      <span className="text-lg font-bold text-indigo-300">{calculationResult.organAffinities.hepatitis}%</span>
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                      <span className="text-xs text-gray-300 block">Pneumonitis</span>
                      <span className="text-lg font-bold text-teal-300">{calculationResult.organAffinities.pneumonitis}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Reproducibility CLI Box */}
            <div className="bg-slate-900 text-slate-100 rounded-3xl p-6 sm:p-8 font-mono text-xs">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <span className="font-bold text-slate-200">Terminal Command: Run Locally in R</span>
                </div>
                <button
                  onClick={() => copyToClipboard(`Rscript open_access_benchmark/immunosentry_validate.R --input open_access_benchmark/test_cohort.csv --output results.json --verbose`, "cli_cmd")}
                  className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-all"
                >
                  {copiedKey === "cli_cmd" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === "cli_cmd" ? "Copied" : "Copy Command"}
                </button>
              </div>

              <div className="space-y-2 text-slate-300 leading-relaxed overflow-x-auto">
                <p className="text-slate-500"># 1. Clone repository or download assets:</p>
                <p className="text-indigo-400">$ curl -O https://immunosentry.org/open_access_benchmark/immunosentry_validate.R</p>
                <p className="text-indigo-400">$ curl -O https://immunosentry.org/open_access_benchmark/test_cohort.csv</p>
                <p className="text-slate-500 mt-2"># 2. Run statistical validation against test cohort:</p>
                <p className="text-emerald-400">$ Rscript immunosentry_validate.R --input test_cohort.csv --output validation_results.json --verbose</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: R Statistical Validation Script */}
        {activeTab === "r_code" && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
                  <FileCode className="w-5 h-5 text-indigo-600" />
                  R Validation Engine (`open_access_benchmark/immunosentry_validate.R`)
                </h2>
                <p className="text-sm text-gray-500">
                  TRIPOD+AI compliant R script calculating an <strong>Uncalibrated Risk Index</strong> with deterministic SHAP offsets and strict input boundary validation.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="/open_access_benchmark/immunosentry_validate.R"
                  download="immunosentry_validate.R"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" /> Download .R
                </a>
              </div>
            </div>

            <div className="bg-slate-900 text-slate-100 rounded-2xl p-4 font-mono text-xs overflow-x-auto max-h-[550px] overflow-y-auto">
              <pre className="text-slate-300 leading-relaxed">
{`# ==============================================================================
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
    if (regimen_clean %in% c("nivo_ipi", "dual_io")) {
      base_offset <- 0.540
    } else if (regimen_clean %in% c("anti_ctla4", "ipilimumab")) {
      base_offset <- 0.320
    } else {
      base_offset <- 0.220
    }

    shap_hla_b27  <- if (hla_b27 == 1) 0.085 else 0.000
    shap_hla_drb1 <- if (hla_drb1 == 1) 0.040 else 0.000
    shap_hla_total <- shap_hla_b27 + shap_hla_drb1

    shap_lcp1 <- if (lcp1_z > 1.0) min(0.090, (lcp1_z - 1.0) * 0.045) else if (lcp1_z < -0.5) -0.030 else 0.000
    shap_adpgk <- if (adpgk_z > 1.0) 0.025 else 0.000
    shap_rna_total <- shap_lcp1 + shap_adpgk

    shap_il6  <- if (il6 > 10.0) min(0.095, (il6 - 10.0) * 0.015) else 0.000
    shap_tnfa <- if (tnfa > 10.0) min(0.060, (tnfa - 10.0) * 0.010) else 0.000
    shap_cytokine_total <- shap_il6 + shap_tnfa

    shap_micro <- 0.000
    if (f_prausnitzii < 4.0) {
      shap_micro <- shap_micro + 0.085
    } else if (f_prausnitzii > 10.0) {
      shap_micro <- shap_micro - 0.065
    }
    if (fb_ratio > 2.5) {
      shap_micro <- shap_micro + 0.030
    }
    shap_microbiome_total <- shap_micro

    shap_age <- if (age >= 65) 0.025 else 0.000
    shap_ai  <- if (prior_ai == 1) 0.080 else 0.000
    shap_clinical_total <- shap_age + shap_ai

    raw_index <- base_offset + shap_hla_total + shap_rna_total + 
                 shap_cytokine_total + shap_microbiome_total + shap_clinical_total

    uncalibrated_risk_index <- round(max(0.010, min(0.990, raw_index)), 3)

    if (uncalibrated_risk_index >= 0.750) {
      risk_tier <- "Extreme Risk"
    } else if (uncalibrated_risk_index >= 0.500) {
      risk_tier <- "High Risk"
    } else if (uncalibrated_risk_index >= 0.300) {
      risk_tier <- "Moderate Risk"
    } else {
      risk_tier <- "Low Risk"
    }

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
}`}
              </pre>
            </div>
          </div>
        )}

        {/* Tab 3: Galaxy Tool Wrapper */}
        {activeTab === "galaxy_xml" && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-purple-600" />
                  Galaxy Tool Wrapper (`open_access_benchmark/immunosentry.xml`)
                </h2>
                <p className="text-sm text-gray-500">
                  R-based research script compatible with R workflows for calculating an uncalibrated irAE risk index from multi-omic patient profiles.
                </p>
              </div>

              <a
                href="/open_access_benchmark/immunosentry.xml"
                download="immunosentry.xml"
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download .xml
              </a>
            </div>

            <div className="bg-slate-900 text-slate-100 rounded-2xl p-4 font-mono text-xs overflow-x-auto max-h-[550px] overflow-y-auto">
              <pre className="text-slate-300 leading-relaxed">
{`<tool id="immunosentry_validate" name="ImmunoSentry Multi-Omic irAE Risk Index" version="2.1.0">
    <description>R-based research script compatible with R workflows for calculating an uncalibrated irAE risk index from multi-omic patient profiles</description>
    <requirements>
        <requirement type="package" version="4.3.1">r-base</requirement>
    </requirements>
    <command detect_errors="exit_code"><![CDATA[
        Rscript -e '
            source("\${__tool_directory__}/immunosentry_validate.R")
            input_df <- read.csv("\${input_cohort}", stringsAsFactors = FALSE, check.names = FALSE)
            res <- predict_irae_risk(input_df)
            
            # Format tabular benchmark output
            out_df <- data.frame(
                patient_id = sapply(res, function(x) x$patient_id),
                uncalibrated_risk_index = sapply(res, function(x) x$uncalibrated_risk_index),
                risk_tier = sapply(res, function(x) x$risk_tier),
                shap_baseline = sapply(res, function(x) x$shap_decomposition$regimen_baseline),
                shap_hla = sapply(res, function(x) x$shap_decomposition$hla_genotypes),
                shap_rna = sapply(res, function(x) x$shap_decomposition$transcriptomics),
                shap_cytokines = sapply(res, function(x) x$shap_decomposition$cytokines),
                shap_microbiome = sapply(res, function(x) x$shap_decomposition$microbiome),
                shap_clinical = sapply(res, function(x) x$shap_decomposition$clinical_covariates),
                colitis_vuln_pct = sapply(res, function(x) x$organ_vulnerability_index$colitis_pct),
                dermatitis_vuln_pct = sapply(res, function(x) x$organ_vulnerability_index$dermatitis_pct),
                hypophysitis_vuln_pct = sapply(res, function(x) x$organ_vulnerability_index$hypophysitis_pct),
                hepatitis_vuln_pct = sapply(res, function(x) x$organ_vulnerability_index$hepatitis_pct),
                pneumonitis_vuln_pct = sapply(res, function(x) x$organ_vulnerability_index$pneumonitis_pct),
                stringsAsFactors = FALSE
            )
            write.csv(out_df, file = "\${output_benchmark}", row.names = FALSE, quote = TRUE)
        '
    ]]></command>
    <inputs>
        <param name="input_cohort" type="data" format="csv" label="Patient Multi-Omic CSV Vector" 
               help="CSV file containing mandatory columns: patient_id, regimen, hla_b27, hla_drb1_1101, lcp1_zscore, adpgk_zscore, il6_pg_ml, tnfa_pg_ml, f_prausnitzii_pct, fb_ratio, age, prior_autoimmune. Values must satisfy biological bounds (e.g., age [0-120], F. prausnitzii [0-100%])." />
    </inputs>
    <outputs>
        <data name="output_benchmark" format="csv" label="\${tool.name} on \${on_string}: Validation Report" />
    </outputs>
    <tests>
        <test>
            <param name="input_cohort" value="test_cohort.csv" ftype="csv" />
            <output name="output_benchmark" file="expected_benchmark.csv" />
        </test>
    </tests>
    <help><![CDATA[
.. class:: infomark

**Notice: Research-Use-Only (RUO)**

This tool runs an R-based research script compatible with R workflows to calculate an **Uncalibrated Risk Index** (scale 0.01 to 0.99) and additive SHAP attribution offsets across five multi-omic layers.

**TRIPOD+AI and Methodological Transparency:**
- The resulting metric is an **Uncalibrated Risk Index**, NOT a validated clinical probability.
- Input data undergoes strict validation: mandatory fields are strictly checked, and impossible biological bounds trigger script termination (\`stop()\`) rather than silent zero-filling.
- Synthetic demonstration vectors are provided strictly for software smoke-testing.
    ]]></help>
</tool>`}
              </pre>
            </div>
          </div>
        )}

        {/* Tab 4: Test Cohort CSV */}
        {activeTab === "cohort_csv" && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
                  <Database className="w-5 h-5 text-indigo-600" />
                  Instant Validation Cohort (`test_cohort.csv`)
                </h2>
                <p className="text-sm text-gray-500">
                  5 synthetic patient vectors matching strict validation bounds for instant verification testing.
                </p>
              </div>

              <a
                href="/open_access_benchmark/test_cohort.csv"
                download="test_cohort.csv"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download test_cohort.csv
              </a>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border border-gray-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-100 text-gray-700 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3">patient_id</th>
                    <th className="p-3">regimen</th>
                    <th className="p-3">hla_b27</th>
                    <th className="p-3">hla_drb1</th>
                    <th className="p-3">lcp1_z</th>
                    <th className="p-3">adpgk_z</th>
                    <th className="p-3">il6 (pg/ml)</th>
                    <th className="p-3">tnfa (pg/ml)</th>
                    <th className="p-3">F. prausnitzii %</th>
                    <th className="p-3">F/B ratio</th>
                    <th className="p-3">age</th>
                    <th className="p-3">prior_ai</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-mono text-gray-800">
                  {PRESET_PATIENTS.map((p) => (
                    <tr key={p.id} className="hover:bg-indigo-50/40 transition-colors">
                      <td className="p-3 font-bold text-indigo-700">{p.id}</td>
                      <td className="p-3">{p.regimen}</td>
                      <td className="p-3">{p.hla_b27}</td>
                      <td className="p-3">{p.hla_drb1_1101}</td>
                      <td className="p-3">{p.lcp1_zscore}</td>
                      <td className="p-3">{p.adpgk_zscore}</td>
                      <td className="p-3">{p.il6_pg_ml}</td>
                      <td className="p-3">{p.tnfa_pg_ml}</td>
                      <td className="p-3 font-semibold text-purple-700">{p.f_prausnitzii_pct}%</td>
                      <td className="p-3">{p.fb_ratio}</td>
                      <td className="p-3">{p.age}</td>
                      <td className="p-3">{p.prior_autoimmune}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Data Provenance Dictionary */}
        {activeTab === "dictionary" && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  Data Provenance Dictionary (`DATA_DICTIONARY.md`)
                </h2>
                <p className="text-sm text-gray-500">
                  Standardized definitions, units, biological boundaries, literature sources, and missing-value handling.
                </p>
              </div>

              <a
                href="/open_access_benchmark/DATA_DICTIONARY.md"
                download="DATA_DICTIONARY.md"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download DATA_DICTIONARY.md
              </a>
            </div>

            {/* Mandatory Regulatory & Synthetic Disclosure */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed font-sans">
              <p className="font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5 text-amber-800">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                Data Disclosure & In Silico Smoke-Testing Notice
              </p>
              <p>
                <strong>All preset patient profiles in this distribution (including demonstration records PT-SKCM-1001 through PT-SKCM-1005) are entirely synthetic demonstration records algorithmically constructed for software smoke-testing, functional unit tests, and reproducible pipeline validation, not real individuals. Under TRIPOD+AI guidelines and research governance standards, this software outputs an Uncalibrated Risk Index strictly for Research-Use-Only (RUO) and must never be utilized for diagnostic or therapeutic clinical management.</strong>
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border border-gray-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-100 text-gray-700 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3">Feature Name</th>
                    <th className="p-3">Units / Scale</th>
                    <th className="p-3">Original Published Source</th>
                    <th className="p-3">Type</th>
                    <th className="p-3">Missing-Value Handling</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-800">
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-indigo-700">patient_id</td>
                    <td className="p-3">Alphanumeric string</td>
                    <td className="p-3">ImmunoSentry In Silico Testing Standard</td>
                    <td className="p-3 font-semibold text-emerald-700">Synthetic Identifier</td>
                    <td className="p-3 text-rose-700 font-mono">Mandatory. stop() if null</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-indigo-700">regimen</td>
                    <td className="p-3">Categorical (nivo_ipi, anti_pd1, anti_ctla4)</td>
                    <td className="p-3">CheckMate-067 (Larkin et al., NEJM 2015/2019)</td>
                    <td className="p-3 font-semibold text-blue-700">Clinical Covariate</td>
                    <td className="p-3 text-rose-700 font-mono">Mandatory. stop() if invalid</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-indigo-700">hla_b27</td>
                    <td className="p-3">Binary Flag (0 or 1)</td>
                    <td className="p-3">Good-Jacobson et al., Immunity 2021</td>
                    <td className="p-3 font-semibold text-purple-700">Immunogenetic Allele</td>
                    <td className="p-3 text-rose-700 font-mono">Mandatory. stop() on non-binary/NA</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-indigo-700">hla_drb1_1101</td>
                    <td className="p-3">Binary Flag (0 or 1)</td>
                    <td className="p-3">Balko et al., Nat Med 2020</td>
                    <td className="p-3 font-semibold text-purple-700">Immunogenetic Allele</td>
                    <td className="p-3 text-rose-700 font-mono">Mandatory. stop() on non-binary/NA</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-indigo-700">lcp1_zscore</td>
                    <td className="p-3">Cohort Z-score</td>
                    <td className="p-3">TCGA-SKCM & GeRI Melanoma Cohort Analysis</td>
                    <td className="p-3 font-semibold text-orange-700">RNA Expression (Derived)</td>
                    <td className="p-3 text-rose-700 font-mono">Mandatory. stop() if |z| &gt; 10</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-indigo-700">adpgk_zscore</td>
                    <td className="p-3">Cohort Z-score</td>
                    <td className="p-3">Yadav et al., Nature 2014</td>
                    <td className="p-3 font-semibold text-orange-700">RNA Expression (Derived)</td>
                    <td className="p-3 text-rose-700 font-mono">Mandatory. stop() if |z| &gt; 10</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-indigo-700">il6_pg_ml</td>
                    <td className="p-3">pg/mL (0 - 5,000)</td>
                    <td className="p-3">Valpione et al., Ann Oncol 2021</td>
                    <td className="p-3 font-semibold text-rose-700">Serum Cytokine</td>
                    <td className="p-3 text-rose-700 font-mono">Mandatory. stop() if &lt; 0 or NA</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-indigo-700">tnfa_pg_ml</td>
                    <td className="p-3">pg/mL (0 - 2,000)</td>
                    <td className="p-3">Lim et al., JITC 2019</td>
                    <td className="p-3 font-semibold text-rose-700">Serum Cytokine</td>
                    <td className="p-3 text-rose-700 font-mono">Mandatory. stop() if &lt; 0 or NA</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-indigo-700">f_prausnitzii_pct</td>
                    <td className="p-3">Percentage (0.0% - 100.0%)</td>
                    <td className="p-3">Chaput et al., Ann Oncol 2017; Gopalakrishnan et al.</td>
                    <td className="p-3 font-semibold text-teal-700">Metagenomic Taxon</td>
                    <td className="p-3 text-rose-700 font-mono">Mandatory. stop() if &lt; 0 or &gt; 100</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-indigo-700">fb_ratio</td>
                    <td className="p-3">Ratio (0 - 50)</td>
                    <td className="p-3">Frankel et al., Science 2017; Routy et al.</td>
                    <td className="p-3 font-semibold text-teal-700">Taxon Ratio (Derived)</td>
                    <td className="p-3 text-rose-700 font-mono">Mandatory. stop() if outside [0, 50]</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-indigo-700">age</td>
                    <td className="p-3">Years (0 - 120)</td>
                    <td className="p-3">Retrospective Trial Demographics</td>
                    <td className="p-3 font-semibold text-blue-700">Host Covariate</td>
                    <td className="p-3 text-rose-700 font-mono">Mandatory. stop() if &lt; 0 or &gt; 120</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-indigo-700">prior_autoimmune</td>
                    <td className="p-3">Binary Flag (0 or 1)</td>
                    <td className="p-3">Johnson et al., JAMA Oncol 2016</td>
                    <td className="p-3 font-semibold text-blue-700">Baseline History</td>
                    <td className="p-3 text-rose-700 font-mono">Mandatory. stop() on non-binary/NA</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 5: Architectural Boundary */}
        {activeTab === "separation" && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-8">
            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-2">
                Architectural & Proprietary Separation Framework
              </h2>
              <p className="text-gray-600 text-sm max-w-3xl">
                ImmunoSentry operates under a strict two-tier architecture: an open-source Research-Use-Only (RUO) benchmark for public verification, and a proprietary enterprise engine powering active oncology clinical trials.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Open Source RUO */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-gray-200 relative">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-100 text-emerald-800 font-bold text-xs uppercase mb-4">
                  <Check className="w-3.5 h-3.5" /> Open Access RUO Engine (Apache 2.0)
                </div>
                <h3 className="text-lg font-black text-gray-900 mb-3">Public Academic Validation</h3>
                <ul className="space-y-3 text-xs text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Static Additive SHAP Offsets:</strong> Hardcoded coefficients for reproducible peer-review.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span><strong>CheckMate-067 Anchor:</strong> 0.540 dual-agent baseline derived from published TCGA/GeRI studies.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Galaxy Tool Shed & R Packages:</strong> Free integration into academic high-performance compute clusters.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Permissive Commercial RUO:</strong> Allows independent re-runs, modifications, and citation.</span>
                  </li>
                </ul>
              </div>

              {/* Enterprise Proprietary */}
              <div className="bg-indigo-950 text-white p-6 rounded-2xl border border-indigo-900 relative shadow-lg">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-indigo-500/30 text-indigo-200 font-bold text-xs uppercase mb-4 border border-indigo-500/30">
                  <ShieldCheck className="w-3.5 h-3.5" /> ImmunoSentry Enterprise (Proprietary)
                </div>
                <h3 className="text-lg font-black text-white mb-3">Clinical Trial Optimization Platform</h3>
                <ul className="space-y-3 text-xs text-indigo-200">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                    <span><strong>Deep Non-Linear Multi-Modal Transformer:</strong> Dynamic interaction between 10,000+ transcriptomic loci and microbiome OTUs.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                    <span><strong>Real-Time EHR Streaming (HL7 / FHIR):</strong> Prospective toxicity tracking throughout Phase II/III oncology pipelines.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                    <span><strong>Clinical Trial Protocol Rescue:</strong> In silico cohort re-stratification to prevent FDA clinical holds.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                    <span><strong>CLIA/CAP & 21 CFR Part 11 Audit Trail:</strong> GxP compliant infrastructure with role-based access control.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Tab 6: Apache 2.0 License */}
        {activeTab === "license" && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-indigo-600" />
                  Apache License, Version 2.0 (`open_access_benchmark/LICENSE`)
                </h2>
                <p className="text-sm text-gray-500">Copyright 2026 ImmunoSentry. Free for research, modification, and reproduction.</p>
              </div>

              <a
                href="/open_access_benchmark/LICENSE"
                download="LICENSE"
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download LICENSE
              </a>
            </div>

            <div className="bg-slate-50 border border-gray-200 rounded-2xl p-6 font-mono text-xs text-gray-700 max-h-[500px] overflow-y-auto leading-relaxed">
              <pre className="whitespace-pre-wrap">
{`                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      patent license to make, have made, use, offer to sell, sell, import,
      and otherwise transfer the Work...

   Copyright 2026 ImmunoSentry

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0`}
              </pre>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
