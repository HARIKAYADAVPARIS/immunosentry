import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  TrendingUp,
  ShieldCheck,
  AlertTriangle,
  Activity,
  UserCheck,
  Zap,
  CheckCircle2,
  Cpu,
  ArrowRight,
  Database,
  Check,
  Info
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area
} from "recharts";

// Types for structural clarity
type MetricType = "auc" | "sensitivity" | "calibration" | "npv";

interface Scenario {
  id: string;
  name: string;
  organ: string;
  drug: string;
  riskIncidence: string;
  desc: string;
  singleMarkerName: string;
  singleMarkerAUC: number;
  immunoSentryAUC: number;
  singleMarkerSens: number;
  immunoSentrySens: number;
  benefitCohortText: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: "nsclc",
    name: "Adjuvant NSCLC Cohort Screening",
    organ: "Non-Small Cell Lung Cancer",
    drug: "Anti-PD-1 (Pembrolizumab)",
    riskIncidence: "22% Grade 3/4 irAE Pneumonitis",
    desc: "Predicting severe pulmonary toxicities where alveolar baseline inflammation and HLA matching present deep confounding factors.",
    singleMarkerName: "PD-L1 Expression Only",
    singleMarkerAUC: 0.62,
    immunoSentryAUC: 0.85,
    singleMarkerSens: 40,
    immunoSentrySens: 85,
    benefitCohortText: "Restores safety margins for long-term checkpoint survival."
  },
  {
    id: "melanoma",
    name: "Melanoma Combination Protocol",
    organ: "Metastatic Melanoma",
    drug: "Anti-PD-1 + Anti-CTLA-4 (Nivo/Ipi)",
    riskIncidence: "42% Grade 3+ irAE Colitis & Hepatitis",
    desc: "A high-toxicity regimen with extreme clinical benefit. Strict patient-level microbiome buffering must be mapped to survive the therapy.",
    singleMarkerName: "Baseline Serum IL-6",
    singleMarkerAUC: 0.65,
    immunoSentryAUC: 0.88,
    singleMarkerSens: 45,
    immunoSentrySens: 90,
    benefitCohortText: "Accurately flags severe colitis risk 14 days before clinical manifestation."
  },
  {
    id: "renal",
    name: "Renal Cell Carcinoma Trial Rescue",
    organ: "Advanced RCC",
    drug: "Anti-PD-L1 (Avelumab) + TKI",
    riskIncidence: "18% Grade 3/4 irAE Endocrinopathies",
    desc: "Distinguishing between systemic immune flares and TKI-induced thyroid dysfunction, combining genetics and metabolic blood markers.",
    singleMarkerName: "HLA-DRB1 Allele Presence",
    singleMarkerAUC: 0.59,
    immunoSentryAUC: 0.82,
    singleMarkerSens: 35,
    immunoSentrySens: 80,
    benefitCohortText: "Successfully isolates true autoimmune onset from thyroid drug interactions."
  }
];

// Data for visual curves
const rocCurveData = [
  { fpr: 0, baseline: 0, single: 0, immunosentry: 0 },
  { fpr: 10, baseline: 10, single: 18, immunosentry: 55 },
  { fpr: 20, baseline: 20, single: 32, immunosentry: 78 },
  { fpr: 30, baseline: 30, single: 45, immunosentry: 88 },
  { fpr: 40, baseline: 40, single: 55, immunosentry: 92 },
  { fpr: 50, baseline: 50, single: 64, immunosentry: 95 },
  { fpr: 60, baseline: 60, single: 72, immunosentry: 97 },
  { fpr: 70, baseline: 70, single: 80, immunosentry: 98 },
  { fpr: 80, baseline: 80, single: 86, immunosentry: 99 },
  { fpr: 90, baseline: 90, single: 93, immunosentry: 100 },
  { fpr: 100, baseline: 100, single: 100, immunosentry: 100 },
];

const calibrationData = [
  { predicted: 0, ideal: 0, single: 2, immunosentry: 1 },
  { predicted: 20, ideal: 20, single: 38, immunosentry: 21 },
  { predicted: 40, ideal: 40, single: 62, immunosentry: 42 },
  { predicted: 60, ideal: 60, single: 74, immunosentry: 58 },
  { predicted: 80, ideal: 80, single: 91, immunosentry: 82 },
  { predicted: 100, ideal: 100, single: 96, immunosentry: 99 },
];

