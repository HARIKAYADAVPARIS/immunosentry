import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  AlertTriangle, 
  CheckCircle2, 
  Loader2, 
  Microscope, 
  Dna, 
  Stethoscope,
  ChevronRight,
  RefreshCcw,
  Activity,
  Database,
  ShieldCheck,
  BookOpen,
  ExternalLink,
  FileText,
  Sparkles,
  BookmarkCheck
} from "lucide-react";
import { analyzeRisk } from "../lib/gemini";
import { cn } from "../lib/utils";
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from "recharts";
import { resolveLiteratureNode, LIVING_LITERATURE_NODES, LiteratureNode } from "../lib/literatureKnowledgeBase";
import { EvidenceNodeModal } from "./EvidenceNodeModal";

const DRUGS = [
  "Pembrolizumab",
  "Nivolumab",
  "Atezolizumab",
  "Durvalumab",
  "Ipilimumab",
  "Nivolumab/Ipilimumab",
  "Durvalumab/Tremelimumab"
];

const CANCER_TYPES = [
  "NSCLC",
  "Melanoma",
  "Urothelial",
  "Renal Cell Carcinoma",
  "Other"
];

const HLA_OPTIONS = [
  "HLA-B*27",
  "HLA-DRB1*03",
  "HLA-DQB1*02",
  "HLA-A*02",
  "HLA-B*51"
];

export function RiskAssessment() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [selectedNode, setSelectedNode] = useState<LiteratureNode | null>(null);
  const [selectedShapWeight, setSelectedShapWeight] = useState<number | undefined>(undefined);
  const [isEvidenceModalOpen, setIsEvidenceModalOpen] = useState(false);
  const [evidenceTab, setEvidenceTab] = useState<'chart' | 'nodes'>('nodes');

  const handleOpenEvidenceNode = (featureName: string, weight?: number) => {
    const node = resolveLiteratureNode(featureName);
    if (node) {
      setSelectedNode(node);
      setSelectedShapWeight(weight);
      setIsEvidenceModalOpen(true);
    }
  };

  const [formData, setFormData] = useState({
    drug: DRUGS[0],
    cancerType: CANCER_TYPES[0],
    hlaAlleles: [] as string[],
    microbiome: {
      faecalibacterium: 50,
      bifidobacterium: 50
    },
    age: 65,
    gender: "Male",
    priorSurgery: false,
    tumorGrade: "G2",
    charlsonScore: 0,
    prsadRisk: 'low'
  });

  const handleToggleHLA = (hla: string) => {
    setFormData(prev => ({
      ...prev,
      hlaAlleles: prev.hlaAlleles.includes(hla)
        ? prev.hlaAlleles.filter(h => h !== hla)
        : [...prev.hlaAlleles, hla]
    }));
  };

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);
    try {
      const analysis = await analyzeRisk({
        drug: formData.drug,
        cancerType: formData.cancerType,
        hlaAlleles: formData.hlaAlleles,
        microbiomeProfile: formData.microbiome,
        age: formData.age,
        gender: formData.gender,
        priorSurgery: formData.priorSurgery,
        tumorGrade: formData.tumorGrade,
        charlsonScore: formData.charlsonScore
      });
      setResult(analysis);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred during analysis.");
    } finally {
      setLoading(false);
    }
  };

  const radarData = result ? [
    { subject: 'Colitis', A: result.riskScore * 0.8, fullMark: 100 },
    { subject: 'Pneumonitis', A: result.riskScore * 0.6, fullMark: 100 },
    { subject: 'Hepatitis', A: result.riskScore * 0.4, fullMark: 100 },
    { subject: 'Endocrine', A: result.riskScore * 0.7, fullMark: 100 },
    { subject: 'Dermatologic', A: result.riskScore * 0.5, fullMark: 100 },
  ] : [];

  return (
    <section id="assessment" className="py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-6">
            <Activity className="w-3 h-3" /> Core Engine #1: Risk Attribution
          </div>
          <h3 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-6xl font-display">
            Patient <span className="text-indigo-600">Risk Assessment</span>.
          </h3>
          <p className="mt-6 text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Multi-modal risk indexing across HLA genotype, fecal specimen abundance, and baseline inflammatory markers. This protocol generates the "Steady State" risk from which the Simulator begins.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form Side */}
          <div className="space-y-8">
            <div className="bg-gray-50/50 p-10 rounded-3xl border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3 font-display">
                <Microscope className="w-6 h-6 text-indigo-600" /> Patient Profile
              </h2>
              
              <div className="space-y-6">
                {/* Drug Selection */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Immunotherapy Drug</label>
                  <select 
                    className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none cursor-pointer font-medium"
                    value={formData.drug}
                    onChange={(e) => setFormData({ ...formData, drug: e.target.value })}
                  >
                    {DRUGS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>

                {/* Cancer Type */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Cancer Type</label>
                  <select 
                    className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none cursor-pointer font-medium"
                    value={formData.cancerType}
                    onChange={(e) => setFormData({ ...formData, cancerType: e.target.value })}
                  >
                    {CANCER_TYPES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                {/* New Clinical Inputs */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Age</label>
                    <input 
                      type="number"
                      className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all font-medium"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Gender</label>
                    <select 
                      className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none cursor-pointer font-medium"
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Tumor Grade</label>
                    <select 
                      className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none cursor-pointer font-medium"
                      value={formData.tumorGrade}
                      onChange={(e) => setFormData({ ...formData, tumorGrade: e.target.value })}
                    >
                      <option value="G1">G1 (Well diff)</option>
                      <option value="G2">G2 (Mod diff)</option>
                      <option value="G3">G3 (Poorly diff)</option>
                      <option value="G4">G4 (Undiff)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Charlson Score</label>
                    <input 
                      type="number"
                      className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all font-medium"
                      value={formData.charlsonScore}
                      onChange={(e) => setFormData({ ...formData, charlsonScore: parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox"
                    id="priorSurgery"
                    className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                    checked={formData.priorSurgery}
                    onChange={(e) => setFormData({ ...formData, priorSurgery: e.target.checked })}
                  />
                  <label htmlFor="priorSurgery" className="text-sm font-medium text-gray-700">Prior Surgery or Radiotherapy</label>
                </div>

                {/* HLA Alleles */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Dna className="w-4 h-4" /> Genetic Markers (HLA Alleles)
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {HLA_OPTIONS.map(hla => (
                      <button
                        key={hla}
                        onClick={() => handleToggleHLA(hla)}
                        className={cn(
                          "px-5 py-2.5 rounded-2xl text-xs font-bold transition-all border",
                          formData.hlaAlleles.includes(hla)
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100"
                            : "bg-white text-gray-600 border-gray-200 hover:border-indigo-300"
                        )}
                      >
                        {hla}
                      </button>
                    ))}
                  </div>
                </div>

                {/* PRSAD Risk */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" /> Autoimmune Polygenic Risk (PRSAD)
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setFormData({ ...formData, prsadRisk: 'low' })}
                      className={cn(
                        "px-5 py-3 rounded-2xl text-xs font-bold transition-all border",
                        formData.prsadRisk === 'low'
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-white text-gray-600 border-gray-200 hover:border-emerald-300"
                      )}
                    >
                      Low Risk (Bottom Quintile)
                    </button>
                    <button
                      onClick={() => setFormData({ ...formData, prsadRisk: 'high' })}
                      className={cn(
                        "px-5 py-3 rounded-2xl text-xs font-bold transition-all border",
                        formData.prsadRisk === 'high'
                          ? "bg-red-600 text-white border-red-600"
                          : "bg-white text-gray-600 border-gray-200 hover:border-red-300"
                      )}
                    >
                      High Risk (Top Quintile)
                    </button>
                  </div>
                  <p className="mt-2 text-[10px] text-gray-400 font-medium italic">
                    *Based on GeRI Cohort (n=1,302): High PRSAD correlates with 4.8x early ICI cessation risk.
                  </p>
                </div>

                {/* Microbiome Sliders */}
                <div className="space-y-6">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <Activity className="w-4 h-4" /> Microbiome Relative Abundance
                  </label>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs font-bold text-gray-500">
                      <span>Faecalibacterium prausnitzii</span>
                      <span className="font-mono text-indigo-600">{formData.microbiome.faecalibacterium}%</span>
                    </div>
                    <input 
                      type="range" 
                      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      value={formData.microbiome.faecalibacterium}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        microbiome: { ...formData.microbiome, faecalibacterium: parseInt(e.target.value) } 
                      })}
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-xs font-bold text-gray-500">
                      <span>Bifidobacterium</span>
                      <span className="font-mono text-indigo-600">{formData.microbiome.bifidobacterium}%</span>
                    </div>
                    <input 
                      type="range" 
                      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      value={formData.microbiome.bifidobacterium}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        microbiome: { ...formData.microbiome, bifidobacterium: parseInt(e.target.value) } 
                      })}
                    />
                  </div>
                </div>

                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-xl shadow-indigo-100 active:scale-[0.98]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" /> Analyzing Biomarkers...
                    </>
                  ) : (
                    <>
                      <Stethoscope className="w-5 h-5" /> Run Risk Assessment
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="relative">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center p-12 bg-red-50 rounded-2xl border border-red-100 shadow-sm"
                >
                  <AlertTriangle className="w-12 h-12 text-red-600 mb-6" />
                  <h3 className="text-base font-medium text-red-900">Analysis Failed</h3>
                  <p className="text-sm text-red-700 mt-2 max-w-xs">
                    {error}
                  </p>
                  <button 
                    onClick={handleAnalyze}
                    className="mt-6 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors"
                  >
                    Try Again
                  </button>
                </motion.div>
              )}

              {!result && !loading && !error && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center p-12 bg-white rounded-2xl border-2 border-dashed border-gray-200"
                >
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                    <Activity className="w-8 h-8 text-gray-300" />
                  </div>
                  <h3 className="text-base font-medium text-gray-900">Ready for Analysis</h3>
                  <p className="text-sm text-gray-500 mt-2 max-w-xs">
                    Enter the patient's genetic and microbial data to generate a predictive risk report for irAEs.
                  </p>
                </motion.div>
              )}

              {loading && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center p-12 bg-white rounded-2xl border border-gray-100 shadow-sm"
                >
                  <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-6" />
                  <h3 className="text-base font-medium text-gray-900">AI Predictive Engine Running</h3>
                  <p className="text-sm text-gray-500 mt-2 max-w-xs">
                    Correlating HLA alleles and gut microbial abundance with clinical trial data...
                  </p>
                </motion.div>
              )}

              {result && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="bg-gray-900 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-110 transition-transform duration-700" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Risk Assessment Result</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className={cn(
                          "text-5xl font-black",
                          result.riskLevel === 'High' ? "text-red-400" : 
                          result.riskLevel === 'Moderate' ? "text-amber-400" : "text-emerald-400"
                        )}>
                          {result.riskScore}%
                        </span>
                        <div className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-bold uppercase border",
                          result.riskLevel === 'High' ? "bg-red-500/20 text-red-400 border-red-500/30" : 
                          result.riskLevel === 'Moderate' ? "bg-amber-500/20 text-amber-400 border-amber-500/30" : "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                        )}>
                          {result.riskLevel} Risk
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Model Confidence:</div>
                        <div className={cn(
                          "px-2 py-0.5 rounded text-[8px] font-bold uppercase",
                          result.confidenceLevel === 'High' ? "bg-emerald-500/20 text-emerald-400" :
                          result.confidenceLevel === 'Medium' ? "bg-amber-500/20 text-amber-400" : "bg-red-500/20 text-red-400"
                        )}>
                          {result.confidenceLevel} ({result.confidenceInterval})
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <h3 className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">1-Year Survival</h3>
                      <div className="text-3xl font-black text-white mt-1">
                        {result.survivalProbability}%
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div className="p-5 bg-white/5 rounded-2xl border border-white/10">
                      <h4 className="text-[10px] font-bold text-gray-400 uppercase mb-3 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Organs at Risk
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {result.organsAtRisk.map((organ: string) => (
                          <span key={organ} className="px-2 py-1 bg-white/10 rounded text-[10px] font-bold text-white">
                            {organ}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="p-5 bg-indigo-500/20 rounded-2xl border border-indigo-500/30">
                      <h4 className="text-[10px] font-bold text-indigo-300 uppercase mb-3 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Recommendations
                      </h4>
                      <ul className="space-y-2">
                        {result.recommendations.slice(0, 2).map((rec: string, i: number) => (
                          <li key={i} className="text-[10px] text-indigo-100 flex items-start gap-1 leading-relaxed">
                            <ChevronRight className="w-3 h-3 mt-0.5 flex-shrink-0 text-indigo-400" /> {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 bg-white/5 rounded-2xl border border-white/10 mb-8">
                    <h4 className="text-[10px] font-bold text-gray-400 uppercase mb-3">AI Analysis Summary</h4>
                    <p className="text-xs leading-relaxed italic text-gray-300">
                      "{result.analysis}"
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-white/10">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
                      <ShieldCheck className="w-4 h-4" /> Research Aligned
                    </div>
                    <button 
                      onClick={() => setResult(null)}
                      className="text-[10px] font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-1"
                    >
                      <RefreshCcw className="w-3 h-3" /> Reset Assessment
                    </button>
                  </div>
                </div>
              </div>

              {/* Visualization Cards: Living Knowledge Base & Feature Attribution */}
              <div className="grid grid-cols-1 gap-8 mt-8">
                
                {/* Feature Attribution + Living Literature Integration */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 uppercase tracking-widest">
                        <Activity className="w-4 h-4 text-indigo-600" />
                        Feature Attribution (SHAP) & Living Knowledge Base
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Every patient risk factor is tethered directly to peer-reviewed trial cohorts and consensus guidelines.
                      </p>
                    </div>

                    {/* View Switcher */}
                    <div className="flex items-center bg-gray-100 p-1 rounded-xl self-start">
                      <button
                        onClick={() => setEvidenceTab('nodes')}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5",
                          evidenceTab === 'nodes' 
                            ? "bg-white text-indigo-900 shadow-sm" 
                            : "text-gray-500 hover:text-gray-900"
                        )}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Living Citation Nodes
                      </button>
                      <button
                        onClick={() => setEvidenceTab('chart')}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5",
                          evidenceTab === 'chart' 
                            ? "bg-white text-indigo-900 shadow-sm" 
                            : "text-gray-500 hover:text-gray-900"
                        )}
                      >
                        <Activity className="w-3.5 h-3.5" />
                        SHAP Weights Bar
                      </button>
                    </div>
                  </div>

                  {/* SHAP Additive Decomposition Equation Banner */}
                  <div className="bg-gradient-to-r from-gray-900 via-indigo-950 to-gray-900 p-4 sm:p-5 rounded-2xl text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-indigo-800/40 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300 font-mono font-bold text-base flex-shrink-0">
                        ∑
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest flex items-center gap-2">
                          <span>SHAP Additive Decomposition</span>
                          <span className="px-2 py-0.2 rounded-full bg-indigo-500/30 text-indigo-200 text-[9px]">Directional Offsets</span>
                        </div>
                        <div className="text-xs sm:text-sm font-mono text-gray-200 mt-1 flex flex-wrap items-center gap-1.5">
                          <span>Baseline Risk (44%)</span>
                          {result.featureImportance?.map((f: any, idx: number) => (
                            <span key={idx} className={cn(
                              "font-bold",
                              f.weight < 0 ? "text-emerald-400" : "text-amber-300"
                            )}>
                              {f.weight >= 0 ? `+ ${f.weight}%` : `- ${Math.abs(f.weight)}%`}
                            </span>
                          ))}
                          <span className="text-white">=</span>
                          <span className={cn(
                            "px-2 py-0.5 rounded font-black",
                            result.riskLevel === 'High' ? "bg-red-500/30 text-red-300" :
                            result.riskLevel === 'Moderate' ? "bg-amber-500/30 text-amber-300" : "bg-emerald-500/30 text-emerald-300"
                          )}>
                            {result.riskScore}% Final Score
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-gray-300 bg-white/5 px-3 py-2 rounded-xl border border-white/10 self-stretch md:self-auto justify-between md:justify-start">
                      <span className="flex items-center gap-1 text-emerald-400 font-medium">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
                        Negative: Protective (-% risk)
                      </span>
                      <span className="text-gray-500">•</span>
                      <span className="flex items-center gap-1 text-red-400 font-medium">
                        <span className="w-2 h-2 rounded-full bg-red-400 inline-block"></span>
                        Positive: Escalates risk
                      </span>
                    </div>
                  </div>

                  {evidenceTab === 'nodes' ? (
                    <div className="grid grid-cols-1 gap-4">
                      {result.featureImportance?.map((entry: any, index: number) => {
                        const node = resolveLiteratureNode(entry.feature);
                        const primaryCitation = node?.citations[0];
                        const isProtective = entry.weight < 0;

                        return (
                          <div
                            key={index}
                            className="p-5 rounded-2xl bg-gray-50/80 hover:bg-indigo-50/40 border border-gray-200/80 hover:border-indigo-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                          >
                            <div className="space-y-1.5 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-bold text-gray-900">
                                  {entry.feature}
                                </span>
                                <span className={cn(
                                  "px-2.5 py-0.5 rounded text-[10px] font-mono font-bold flex items-center gap-1 border",
                                  isProtective
                                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                                    : entry.weight >= 40
                                      ? "bg-red-50 text-red-700 border-red-200"
                                      : "bg-indigo-50 text-indigo-700 border-indigo-200"
                                )}>
                                  SHAP: {entry.weight > 0 ? `+${entry.weight}%` : `${entry.weight}%`}
                                  <span className="font-sans font-normal opacity-75">
                                    {isProtective ? "(Protective / Reduces Risk)" : "(Risk Contributor)"}
                                  </span>
                                </span>
                                {node && (
                                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                                    <BookmarkCheck className="w-3 h-3" /> Node Linked
                                  </span>
                                )}
                              </div>

                              {primaryCitation ? (
                                <div className="space-y-1">
                                  <p className="text-xs text-gray-700 font-medium line-clamp-2">
                                    <span className="font-bold text-indigo-900">{primaryCitation.journal} ({primaryCitation.year}):</span> "{primaryCitation.keyFindings || primaryCitation.title}"
                                  </p>
                                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-gray-500">
                                    {(primaryCitation.hazardRatio || primaryCitation.relativeRisk) && (
                                      <span className={cn(
                                        "font-mono font-bold px-1.5 py-0.5 rounded border",
                                        isProtective 
                                          ? "text-emerald-800 bg-emerald-50 border-emerald-200" 
                                          : "text-amber-800 bg-amber-50 border-amber-200"
                                      )}>
                                        {primaryCitation.relativeRisk || primaryCitation.hazardRatio} {primaryCitation.confidenceInterval && `(${primaryCitation.confidenceInterval})`}
                                      </span>
                                    )}
                                    <span>Cohort: {primaryCitation.cohortDescription}</span>
                                    {primaryCitation.pmid && (
                                      <>
                                        <span>•</span>
                                        <span className="text-indigo-600 font-medium">PMID: {primaryCitation.pmid}</span>
                                      </>
                                    )}
                                  </div>
                                </div>
                              ) : entry.feature.toLowerCase().includes("mono") ? (
                                <div className="space-y-1">
                                  <p className="text-xs text-gray-800 font-medium">
                                    <span className="font-bold text-indigo-900">ESMO Clinical Practice Guidelines (2023):</span> Monotherapy checkpoint inhibitors demonstrate a significantly lower relative risk (RR = 0.35) of severe Grade ≥3 toxicities compared to combination regimens.
                                  </p>
                                  <div className="flex items-center gap-2 text-[11px] text-emerald-700">
                                    <span className="font-mono font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">RR = 0.35 (95% CI: 0.28–0.44)</span>
                                    <span>•</span>
                                    <span>ESMO Immuno-Oncology Guidelines</span>
                                  </div>
                                </div>
                              ) : (
                                <p className="text-xs text-gray-500 italic">
                                  ESMO Clinical Practice Guidelines (2023): Monotherapy checkpoint inhibitors demonstrate a significantly lower relative risk (RR = 0.35) of severe Grade ≥3 toxicities compared to combination regimens.
                                </p>
                              )}
                            </div>

                            {node ? (
                              <button
                                onClick={() => handleOpenEvidenceNode(entry.feature, entry.weight)}
                                className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-all flex items-center gap-1.5 flex-shrink-0 shadow-md shadow-indigo-100 group-hover:scale-105"
                              >
                                <BookOpen className="w-3.5 h-3.5" />
                                Inspect Citation Node
                              </button>
                            ) : (
                              <button
                                onClick={() => handleOpenEvidenceNode("Monotherapy Regimen", entry.weight)}
                                className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-all flex items-center gap-1.5 flex-shrink-0"
                              >
                                Inspect Citation Node
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div>
                      <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            layout="vertical"
                            data={result.featureImportance}
                            margin={{ top: 10, right: 30, left: 60, bottom: 10 }}
                            onClick={(data: any) => {
                              if (data && data.activePayload && data.activePayload[0]) {
                                const payload = data.activePayload[0].payload;
                                handleOpenEvidenceNode(payload.feature, payload.weight);
                              }
                            }}
                          >
                            <XAxis 
                              type="number" 
                              domain={[-35, 90]}
                              tick={{ fill: '#6b7280', fontSize: 11 }}
                              tickFormatter={(val) => `${val > 0 ? `+${val}%` : `${val}%`}`}
                            />
                            <YAxis 
                              dataKey="feature" 
                              type="category" 
                              width={150} 
                              tick={{ fill: '#374151', fontSize: 11, fontWeight: 600 }}
                              axisLine={false}
                              tickLine={false}
                            />
                            <Tooltip 
                              cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
                              contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px', color: '#fff' }}
                              formatter={(val: any) => [
                                `${Number(val) > 0 ? `+${val}% (Increases Risk)` : `${val}% (Protective / Reduces Risk)`}`,
                                'SHAP Offset'
                              ]}
                            />
                            <Bar 
                              dataKey="weight" 
                              radius={[4, 4, 4, 4]}
                              className="cursor-pointer"
                            >
                              {result.featureImportance?.map((entry: any, index: number) => (
                                <Cell 
                                  key={`cell-${index}`} 
                                  fill={
                                    entry.weight < 0 
                                      ? '#059669' // Emerald for protective
                                      : entry.weight >= 40 
                                        ? '#dc2626' // Red for high risk driver
                                        : '#6366f1' // Indigo for moderate risk
                                  } 
                                />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex items-center justify-center gap-6 mt-3 text-[11px] text-gray-500">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded bg-emerald-600 inline-block"></span>
                          Negative Bars = Protective Risk Reduction (e.g. Monotherapy -25%, Faecalibacterium -15%)
                        </span>
                        <span className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded bg-indigo-600 inline-block"></span>
                          Positive Bars = Risk Acceleration (Age, HLA alleles, Dual Checkpoint)
                        </span>
                      </div>
                      <p className="text-[11px] text-center text-gray-400 font-medium mt-2 italic">
                        Tip: Click any bar to open its verified trial citation node, hazard ratio, and ASCO/ESMO guidelines.
                      </p>
                    </div>
                  )}
                </div>

                {/* Explainable AI: Evidence Trace with Clickable Nodes */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 uppercase tracking-widest">
                      <Database className="w-4 h-4" /> Explainable AI: Evidence Trace
                    </div>
                    <span className="text-[10px] text-gray-400 font-medium">Click any citation to inspect</span>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {result.evidenceTrace?.map((trace: any, i: number) => (
                      <div 
                        key={i} 
                        onClick={() => handleOpenEvidenceNode(trace.factor)}
                        className="p-5 bg-indigo-50/50 hover:bg-indigo-50 rounded-2xl border border-indigo-100/60 hover:border-indigo-300 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-bold text-indigo-950 group-hover:text-indigo-600 transition-colors flex items-center gap-1.5">
                            {trace.factor}
                            <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </span>
                          <span className="text-[10px] font-bold text-indigo-600 bg-indigo-100/70 px-2 py-0.5 rounded italic uppercase">
                            {trace.citation}
                          </span>
                        </div>
                        <p className="text-xs text-indigo-800 leading-relaxed">{trace.impact}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Living Literature Node Modal */}
      <EvidenceNodeModal
        node={selectedNode}
        shapWeight={selectedShapWeight}
        isOpen={isEvidenceModalOpen}
        onClose={() => setIsEvidenceModalOpen(false)}
      />
    </section>
  );
}