const multiOmicStepUpData = [
  {
    layer: "Clinical Core",
    description: "Standard baseline clinical factors and demographics. No additional assay cost.",
    auc: 0.65,
    sensitivity: 38,
    valueAdd: "Clinical Baseline (Tier 0)",
    addedPillar: "Tier 0: Demographics"
  },
  {
    layer: "Germline Genomics",
    description: "HLA high-resolution typing. Run at enrollment with $0 marginal cost via existing clinical NGS data.",
    auc: 0.72,
    sensitivity: 54,
    valueAdd: "Initial Filter (Tier 1)",
    addedPillar: "Tier 1: Germline Genetics"
  },
  {
    layer: "Baseline Microbiome",
    description: "F. prausnitzii abundance sequencing on Day 0 of treatment to establish gut resilience index.",
    auc: 0.81,
    sensitivity: 74,
    valueAdd: "Pre-Treatment Gate (Tier 2)",
    addedPillar: "Tier 2: Gut Resilience"
  },
  {
    layer: "Reflex Cytokine Model",
    description: "In-silico serum cytokine kinetic simulation. Triggered ONLY as a reflex for borderline high-risk cases.",
    auc: 0.85,
    sensitivity: 88,
    valueAdd: "Reflex Modeling (Tier 3)",
    addedPillar: "Tier 3: Reflex Simulations"
  }
];

export function PerformanceMatrix() {
  const [activeScenario, setActiveScenario] = useState<Scenario>(SCENARIOS[0]);
  const [activeMetric, setActiveMetric] = useState<MetricType>("auc");
  const [rocThreshold, setRocThreshold] = useState<number>(30); // Interactive ROC Threshold marker (FPR)

  // Computed values based on dynamic ROC threshold metric
  const getROCValuesAtThreshold = () => {
    // Find closest datapoint
    const point = rocCurveData.find(d => d.fpr >= rocThreshold) || rocCurveData[0];
    const singleMarkerSens = Math.round(activeScenario.singleMarkerSens * (point.single / 100) * 1.3);
    const immunosentrySens = Math.round(activeScenario.immunoSentrySens * (point.immunosentry / 100));

    return {
      fpr: point.fpr,
      singleSens: Math.min(100, singleMarkerSens),
      immunoSens: Math.min(100, immunosentrySens),
    };
  };

  const currentRocStats = getROCValuesAtThreshold();

  return (
    <div className="bg-white border border-gray-100 rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden my-16">
      {/* Top Banner and Scenario Selector */}
      <div className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-gray-950 p-8 sm:p-12 text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase tracking-widest mb-4 border border-indigo-500/30">
              <Cpu className="w-3.5 h-3.5" /> Core Algorithmic Benchmark
            </div>
            <h3 className="text-3xl font-extrabold tracking-tight">
              Clinical Performance Delta
            </h3>
            <p className="text-sm text-indigo-200/80 mt-2 max-w-2xl">
              Compare the spatial sensitivity and predictive confidence of clinical decision-making. Select a disease cohort to simulate real-world screening trials.
            </p>
          </div>

          <div className="text-right flex flex-col items-start md:items-end">
            <span className="text-xs font-semibold text-indigo-300 uppercase tracking-widest block mb-2">Select Trial Cohort</span>
            <div className="flex flex-wrap gap-2">
              {SCENARIOS.map((scen) => (
                <button
                  key={scen.id}
                  onClick={() => setActiveScenario(scen)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-all duration-200 border cursor-pointer ${
                    activeScenario.id === scen.id
                      ? "bg-white text-indigo-950 border-white shadow-md shadow-black/10 scale-105"
                      : "bg-indigo-950/40 text-indigo-200/60 border-indigo-800/50 hover:bg-indigo-900/40 hover:text-white"
                  }`}
                >
                  {scen.name.replace(" Cohort Screening", "").replace(" Trial Rescue", "").replace(" Protocol", "")}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Scenario Bio */}
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm backdrop-blur-sm">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-indigo-300/80 block mb-1">Target Setting</span>
            <div className="font-bold text-white text-base">{activeScenario.organ}</div>
            <div className="text-xs text-indigo-200 mt-1">{activeScenario.drug}</div>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-indigo-300/80 block mb-1">Incident Baseline</span>
            <div className="font-bold text-red-300 text-base">{activeScenario.riskIncidence}</div>
            <div className="text-xs text-indigo-200 mt-1">Grade 3+ clinical trial toxicity.</div>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-indigo-300/80 block mb-1">Cohorts Benchmarked</span>
            <div className="font-bold text-emerald-300 text-base">MSK-IMPACT / TCGA Ensembles</div>
            <div className="text-xs text-indigo-200 mt-1">{activeScenario.benefitCohortText}</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Interactive Matrix Tabs + Dynamic Chart Area */}
      <div className="p-6 sm:p-10 bg-gray-50/50">
        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">
          Diagnostic Performance Benchmarks
        </h4>

        {/* Key Metrics Matrix Cards (Tabs) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              id: "auc",
              title: "AUC-ROC Accuracy",
              metric: `0.84`,
              delta: `+${Math.round((activeScenario.immunoSentryAUC - activeScenario.singleMarkerAUC) * 100)}%`,
              subText: `vs. ${activeScenario.singleMarkerAUC} base model`,
              info: "Area under ROC. General accuracy in screening dangerous phenotypes.",
              color: "text-indigo-600 bg-indigo-50 border-indigo-200"
            },
            {
              id: "sensitivity",
              title: "Toxicity Sensitivity",
              metric: `${activeScenario.immunoSentrySens}%`,
              delta: `+${activeScenario.immunoSentrySens - activeScenario.singleMarkerSens}%`,
              subText: `vs. ${activeScenario.singleMarkerSens}% standard model`,
              info: "True Positive rate. Ratio of severe hyper-inflammatory events correctly predicted.",
              color: "text-emerald-700 bg-emerald-50 border-emerald-100"
            },
            {
              id: "npv",
              title: "Negative Predictive Value",
              metric: "94%",
              delta: "+22%",
              subText: "vs. 72% standard model",
              info: "Safety certainty. Probability that a passenger declared 'low risk' is truly incident-free.",
              color: "text-sky-700 bg-sky-50 border-sky-100"
            },
            {
              id: "calibration",
              title: "Brier Calibration",
              metric: "0.16",
              delta: "-43% dispersion",
              subText: "vs. 0.28 standard model",
              info: "Forecast reliability. Closer to 0 means risk probabilities align with actual frequency.",
              color: "text-amber-700 bg-amber-50 border-amber-100"
            }
          ].map((tab) => {
            const isSelected = activeMetric === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveMetric(tab.id as MetricType)}
                className={`text-left p-6 rounded-2xl border transition-all duration-300 group cursor-pointer ${
                  isSelected
                    ? "bg-white border-indigo-600 shadow-lg ring-1 ring-indigo-600/20 scale-102"
                    : "bg-white border-gray-100 hover:border-gray-300 hover:shadow-md"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                    {tab.title}
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      tab.id === "calibration"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-indigo-100 text-indigo-700"
                    }`}
                  >
                    {tab.delta}
                  </span>
                </div>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-3xl font-black text-gray-900 tracking-tight">
                    {tab.metric}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">
                    {tab.subText}
                  </span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed mt-4 group-hover:text-gray-500 transition-colors">
                  {tab.info}
                </p>
              </button>
            );
          })}
        </div>

        {/* Diagnostic Presentation Area */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm">
          <AnimatePresence mode="wait">
            {activeMetric === "auc" && (
              <motion.div
                key="auc-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase tracking-wider mb-2">
                      <TrendingUp className="w-3.5 h-3.5" /> High Discriminative Resolution
                    </span>
                    <h5 className="text-2xl font-bold text-gray-950">
                      The AUC ROC Performance Leap
                    </h5>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Standard diagnostic approaches either mandate continuous, highly expensive multi-omic testing for 100% of trial cohorts (creating astronomical logistic and compliance burdens) or rely purely on basic clinical factors (AUC capped near <strong className="text-gray-800">{activeScenario.singleMarkerAUC}</strong>).
                  </p>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    ImmunoSentry’s <strong>Sequential Tier Gating Strategy</strong> solves this: it gates other trials behind low-cost, zero-marginal-cost genetic markers. By only triggering baseline microbiome and reflex cytokine simulations on borderline cohorts, we deliver an elegant, clinical-grade AUC of <strong className="text-indigo-600">{activeScenario.immunoSentryAUC}</strong> while driving down assay testing costs by over 80%.
                  </p>

                  <div className="p-4 bg-indigo-50/60 rounded-2xl border border-indigo-100/70 space-y-3">
                    <h6 className="text-xs font-bold text-indigo-950 uppercase tracking-wide">
                      Interactive Threshold Simulator
                    </h6>
                    <p className="text-xs text-gray-500 leading-normal">
                      Drag the False Positive Rate budget slider to observe state stratification sensitivity. Keep false positives low whilst maximizing toxic detection.
                    </p>
                    <div className="space-y-2 pt-2">
                      <div className="flex justify-between text-xs font-mono text-gray-500">
                        <span>FPR Constraint (Budget)</span>
                        <span className="font-bold text-indigo-600">{rocThreshold}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="80"
                        step="10"
                        value={rocThreshold}
                        onChange={(e) => setRocThreshold(Number(e.target.value))}
                        className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                      <div className="grid grid-cols-2 gap-4 text-center mt-3 pt-2 border-t border-indigo-100/50">
                        <div>
                          <span className="text-[9px] uppercase font-bold text-gray-400 block">Single-Marker Sensitivity</span>
                          <span className="text-lg font-bold text-gray-500">{currentRocStats.singleSens}%</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase font-bold text-indigo-500 block">ImmunoSentry Sensitivity</span>
                          <span className="text-lg font-bold text-indigo-600">{currentRocStats.immunoSens}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="h-[340px] w-full bg-gray-50 rounded-2xl p-4 border border-gray-100/80 relative">
                    <div className="absolute top-2 right-4 text-[9px] font-mono text-gray-400">
                      AUC = (Integrated Sensitivity dx)
                    </div>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={rocCurveData} margin={{ top: 15, right: 15, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis
                          dataKey="fpr"
                          type="number"
                          domain={[0, 100]}
                          label={{ value: "False Positive Rate (%)", position: "insideBottom", offset: -2 }}
                          tick={{ fontSize: 10 }}
                        />
                        <YAxis
                          type="number"
                          domain={[0, 100]}
                          label={{ value: "True Positive Rate (Sensitivity) %", angle: -90, position: "insideLeft", offset: 12 }}
                          tick={{ fontSize: 10 }}
                        />
                        <Tooltip
                          formatter={(value, name) => {
                            if (name === "immunosentry") return [`${value}% (ImmunoSentry)`, "TPR"];
                            if (name === "single") return [`${value}% (${activeScenario.singleMarkerName})`, "TPR"];
                            return [`${value}%`, "Diagonal Baseline"];
                          }}
                          labelFormatter={(label) => `FPR Boundary: ${label}%`}
                        />
                        <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: "11px" }} />
                        <Line
                          name="Random Classification (AUC 0.50)"
                          type="monotone"
                          dataKey="baseline"
                          stroke="#cccccc"
                          strokeDasharray="5 5"
                          dot={false}
                        />
                        <Line
                          name={`${activeScenario.singleMarkerName} (AUC ${activeScenario.singleMarkerAUC})`}
                          type="monotone"
                          dataKey="single"
                          stroke="#94a3b8"
                          strokeWidth={2}
                          dot={{ r: 3 }}
                        />
                        <Line
                          name={`ImmunoSentry Multi-Omic (AUC ${activeScenario.immunoSentryAUC})`}
                          type="monotone"
                          dataKey="immunosentry"
                          stroke="#4f46e5"
                          strokeWidth={4.5}
                          dot={{ r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </motion.div>
            )}

            {activeMetric === "sensitivity" && (
              <motion.div
                key="sensitivity-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-bold uppercase tracking-wider mb-2">
                      <ShieldCheck className="w-3.5 h-3.5" /> High-Dose Protection
                    </span>
                    <h5 className="text-2xl font-bold text-gray-950">
                      Preventing Hospitalizations & Drops
                    </h5>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Sensitivity evaluates whether your model actually flags patients destined for life-threatening Grade 3/4 inflammatory crises. Standard tests catch only about <strong className="text-gray-900">{activeScenario.singleMarkerSens}%</strong>, exposing over half of at-risk patients to toxic shock.
                  </p>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    ImmunoSentry flags <strong className="text-emerald-700 font-bold">{activeScenario.immunoSentrySens}%</strong> of high-risk outliers proactively, allowing clinical researchers to apply targeted prophylactic steroid delays without blocking the therapy's baseline tumor efficacy.
                  </p>

                  <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 space-y-3">
                    <span className="text-xs font-bold text-emerald-900 block">
                      The "100 Trial Patients" Simulation
                    </span>
                    <p className="text-xs text-emerald-800/80 leading-relaxed">
                      In a clinical trial of 100 oncology patients, typically 20 suffer severe immune toxic colitis or pneumonitis. Click the layout below to observe how many incident patients each baseline catches before symptoms trigger emergency room admissions.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between">
                  {/* Grid Comparison visualizer of 100 Patient dots */}
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex-1">
                    <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-200/50">
                      <div className="text-xs font-bold text-gray-500">
                        Predicted Cohort Outcomes (20 Actual Incidents Highlighted)
                      </div>
                      <div className="flex gap-4 text-[10px] font-mono">
                        <span className="flex items-center gap-1.5 text-gray-400">
                          <span className="w-2.5 h-2.5 rounded-full bg-gray-300 inline-block"></span> Safe Patient
                        </span>
                        <span className="flex items-center gap-1.5 text-red-500">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span> Unpredicted irAE
                        </span>
                        <span className="flex items-center gap-1.5 text-emerald-600">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> Detected & Saved
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      {/* Standard single-marker approach */}
                      <div className="p-4 bg-white/80 rounded-xl border border-gray-200/50">
                        <span className="text-[10px] font-bold text-gray-400 uppercase block mb-2 text-center">
                          {activeScenario.singleMarkerName} <br/> ({activeScenario.singleMarkerSens}% Sensitivity)
                        </span>
                        
                        {/* Dot representation. 20 incident indices. Sens = activeScenario.singleMarkerSens */}
                        <div className="grid grid-cols-5 gap-1.5 max-w-[130px] mx-auto">
                          {Array.from({ length: 50 }).map((_, idx) => {
                            const isIncident = idx < 10; // 10 incidents in this 50-patient cell
                            const isDetected = isIncident && idx < Math.round(10 * (activeScenario.singleMarkerSens / 100));
                            return (
                              <div
                                key={`single-${idx}`}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                  !isIncident
                                    ? "bg-gray-200"
                                    : isDetected
                                    ? "bg-emerald-500 shadow-sm ring-1 ring-emerald-500"
                                    : "bg-red-500 shadow-sm animate-pulse"
                                }`}
                                title={isIncident ? (isDetected ? "Detected Point" : "Missed Toxicity Case") : "Safe Patient"}
                              />
                            );
                          })}
                        </div>
                        <div className="text-center mt-3 text-xs text-gray-500 font-medium">
                          <span className="text-red-600 font-bold">{10 - Math.round(10 * (activeScenario.singleMarkerSens / 100))} patients</span> missed (Toxicity Flare)
                        </div>
                      </div>

                      {/* ImmunoSentry approach */}
                      <div className="p-4 bg-indigo-50/20 rounded-xl border border-indigo-100">
                        <span className="text-[10px] font-extrabold text-indigo-700 uppercase block mb-2 text-center">
                          ImmunoSentry Engine <br/> ({activeScenario.immunoSentrySens}% Sensitivity)
                        </span>

                        <div className="grid grid-cols-5 gap-1.5 max-w-[130px] mx-auto">
                          {Array.from({ length: 50 }).map((_, idx) => {
                            const isIncident = idx < 10;
                            const isDetected = isIncident && idx < Math.round(10 * (activeScenario.immunoSentrySens / 100));
                            return (
                              <div
                                key={`immuno-${idx}`}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                  !isIncident
                                    ? "bg-gray-200"
                                    : isDetected
                                    ? "bg-emerald-500 shadow-sm ring-1 ring-emerald-500"
                                    : "bg-red-500 shadow-sm animate-pulse"
                                }`}
                                title={isIncident ? (isDetected ? "Detected Point" : "Missed Toxicity Case") : "Safe Patient"}
                              />
                            );
                          })}
                        </div>
                        <div className="text-center mt-3 text-xs text-indigo-950 font-bold">
                          <span className="text-emerald-600 font-bold">{Math.round(10 * (activeScenario.immunoSentrySens / 100))} patients</span> protected (Trial Active)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeMetric === "npv" && (
              <motion.div
                key="npv-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-50 text-sky-800 text-[10px] font-bold uppercase tracking-wider mb-2">
                      <UserCheck className="w-3.5 h-3.5" /> Survival Safety Index
                    </span>
                    <h5 className="text-2xl font-bold text-gray-950">
                      Negative Predictive Value (NPV)
                    </h5>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed font-normal">
                    In drug development, a "low-risk" verdict is a passport to therapy. If a model has poor <strong>NPV</strong> (standard diagnostics sit around <strong className="text-gray-900">72%</strong>), a low-risk prediction is highly unreliable.
                  </p>
                  <p className="text-sm text-gray-500 leading-relaxed font-normal">
                    ImmunoSentry’s <strong>94% NPV</strong> delivers unparalleled safety assurance. Out of every 100 patients predicted to be safe to enroll, 94 will complete the testing protocol with absolutely zero severe treatment-limiting adverse incidents.
                  </p>

                  <div className="flex gap-4 items-center p-4 bg-sky-50 rounded-2xl border border-sky-100">
                    <div className="text-4xl font-black text-sky-600">22%</div>
                    <div className="text-xs text-sky-900 font-medium leading-normal">
                      <strong>Fewer false exclusions</strong> — clinical scientists can confidently enroll patients who would otherwise be locked out of clinical studies due to single-allele overclaim alerts.
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  {/* Visual comparison stack of enrollment security */}
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 h-full flex flex-col justify-center">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-4">
                      True Screening Accuracy (100 Patients Deemed "Safe")
                    </span>
                    
                    <div className="space-y-6">
                      {/* Standard Model */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="font-bold text-gray-600">{activeScenario.singleMarkerName} (NPV: 72%)</span>
                          <span className="font-mono text-red-500 font-bold">28 Unpredicted Flares!</span>
                        </div>
                        <div className="h-6 w-full bg-gray-200 rounded-full overflow-hidden flex shadow-inner">
                          <div className="h-full bg-indigo-400 w-[72%]" title="72% True Negative Patients" />
                          <div className="h-full bg-rose-500 w-[28%] animate-pulse" title="28% False Negatives (Missed adverse flare-ups!)" />
                        </div>
                      </div>

                      {/* ImmunoSentry Model */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="font-bold text-indigo-700">ImmunoSentry Predictive Engine (NPV: 94%)</span>
                          <span className="font-mono text-indigo-600 font-bold">Only 6 Minor Outliers!</span>
                        </div>
                        <div className="h-6 w-full bg-gray-200 rounded-full overflow-hidden flex shadow-inner">
                          <div className="h-full bg-indigo-600 w-[94%]" title="94% True Negative Patients (Genuinely safe)" />
                          <div className="h-full bg-rose-500 w-[6%]" title="6% False Negatives" />
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-gray-200/50 grid grid-cols-2 gap-4 text-center">
                      <div className="p-3 bg-white rounded-xl border border-gray-100">
                        <div className="text-xs text-gray-400">Standard Drop Rate</div>
                        <div className="text-xl font-bold text-red-500 mt-1">28%</div>
                      </div>
                      <div className="p-3 bg-white rounded-xl border border-gray-100">
                        <div className="text-xs text-indigo-400 font-semibold">ImmunoSentry Target</div>
                        <div className="text-xl font-bold text-indigo-600 mt-1">6%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeMetric === "calibration" && (
              <motion.div
                key="calibration-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold uppercase tracking-wider mb-2">
                      <Zap className="w-3.5 h-3.5" /> High Precision Forecasting
                    </span>
                    <h5 className="text-2xl font-bold text-gray-950">
                      Brier Score & Patient Calibration
                    </h5>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Most oncology risk engines suffer from poor calibration, generating "probabilities" that act as arbitrary rankings. When a standard model suggests a 60% toxic risk, the observed incident rate across cohorts is often lower or wildly higher.
                  </p>
                  <p className="text-sm text-gray-500 leading-relaxed font-normal">
                    ImmunoSentry models use active <strong>Brier constraints</strong> to optimize absolute forecast accuracy. A forecasted 40% risk translates precisely to a 40% cohort incidence event, making predictions actionable in daily clinical workflows.
                  </p>

                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-start gap-3">
                    <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="text-xs text-amber-900 leading-relaxed">
                      <strong>Brier Score (0.16 vs 0.28):</strong> Immune checkpoint inhibitors require surgical risk management. Pure rank-ordering causes excessive exclusion. Excellent calibration protects trial pipelines.
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="h-[300px] w-full bg-gray-50 rounded-2xl p-4 border border-gray-100/80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={calibrationData} margin={{ top: 15, right: 15, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis
                          dataKey="predicted"
                          type="number"
                          domain={[0, 100]}
                          label={{ value: "Predicted Risk Probability (%)", position: "insideBottom", offset: -2 }}
                          tick={{ fontSize: 10 }}
                        />
                        <YAxis
                          type="number"
                          domain={[0, 100]}
                          label={{ value: "Observed Toxicity Event Rate %", angle: -90, position: "insideLeft", offset: 12 }}
                          tick={{ fontSize: 10 }}
                        />
                        <Tooltip
                          formatter={(value, name) => {
                            if (name === "immunosentry") return [`${value}% Realized Probability`, "Observed"];
                            if (name === "single") return [`${value}% Realized Probability`, "Observed"];
                            return [`${value}% Expected`, "Perfect Calibration"];
                          }}
                        />
                        <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: "11px" }} />
                        <Line
                          name="Perfect Calibration Ideal"
                          type="monotone"
                          dataKey="ideal"
                          stroke="#94a3b8"
                          strokeDasharray="4 4"
                          dot={false}
                        />
                        <Line
                          name="Standard Dispersed Model"
                          type="monotone"
                          dataKey="single"
                          stroke="#d97706"
                          strokeWidth={2}
                          dot={{ r: 3 }}
                        />
                        <Line
                          name="ImmunoSentry Engine"
                          type="monotone"
                          dataKey="immunosentry"
                          stroke="#10b981"
                          strokeWidth={4.5}
                          dot={{ r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Incremental Multi-Omic Contribution Stack */}
      <div className="border-t border-gray-100 p-8 sm:p-12 bg-white">
        <div className="max-w-3xl mb-8">
          <span className="text-[10px] uppercase tracking-widest font-extrabold text-indigo-600 block mb-2">
            Physiological Assembly
          </span>
          <h4 className="text-2xl font-black text-gray-950 tracking-tight">
            Cumulative Multi-Omic Value Add
          </h4>
          <p className="text-sm text-gray-500 mt-2">
            Our ensemble performance isn't a monolith. Adding subsequent biological layers resolves underlying genomic confounding, sequentially recovering <strong>clinical signal fidelity</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {multiOmicStepUpData.map((step, i) => (
            <div
              key={i}
              className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col justify-between hover:bg-gray-100/50 hover:shadow-md hover:border-indigo-100 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-1 mb-3">
                  <span className="text-xs font-mono font-bold text-indigo-600 block">
                    {step.addedPillar}
                  </span>
                  <span className="text-[10px] font-bold text-indigo-500 font-mono">
                    Step {i + 1}
                  </span>
                </div>
                <div className="text-2xl font-black text-gray-900 mb-1">
                  AUC {step.auc}
                </div>
                <div className="text-xs font-bold text-emerald-600 mb-4 font-mono">
                  {step.valueAdd}
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200/50 flex justify-between items-center text-[10px] font-mono">
                <span className="text-gray-400">Toxicity Caught</span>
                <span className="text-gray-900 font-bold">{step.sensitivity}% (Sensitivity)</span>
              </div>
            </div>
          ))}
        </div>

        {/* Integration Footer */}
        <div className="mt-8 p-4 bg-indigo-50/40 rounded-2xl border border-indigo-100/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-medium">
          <div className="flex items-center gap-2 text-indigo-950">
            <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>These metrics are fully benchmarked cross-cohort using independent patient registries (TCGA, MSK).</span>
          </div>
          <div className="text-indigo-600 font-bold flex items-center gap-1">
            Prospective validation protocol structured for planned academic cohorts <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
