import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  Target, 
  Map, 
  Lock, 
  Users, 
  Globe, 
  Scale, 
  Zap, 
  ArrowLeft,
  ArrowRight,
  Database,
  Search,
  Cpu,
  Microscope,
  Linkedin,
  Instagram,
  TrendingUp,
  BarChart,
  Briefcase,
  Clock,
  Layout,
  ChevronLeft,
  ChevronRight,
  Award,
  AlertTriangle,
  Coins,
  Handshake,
  Mail,
  FileText
} from "lucide-react";
import { Link } from "react-router-dom";

export function StrategyRoadmap() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Cover",
      slideTitle: "ImmunoSentry",
      subtitle: "Predictive Safety Stratification Layer for Immunotherapy Trials",
      content: (
        <div className="flex flex-col justify-between h-full text-white relative">
          <div className="absolute -right-16 -top-16 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="mt-8">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-widest font-mono">
              Biopharma Pilot Architecture · 2026–2027
            </span>
            <h2 className="text-5xl sm:text-7xl font-black mt-8 tracking-tight font-display text-white">
              ImmunoSentry
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-emerald-500 to-indigo-500 mt-6 rounded-full" />
            <p className="text-xl sm:text-2xl text-gray-300 mt-6 leading-relaxed max-w-2xl font-light">
              Predictive Safety Stratification Layer for Immunotherapy Trials
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-white/10 pt-8 mt-12">
            <div>
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest font-mono">Presenters</div>
              <div className="mt-2 space-y-2">
                <div>
                  <p className="text-sm font-bold text-white">Harika Yadav</p>
                  <p className="text-xs text-gray-400">Oncology Pharmacology Lead</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Krrishi Yadav</p>
                  <p className="text-xs text-gray-400">Federated Machine Learning Engine Lead</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-end">
              <div className="text-xs font-bold text-indigo-300 uppercase tracking-widest font-mono">Proposed Partnership Track</div>
              <p className="text-sm text-gray-300 mt-2 font-medium">Retrospective Biopharma &amp; Academic Validation</p>
              <p className="text-xs text-gray-500 mt-1">Paris-Saclay Oncology Ecosystem · Paris, France</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "The Dilemma",
      slideTitle: "The Challenge in Immunotherapy Development",
      subtitle: "Toxicity remains a major bottleneck in immunotherapy clinical pipelines.",
      content: (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
          <div className="space-y-6 text-white">
            <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-xs font-bold uppercase tracking-widest font-mono">
              The Challenge
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display text-white">
              Toxicity is still a major bottleneck in immunotherapy development
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              While Immune Checkpoint Inhibitors (ICIs) deliver revolutionary clinical efficacy, severe and unpredicted immune-related Adverse Events (irAEs) present severe risks.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center justify-center text-red-400 shrink-0 mt-0.5">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Trial Attrition & Dropouts</h4>
                  <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                    Up to 35% of patients in advanced cohorts suffer severe high-grade toxicities, compromising critical efficacy endpoints.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center justify-center text-red-400 shrink-0 mt-0.5">
                  <Coins className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Severe Financial Attrition</h4>
                  <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                    A single high-grade patient dropout in Phase III trials costs sponsors an average of €45,000+ in lost resources and timeline delays.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6 flex flex-col justify-center h-full">
            <div className="border-l-4 border-red-500 pl-4 py-2">
              <div className="text-xs font-bold text-red-400 uppercase tracking-widest font-mono">CRITICAL INSIGHT</div>
              <p className="text-lg font-bold text-white mt-1 leading-snug">
                "40%+ of Phase III failures are driven by safety endpoint breaches rather than a lack of biological efficacy."
              </p>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-xs text-gray-300 leading-relaxed">
                Trials currently enroll candidates with zero baseline pre-screening for immunological hyper-activation, leading to avoidable clinical failures.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "Scientific Bedrock",
      slideTitle: "Underpinned by ESMO TAT 2025 Evidence",
      subtitle: "Retrospective clinical data supports predictive feasibility.",
      content: (
        <div className="space-y-8 text-white h-full">
          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-widest font-mono">
              Scientific Foundation
            </span>
            <h3 className="text-3xl font-extrabold tracking-tight font-display text-white">
              Clinical Feasibility of ML-Based Prediction
            </h3>
            <p className="text-sm text-gray-400 max-w-3xl leading-relaxed">
              Retrospective studies presented at ESMO TAT 2025 support the feasibility of ML-based irAE and survival prediction. Advanced models identify complex interactions between clinical history, germline genomics, and microbiome diversity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400 mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">CatBoost Classifier</h4>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                Our decision-tree engine handles multi-modal categorical variables seamlessly, eliminating complex data imputation overhead.
              </p>
            </div>
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400 mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">0.84 Cross-Cohort AUC</h4>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                Audited ROC-AUC across harmonized TCGA-SKCM (0.84), MSK NSCLC (0.81), and Melanoma (0.79) checkpoint inhibitor cohorts.
              </p>
            </div>
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center text-amber-400 mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">0.16 Brier Calibration</h4>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                Well-calibrated probability outputs paired with directional SHAP Evidence Traces flagging Grade 3/4 irAEs prior to onset.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "Cost-Aware Screening",
      slideTitle: "Re-Engineering the Trial Pipeline",
      subtitle: "A progressive, cost-aware protocol for safer clinical enrollment.",
      content: (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full text-white">
          <div className="lg:col-span-5 space-y-6">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-widest font-mono">
              The Innovation
            </span>
            <h3 className="text-3xl font-extrabold tracking-tight font-display text-white">
              Cost-Aware Exploratory Screening
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Instead of running capital-heavy multi-omic sequencing on 100% of candidates at a cost of €1,500/patient, ImmunoSentry deploys a progressive, cost-optimized screening gantry.
            </p>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-3">
              <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-400">
                <Zap className="w-4 h-4" />
              </div>
              <span className="text-xs text-gray-300">Reduces average pre-enrollment assay costs from €1,500 to €200</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl flex gap-4 items-center">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center font-bold text-sm text-indigo-300">Tier 1</div>
              <div>
                <h4 className="text-sm font-bold text-white">Clinical Characteristics & HLA Filters</h4>
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">Zero-marginal-cost check of patient demographics, prior therapies, and baseline systemic HLA alleles.</p>
              </div>
            </div>
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl flex gap-4 items-center">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center font-bold text-sm text-emerald-300">Tier 2</div>
              <div>
                <h4 className="text-sm font-bold text-white">Targeted Microbiome Indexing</h4>
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">Cost-effective metagenomic indexing targeting specific commensal taxons associated with safety profiles.</p>
              </div>
            </div>
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl flex gap-4 items-center">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center font-bold text-sm text-amber-300">Tier 3</div>
              <div>
                <h4 className="text-sm font-bold text-white">In-Silico Toxicity Prediction</h4>
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">CatBoost classification model combines baseline variables to simulate and forecast cohort safety and survival dynamics.</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 5,
      title: "Commercial ROI",
      slideTitle: "Preserving R&D Capital",
      subtitle: "Quantifying financial value restoration in a 500-patient model.",
      content: (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full text-white">
          <div className="space-y-6">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-widest font-mono">
              The Economics
            </span>
            <h3 className="text-3xl font-extrabold tracking-tight font-display text-white">
              Multi-Million Euro Savings
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Our 3-tier cost-aware screening and active cohort preservation directly optimize the cost structure of clinical trials, delivering significant budgetary efficiency.
            </p>

            <div className="space-y-3">
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex justify-between items-center text-xs">
                <span className="text-gray-400">Assay Optimization Savings</span>
                <span className="text-emerald-400 font-bold font-mono">~€650,000 Saved</span>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex justify-between items-center text-xs">
                <span className="text-gray-400">Toxicity Attrition Mitigated</span>
                <span className="text-emerald-400 font-bold font-mono">~€1,575,000 Saved</span>
              </div>
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex justify-between items-center text-xs font-bold">
                <span className="text-emerald-300">Total Restored Trial Value</span>
                <span className="text-emerald-300 font-mono">€2.22M+ Saved</span>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col justify-between h-full space-y-6">
            <div className="space-y-3">
              <div className="text-xs font-bold text-amber-400 uppercase tracking-widest font-mono">COMPLIANCE & ACCURACY</div>
              <h4 className="text-lg font-bold text-white">Scenario-Based Estimation</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                By pre-filtering cohorts at Tier 1 and Tier 2, unnecessary high-cost deep sequencing is avoided. Preventing Grade 3/4 dropouts ensures maximum statistical power for final efficacy evaluation.
              </p>
            </div>
            
            <div className="border-t border-white/10 pt-4">
              <p className="text-[10px] text-gray-500 italic">
                * Note: This simulation is a scenario-based estimate, not a guaranteed prospective clinical outcome. Actual clinical trial metrics depend on biological baseline heterogeneity.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 6,
      title: "Co-Development Ask",
      slideTitle: "Biopharma Collaborative Pilot Proposal",
      subtitle: "A structured, zero-data-transfer validation roadmap for oncology R&D partners.",
      content: (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full text-white">
          <div className="space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-widest font-mono">
                The Partnership
              </span>
              <h3 className="text-3xl font-extrabold tracking-tight font-display text-white">
                Practical, Collaborative De-Risking
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                We are seeking structured, low-friction clinical co-development partnerships to benchmark our in-silico prediction engine alongside upcoming pipeline cohorts.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="text-xs font-bold text-indigo-300 uppercase tracking-widest font-mono">WHAT WE BRING</div>
              <ul className="text-xs text-gray-300 space-y-2 list-disc pl-4">
                <li>Pre-trained CatBoost decision forest classifier (XAI-enabled)</li>
                <li>Federated Machine Learning nodes (zero physical data-custody drag)</li>
                <li>Interactive clinical simulation sandbox and protocol modeling tools</li>
              </ul>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6">
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest font-mono">OUR ACTIONABLE PILOT REQUEST</div>
            
            <div className="space-y-4 text-xs text-gray-300">
              <div className="flex gap-3">
                <span className="w-5 h-5 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 shrink-0 font-bold">1</span>
                <p className="leading-relaxed"><strong>Retrospective Dataset Access</strong>: Collaboration on historical Phase I/II trial patient records to perform blinded verification audits of prediction accuracy.</p>
              </div>
              <div className="flex gap-3">
                <span className="w-5 h-5 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 shrink-0 font-bold">2</span>
                <p className="leading-relaxed"><strong>Clinical R&amp;D Feedback Loop</strong>: Structured working sessions with biopharma and academic investigators to refine diagnostic weights and clinical workflows.</p>
              </div>
              <div className="flex gap-3">
                <span className="w-5 h-5 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 shrink-0 font-bold">3</span>
                <p className="leading-relaxed"><strong>Active Pilot Blueprint</strong>: Formulating a structured pathway toward prospective clinical validation as a regulated diagnostic software tool.</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 7,
      title: "Contact & CTA",
      slideTitle: "Secure Your Trial's Safety Layer",
      subtitle: "Join our pre-seed consortium and optimize clinical outcomes.",
      content: (
        <div className="flex flex-col justify-between h-full text-white text-center">
          <div className="my-auto space-y-6 max-w-2xl mx-auto">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-widest font-mono">
              Initiate a Pilot Analysis
            </span>
            <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-display text-white">
              De-Risk Your Immunotherapy Trial Safely
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Partner with us to audit prediction accuracy, optimize protocol timelines, and prevent high-grade toxicity dropouts with an asset-light software architecture.
            </p>

            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl inline-block mt-8">
              <div className="flex items-center gap-2 justify-center text-indigo-300 mb-2 font-mono text-sm">
                <Mail className="w-4 h-4" /> Direct Inquiry
              </div>
              <a href="mailto:harikayadavlakshmi@gmail.com" className="text-xl sm:text-2xl font-bold text-white hover:text-emerald-300 transition-colors">
                harikayadavlakshmi@gmail.com
              </a>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 mt-8 flex justify-between items-center text-xs text-gray-500">
            <span>ImmunoSentry R&amp;D Partner Briefing</span>
            <span>Paris-Saclay, France</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <img src="/logo.svg" alt="ImmunoSentry Logo" className="h-10 w-auto" referrerPolicy="no-referrer" />
            </div>
            <Link 
              to="/" 
              className="text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-2 px-6 py-3 bg-indigo-50 rounded-2xl transition-all"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Platform
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Hero Section */}
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-6">
              <ShieldCheck className="w-3 h-3" /> Founder's Strategic Vision
            </div>
            <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight sm:text-6xl mb-6">
              The Path to <span className="text-indigo-600">Dominance</span>.
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed">
              ImmunoSentry is not just a predictive tool; it is the infrastructure for the next generation of safe, effective immunotherapy. Here is how we build a defensible, scalable enterprise.
            </p>
          </motion.div>
        </div>

        {/* Market Opportunity Section */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-4 flex items-center justify-center gap-2 font-display">
              <TrendingUp className="w-4 h-4" /> Market Density & Opportunity
            </h2>
            <h3 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl font-display">
              The Cost of <span className="text-indigo-600">Failure</span>.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-10 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm text-center">
              <div className="text-5xl font-black text-red-500 mb-4">$2.6B</div>
              <div className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Cost of Trial Failure</div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Average out-of-pocket cost for a single Phase III oncology trial failure due to unforeseen toxicity.
              </p>
            </div>
            <div className="p-10 bg-indigo-600 rounded-[2.5rem] shadow-xl text-center text-white">
              <div className="text-5xl font-black mb-4">$44B</div>
              <div className="text-sm font-bold text-indigo-100 uppercase tracking-widest mb-4">Immuno-Oncology TAM</div>
              <p className="text-sm text-indigo-100 leading-relaxed">
                Total addressable market for IO therapeutics by 2027, growing at a 14% CAGR.
              </p>
            </div>
            <div className="p-10 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm text-center">
              <div className="text-5xl font-black text-indigo-600 mb-4">40%+</div>
              <div className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Treatment Discontinuation</div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Percentage of patients who discontinue immunotherapy due to severe toxicity events known as <strong>irAEs</strong>.
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Pitch Deck Section */}
        <section className="mb-32">
          <div className="text-center mb-12">
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-4 flex items-center justify-center gap-2 font-display">
              <FileText className="w-4 h-4" /> Biopharma R&amp;D Pilot Pitch Deck
            </h2>
            <h3 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl font-display">
              The <span className="text-indigo-600">Pilot Architecture</span>.
            </h3>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Explore the clinical pitch deck outlining our zero-data-transfer retrospective safety validation and co-development framework for oncology R&amp;D teams.
            </p>
          </div>

          <div className="bg-slate-950 rounded-[3rem] border border-slate-800 shadow-2xl p-6 sm:p-10 relative overflow-hidden">
            {/* Visual background green safety gating light flare */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full pointer-events-none blur-3xl -mr-24 -mt-24" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/5 rounded-full pointer-events-none blur-3xl -ml-24 -mb-24" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[500px]">
              {/* Sidebar navigation */}
              <div className="lg:col-span-3 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800/80 pb-6 lg:pb-0 lg:pr-6">
                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono mb-4 px-2">
                    Slide Navigator
                  </div>
                  {slides.map((slide, index) => (
                    <button
                      key={slide.id}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold transition-all flex items-center gap-3 ${
                        currentSlide === index
                          ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 shadow-lg shadow-emerald-500/5"
                          : "text-slate-400 hover:bg-slate-900/60 hover:text-slate-200 border border-transparent"
                      }`}
                    >
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                        currentSlide === index ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-800 text-slate-500"
                      }`}>
                        {index + 1}
                      </span>
                      {slide.title}
                    </button>
                  ))}
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800/80 hidden lg:block">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                    Presentation Track
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Spartners Co-Development Track (July 9, 2026)
                  </p>
                </div>
              </div>

              {/* Active slide display with animations */}
              <div className="lg:col-span-9 flex flex-col justify-between min-h-[450px]">
                {/* Active Slide Title */}
                <div className="flex justify-between items-center border-b border-slate-800/80 pb-4 mb-6">
                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest font-mono">
                      {slides[currentSlide].slideTitle}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      {slides[currentSlide].subtitle}
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/10">
                    Slide {currentSlide + 1} of {slides.length}
                  </span>
                </div>

                {/* Slide content area */}
                <div className="flex-1 flex flex-col justify-center min-h-[350px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide}
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      transition={{ duration: 0.3 }}
                      className="h-full"
                    >
                      {slides[currentSlide].content}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Slide Controls */}
                <div className="flex justify-between items-center border-t border-slate-800/80 pt-6 mt-6">
                  <button
                    disabled={currentSlide === 0}
                    onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                      currentSlide === 0
                        ? "bg-slate-900 text-slate-600 cursor-not-allowed border border-slate-800/20"
                        : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous Slide
                  </button>

                  {/* Horizontal indicator dots */}
                  <div className="flex gap-2.5">
                    {slides.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentSlide(i)}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          currentSlide === i ? "bg-emerald-400 w-6" : "bg-slate-800 hover:bg-slate-700"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    disabled={currentSlide === slides.length - 1}
                    onClick={() => setCurrentSlide((prev) => Math.min(slides.length - 1, prev + 1))}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                      currentSlide === slides.length - 1
                        ? "bg-slate-900 text-slate-600 cursor-not-allowed border border-slate-800/20"
                        : "bg-emerald-600 text-white hover:bg-emerald-500"
                    }`}
                  >
                    Next Slide <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The "Why Now" Section */}
        <section className="mb-32">
          <div className="p-12 bg-gray-900 rounded-[3rem] text-white relative overflow-hidden">
            <div className="relative z-10 max-w-4xl">
              <h2 className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-6 flex items-center gap-2 font-display">
                <Clock className="w-4 h-4" /> The Convergence: Why Now?
              </h2>
              <h3 className="text-4xl font-bold mb-8 font-display">Technology <span className="text-indigo-500">Convergence</span>.</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h4 className="text-lg font-bold text-indigo-300 mb-4 flex items-center gap-2">
                    <Database className="w-5 h-5" /> HLA Diversity Data
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Until 2024, ethnic diversity in genomic archives was insufficient to train population-aware toxicity models. We are now at the "Bio-Data Inflection" point.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-indigo-300 mb-4 flex items-center gap-2">
                    <Cpu className="w-5 h-5" /> Privacy-First ML
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Federated Learning protocols have finally matured to enterprise Grade A, allowing IO R&D leads to collaborate without compromising proprietary IP or GDPR compliance.
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full -mr-48 -mt-48 blur-3xl" />
          </div>
        </section>

        {/* What We Do Section */}
        <section className="mb-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-4 flex items-center gap-2 font-display">
                <Zap className="w-4 h-4" /> What We Do
              </h2>
              <h3 className="text-3xl font-bold text-gray-900 font-display">
                Engineering <span className="text-indigo-600">Clinical Success</span>.
              </h3>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-10 bg-white rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-32 -mt-32 blur-3xl opacity-50 group-hover:scale-110 transition-transform duration-700" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                    <Target className="w-7 h-7" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 font-display">Trial Design & Stratification</h4>
                </div>
                <p className="text-xl text-gray-600 leading-relaxed max-w-4xl">
                  ImmunoSentry reduces trial risk by identifying toxic phenotypes at the randomization stage. Our platform enables Pharma R&D teams to optimize clinical protocols, personalize intervention timing, and maximize the therapeutic window—transforming high-attrition trials into precision medicine success stories.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <div className="px-4 py-2 bg-indigo-50 rounded-full text-xs font-bold text-indigo-600 uppercase tracking-wider border border-indigo-100">
                    Randomization Optimization
                  </div>
                  <div className="px-4 py-2 bg-emerald-50 rounded-full text-xs font-bold text-emerald-600 uppercase tracking-wider border border-emerald-100">
                    Attrition Mitigation
                  </div>
                  <div className="px-4 py-2 bg-amber-50 rounded-full text-xs font-bold text-amber-600 uppercase tracking-wider border border-amber-100">
                    Protocol Personalization
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Momentum & Traction Section */}
        <section className="mb-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-4 flex items-center gap-2 font-display">
                <BarChart className="w-4 h-4" /> Traction & Velocity
              </h2>
              <h3 className="text-3xl font-bold text-gray-900 font-display">Building <span className="text-indigo-600">Momentum</span>.</h3>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-indigo-50 rounded-xl border border-indigo-100">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-xs font-bold text-indigo-600 uppercase">Pre-Seed / Seed Round Active</span>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-8 bg-white rounded-3xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8 group hover:border-indigo-200 transition-all">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:text-indigo-600 transition-colors">
                  <Layout className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-black text-gray-900 mb-1">GeRI Consortium Evaluation</h4>
                  <p className="text-sm text-gray-500">Ongoing technical audit for early-cessation prediction using the GeRI prospective cohort (n=1,302).</p>
                </div>
              </div>
              <div className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-widest">Under Evaluation</div>
            </div>
            <div className="p-8 bg-white rounded-3xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8 group hover:border-indigo-200 transition-all">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:text-indigo-600 transition-colors">
                  <Users className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-black text-gray-900 mb-1">Pharma R&D Pipeline</h4>
                  <p className="text-sm text-gray-500">Actively onboarding 2 Tier-1 French pharmaceutical R&D leads for retrospective audit pilots.</p>
                </div>
              </div>
              <div className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold uppercase tracking-widest">Pilot Phase</div>
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-4 flex items-center justify-center gap-2 font-display">
              <Users className="w-4 h-4" /> Leadership & Scientific Advisory
            </h2>
            <h3 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl font-display">
              The Minds Behind <span className="text-indigo-600">ImmunoSentry</span>.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {[
              {
                name: "Harika Yadav",
                role: "Chief Scientific Officer",
                desc: "Specialist in clinical pharmacology and immuno-oncology research. Harvard HMX Immuno-oncology certified. Leading the mechanistic biological modeling and clinical research alignment frameworks.",
                icon: <Microscope className="w-6 h-6" />
              },
              {
                name: "Krrishi Yadav",
                role: "Chief AI Officer",
                desc: "Architect of the ImmunoSentry Federated Learning engine. Specializing in explainable AI (XAI) and high-fidelity clinical simulation.",
                icon: <Cpu className="w-6 h-6" />
              }
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="p-10 bg-white rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all relative overflow-hidden text-center">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 blur-2xl opacity-50 group-hover:scale-150 transition-transform duration-700" />
                  
                  <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-8 shadow-lg shadow-indigo-100 group-hover:rotate-6 transition-transform">
                    {member.icon}
                  </div>
                  
                  <h4 className="text-2xl font-bold text-gray-900 mb-2 font-display">{member.name}</h4>
                  <div className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-6">{member.role}</div>
                  
                  <p className="text-gray-500 leading-relaxed mb-8 text-sm">
                    {member.desc}
                  </p>
                  
                  <div className="flex justify-center gap-4">
                    <a 
                      href={member.name === "Harika Yadav" ? "https://www.linkedin.com/in/harika-yadav-27914724a" : "#"} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all underline text-xs font-bold uppercase tracking-widest"
                    >
                      Connect on LinkedIn
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="p-8 bg-indigo-50 rounded-[2.5rem] border border-indigo-100 border-dashed text-center">
              <h4 className="text-indigo-600 font-bold uppercase tracking-widest text-xs mb-6">Scientific Advisory Council</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60">
                <div className="space-y-2">
                  <div className="font-bold text-gray-900 text-sm">In Appointment</div>
                  <div className="text-[10px] text-gray-500 font-bold uppercase">Oncology Advisor (MSK)</div>
                </div>
                <div className="space-y-2">
                  <div className="font-bold text-gray-900 text-sm">In Appointment</div>
                  <div className="text-[10px] text-gray-500 font-bold uppercase">Biostatistics Lead</div>
                </div>
                <div className="space-y-2">
                  <div className="font-bold text-gray-900 text-sm">In Appointment</div>
                  <div className="text-[10px] text-gray-500 font-bold uppercase">Genomics Authority</div>
                </div>
                <div className="space-y-2">
                  <div className="font-bold text-gray-900 text-sm">In Appointment</div>
                  <div className="text-[10px] text-gray-500 font-bold uppercase">Pharma Compliance</div>
                </div>
              </div>
              <p className="mt-8 text-xs text-indigo-400 font-medium italic">
                *We are currently finalizing appointments for our 2026 Clinical Advisory Council.
              </p>
            </div>
          </div>
        </section>

        {/* Strategic Moats */}
        <section className="mb-32">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 flex items-center gap-3 font-display">
            <Lock className="w-8 h-8 text-indigo-600" /> Proprietary Defensibility Moats
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100"
            >
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <Cpu className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Federated Learning Architecture</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Pharma companies are protective of their data. Our "Privacy-First" Federated Learning allows us to train models on private clinical trial data without the data ever leaving their servers.
              </p>
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
                <Zap className="w-4 h-4" /> Removes 90% of Legal/Compliance Friction
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-indigo-900 rounded-[2.5rem] text-white"
            >
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                <Database className="w-6 h-6 text-indigo-300" />
              </div>
              <h3 className="text-2xl font-bold mb-4">The "Data Flywheel"</h3>
              <p className="text-indigo-200 leading-relaxed mb-6">
                As we partner with diagnostic labs (CDx model), we aggregate anonymized real-world data (RWD) that pharma companies lack. This creates a self-reinforcing loop: more data → better models → more partners.
              </p>
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <ShieldCheck className="w-4 h-4" /> Unattainable by "Tech-Only" Competitors
              </div>
            </motion.div>
          </div>
        </section>

        {/* Pilot Framework */}
        <section className="mb-32">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-wider mb-6">
              <Zap className="w-3 h-3" /> Active Pilot Framework
            </div>
            <p className="text-lg text-gray-600 leading-relaxed font-medium">
              Our structured 12-week Pilot Framework enables rapid R&D integration via secure API ingestion and local Federated Learning nodes, allowing teams to validate mechanistic simulations on proprietary cohorts with zero data exfiltration. 
              This model ensures absolute data sovereignty while accelerating the path to prospective trial stratification.
            </p>
          </motion.div>
        </section>

        {/* Biomarker Integration & Multi-Therapeutic Expansion Roadmap */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-4 flex items-center justify-center gap-2 font-display">
              <Map className="w-4 h-4" /> Expansion Horizon
            </h2>
            <h3 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl font-display">
              Multi-Biomarker & <span className="text-indigo-600">Therapeutic</span> Reach.
            </h3>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed">
              ImmunoSentry's architecture expands beyond oncology checkpoint inhibitors, leveraging a modular biomarker database to address complex autoimmune and inflammatory therapeutics globally.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Literature-Validated Biomarker Matrix */}
            <div className="lg:col-span-6 bg-white p-8 sm:p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-8">
              <div>
                <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-wider">
                  CLINICAL INTEGRATION
                </span>
                <h4 className="text-2xl font-bold text-gray-900 font-display mt-3">
                  Literature-Validated Biomarkers
                </h4>
                <p className="text-gray-500 text-xs mt-2 leading-relaxed">
                  We leverage baseline patient markers heavily validated in high-impact oncology and immunological clinical literature to feed our CatBoost classifier.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 shrink-0 mt-1">
                    <Microscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-gray-900">HLA Alleles & Pharmacogenomics</h5>
                    <p className="text-xs text-gray-500 leading-relaxed mt-1">
                      Targeted genomic screening focusing on alleles like <strong>HLA-DRB1</strong> and <strong>HLA-B*15</strong>, which literature strongly links to immune checkpoint-induced myocarditis, colitis, and skin toxicities.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0 mt-1">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-gray-900">Gut Metagenomics & Microbiome</h5>
                    <p className="text-xs text-gray-500 leading-relaxed mt-1">
                      Classifying taxonomic ratios of key commensal bacteria such as <strong>Faecalibacterium prausnitzii</strong> (associated with higher response and lower toxicity) versus high levels of <strong>Bacteroidales</strong>.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 shrink-0 mt-1">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-gray-900">Soluble Cytokines & Chemokines</h5>
                    <p className="text-xs text-gray-500 leading-relaxed mt-1">
                      Evaluating baseline systemic profiles of circulating cytokines (such as <strong>IL-6, IL-17</strong>, and <strong>TNF-alpha</strong>) alongside chemokine pathways (<strong>CXCL9/10</strong>) to determine baseline inflammatory state.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 shrink-0 mt-1">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-gray-900">Tumor Pathology Co-factors</h5>
                    <p className="text-xs text-gray-500 leading-relaxed mt-1">
                      Integrating established clinical standards—including <strong>TMB (Tumor Mutation Burden)</strong>, <strong>MSI (Microsatellite Instability)</strong> status, and <strong>PD-L1 expression levels</strong>—to compute efficacy alongside safety profiles.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Multi-Therapeutic Immunology Horizon */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-gray-900 text-white p-8 sm:p-10 rounded-[3rem] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                <div className="relative z-10">
                  <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase tracking-wider">
                    THERAPEUTIC EXPANSION
                  </span>
                  <h4 className="text-2xl font-bold font-display mt-3 text-white">
                    Clinical Multi-Therapeutic Roadmap
                  </h4>
                  <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                    By deploying our core CatBoost classification engine onto diverse, private immunological data layers, we scale ImmunoSentry beyond oncology into multiple adjacent high-growth healthcare sectors.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  {
                    stage: "Phase 1: Immuno-Oncology (Active)",
                    title: "Checkpoint Inhibitors & Cell Therapies",
                    desc: "Modeling toxicity and efficacy pathways for PD-1, CTLA-4 inhibitors, and CAR-T cytokine release syndrome.",
                    tag: "Oncology",
                    color: "border-l-indigo-500 bg-indigo-50/20"
                  },
                  {
                    stage: "Phase 2: Autoimmune Diseases (H1 2027)",
                    title: "Severe IBD & Rheumatology Stratification",
                    desc: "Predicting therapy-specific response, clinical flares, and steroid-intervention susceptibility in Crohn's Disease, Ulcerative Colitis, and Rheumatoid Arthritis.",
                    tag: "Autoimmune",
                    color: "border-l-emerald-500 bg-emerald-50/20"
                  },
                  {
                    stage: "Phase 3: Transplantation Medicine (H2 2027)",
                    title: "GvHD & Organ Rejection Prevention",
                    desc: "Forecasting donor-host hyper-activation profiles and early-stage acute cellular rejection in solid-organ and bone marrow transplants.",
                    tag: "Transplantation",
                    color: "border-l-purple-500 bg-purple-50/20"
                  },
                  {
                    stage: "Phase 4: Neuro-Immunology (2028+)",
                    title: "Antibody-Mediated Demyelination",
                    desc: "Stratifying patient cohorts undergoing specialized monoclonal antibody therapeutics for Multiple Sclerosis (MS) and NMO.",
                    tag: "Neurology",
                    color: "border-l-amber-500 bg-amber-50/20"
                  }
                ].map((item, idx) => (
                  <div key={idx} className={`p-6 rounded-2xl border border-gray-100 border-l-4 ${item.color} transition-all hover:translate-x-1`}>
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider font-mono">{item.stage}</div>
                        <h5 className="text-base font-bold text-gray-900 mt-1 font-display">{item.title}</h5>
                        <p className="text-xs text-gray-600 mt-2 leading-relaxed">{item.desc}</p>
                      </div>
                      <span className="px-2.5 py-1 bg-white border border-gray-100 text-gray-500 text-[9px] font-bold uppercase rounded-lg shrink-0">
                        {item.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Regulatory Roadmap */}
        <section className="mb-32">
          <div className="bg-white p-12 rounded-[3rem] border border-gray-100 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-32 -mt-32 blur-3xl opacity-50" />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 flex items-center gap-3 font-display">
                <Scale className="w-8 h-8 text-indigo-600" /> Regulatory & Clinical Roadmap
              </h2>
              <div className="space-y-12">
                {[
                  {
                    phase: "Phase 1: Research Use Only & R&D Intelligence",
                    title: "Pharma Pipeline De-risking (RUO)",
                    desc: "Deploying as an investigational 'Decision Support & Trial Stratification' tool for retrospective cohort analysis and research collaboration. Not CE-marked or FDA-cleared.",
                    status: "Active (RUO)"
                  },
                  {
                    phase: "Phase 2: Prospective Observational Validation",
                    title: "Clinical Trial Cohort Benchmarking",
                    desc: "Multi-center observational studies to prospectively validate the 0.84 cross-cohort benchmark and 'Steroid Timing Simulation' endpoints alongside ISO 13485 QMS rollout.",
                    status: "2027 Target"
                  },
                  {
                    phase: "Phase 3: Regulatory Conformity & Certification",
                    title: "EU MDR Class IIa / EU AI Act / FDA De Novo",
                    desc: "Formal conformity submissions as regulated Software as a Medical Device (SaMD) and High-Risk AI Clinical Decision Support.",
                    status: "2028+ Target"
                  }
                ].map((step, i) => (
                  <div key={i} className="flex gap-8">
                    <div className="flex-shrink-0 w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center font-black text-indigo-600 text-xl">
                      0{i + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{step.phase}</span>
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-[10px] font-bold rounded uppercase">{step.status}</span>
                      </div>
                      <h4 className="text-2xl font-bold text-gray-900 mb-3 font-display">{step.title}</h4>
                      <p className="text-gray-500 max-w-2xl leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Competitive Landscape & Strategic Advantage */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-4 flex items-center justify-center gap-2 font-display">
              <ShieldCheck className="w-4 h-4" /> Strategic Competitive Advantage
            </h2>
            <h3 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl font-display">
              The ImmunoSentry <span className="text-indigo-600">Unfair Moat</span>.
            </h3>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed">
              How we build scientific authority and massive commercial value with a high-margin, asset-light operational model.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                name: "Legacy Wet-Lab Competitors",
                context: "Traditional sequencing & molecular diagnostic providers",
                weakness: "Capital-intensive. Require dedicated wet-lab footprints, custom hardware, physical sample logistics, and high operational headcount.",
                edge: "ImmunoSentry is entirely in-silico. We partner with existing local hospital sequencing cores and analyze raw multi-omic digital files via API. 90%+ gross margins with near-zero physical footprint.",
                icon: Microscope,
                iconBg: "bg-red-50 text-red-600"
              },
              {
                name: "Black-Box AI Startups",
                context: "e.g., generic deep-learning prediction providers",
                weakness: "Uninterpretable neural nets with high compliance barriers. Clinicians reject unexplained outputs, slowing trial protocol adoption.",
                edge: "Our CatBoost classifier uses 'Explainable Evidence Traces' backed by literature-grounded biomarkers (HLA alleles, metagenomics). Clinicians see exactly why a risk score is generated.",
                icon: Cpu,
                iconBg: "bg-amber-50 text-amber-600"
              },
              {
                name: "Internal Pharma R&D Teams",
                context: "Siloed in-house bioinformatic models",
                weakness: "Siloed datasets with high training overhead. Inability to safely aggregate diverse multi-center real-world patient data.",
                edge: "We run on Federated Machine Learning. We train on decentralized datasets without taking physical custody of sensitive patient files. Zero compliance friction, ultimate cross-cohort intelligence.",
                icon: Database,
                iconBg: "bg-indigo-50 text-indigo-600"
              }
            ].map((comp, i) => (
              <div key={i} className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${comp.iconBg}`}>
                      <comp.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 font-display">{comp.name}</h4>
                      <span className="text-[10px] text-gray-400 font-mono block leading-none mt-1">{comp.context}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <div className="text-[10px] font-bold text-red-500 uppercase tracking-wider mb-1">Operational & Commercial Bottleneck</div>
                      <p className="text-xs text-gray-500 leading-relaxed">{comp.weakness}</p>
                    </div>
                    <div className="border-t border-gray-50 pt-3">
                      <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-1">The ImmunoSentry Solution</div>
                      <p className="text-xs text-gray-700 leading-relaxed font-medium">{comp.edge}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* High-Value, Zero-Operations AI Framework */}
          <div className="bg-indigo-950 text-white rounded-[3rem] p-10 sm:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase tracking-wider">
                  INVESTOR STRATEGY MATRIX
                </span>
                <h4 className="text-3xl font-extrabold font-display text-white">
                  Maximizing Business Value with Zero Asset Drag
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Pharma companies do not need another custom diagnostic device—they need integrated, high-fidelity risk management. By leveraging AI as a pure software layer, ImmunoSentry removes friction and scales effortlessly.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <h5 className="text-xs font-bold text-indigo-300 uppercase">1. Zero Data-Custody Risk</h5>
                    <p className="text-[11px] text-gray-400 mt-1 leading-normal">
                      Federated models train inside secure clinical networks without moving sensitive EHR/genomic records, reducing regulatory cycle times from years to weeks.
                    </p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <h5 className="text-xs font-bold text-emerald-300 uppercase">2. Sequential Gating Gantry</h5>
                    <p className="text-[11px] text-gray-400 mt-1 leading-normal">
                      Only borderline patient profiles trigger complex assays. Screening cost drops from €1,500/patient to €200, unlocking multi-million-euro trial budget savings.
                    </p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <h5 className="text-xs font-bold text-purple-300 uppercase">3. Efficacy-Safety Interlock</h5>
                    <p className="text-[11px] text-gray-400 mt-1 leading-normal">
                      Instead of crude exclusion, we benchmark severe irAE stratification (0.84 cross-cohort ROC-AUC) alongside efficacy preservation windows, retaining key trial responders through targeted intervention timing.
                    </p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <h5 className="text-xs font-bold text-amber-300 uppercase">4. Seamless CTMS Integration</h5>
                    <p className="text-[11px] text-gray-400 mt-1 leading-normal">
                      Operating as a pure API stratification plug-in inside existing Clinical Trial Management Systems. Zero hardware configuration required.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6">
                <div className="text-center border-b border-white/15 pb-4">
                  <div className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest font-mono">FINANCIAL & COMMERCIAL HIGHLIGHTS</div>
                  <h5 className="text-lg font-bold text-white mt-1">VC-Grade SaaS Metrics</h5>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Gross Margin Target</span>
                    <span className="text-emerald-400 font-bold font-mono">92%</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Assay Cost Reduction</span>
                    <span className="text-emerald-400 font-bold font-mono">86% Saved</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Regulatory Risk Profile</span>
                    <span className="text-amber-400 font-bold font-mono">Companion (De-risked)</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Deployment Lead-Time</span>
                    <span className="text-indigo-300 font-bold font-mono">&lt; 30 Days</span>
                  </div>
                </div>

                <div className="p-4 bg-indigo-500/20 border border-indigo-500/30 rounded-2xl text-center text-xs text-indigo-200">
                  🧬 <strong>High Margin, Scale-Ready</strong>: Maximizing value by acting as the digital logic layer rather than the physical diagnostic pipeline.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="text-center py-24 bg-indigo-600 rounded-[3rem] text-white relative overflow-hidden group mb-12">
          <div className="absolute inset-0 bg-grid opacity-10" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl group-hover:scale-110 transition-transform duration-700" />
          
          <div className="relative z-10 max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-black mb-8 tracking-tight">Investment & Growth.</h2>
            <p className="text-xl text-indigo-100 mb-12 leading-relaxed">
              ImmunoSentry is scaling its clinical intelligence engine. We are looking for mission-aligned investors and visionary accelerators to join our pre-seed consortium.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a 
                href="mailto:harikayadavlakshmi@gmail.com?subject=Investor Relations: ImmunoSentry Pitch Deck Request"
                className="px-10 py-5 bg-white text-indigo-600 rounded-2xl font-bold hover:bg-indigo-50 transition-all flex items-center gap-3 shadow-2xl shadow-indigo-900/20 text-lg"
              >
                Request Investor Deck <ArrowRight className="w-6 h-6" />
              </a>
              <Link 
                to="/" 
                className="px-10 py-5 bg-indigo-500 text-white rounded-2xl font-bold hover:bg-indigo-400 transition-all flex items-center gap-3 border border-indigo-400 text-lg"
              >
                Back to Platform <Zap className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </section>

        <section className="text-center mb-24">
          <div className="inline-flex items-center gap-12 text-sm font-bold text-gray-400 uppercase tracking-[0.2em] opacity-50">
            <span>Built in Paris</span>
            <span>•</span>
            <span>Global Vision</span>
            <span>•</span>
            <span>Unfair Moat</span>
          </div>
        </section>
      </main>

      <footer className="bg-gray-50 border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center justify-center gap-6 mb-8">
            <div className="flex items-center gap-3 opacity-50 mb-4">
              <img src="/logo.svg" alt="ImmunoSentry Logo" className="h-8 w-auto grayscale" referrerPolicy="no-referrer" />
            </div>
            <div className="flex flex-wrap justify-center items-center gap-6">
              <Link to="/legal#regulatory-status" className="text-xs font-bold text-gray-500 hover:text-indigo-600 transition-colors">
                Regulatory &amp; RUO Status
              </Link>
              <Link to="/legal#privacy" className="text-xs font-bold text-gray-500 hover:text-indigo-600 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/legal#terms" className="text-xs font-bold text-gray-500 hover:text-indigo-600 transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link to="/open-access" className="text-xs font-bold text-gray-500 hover:text-indigo-600 transition-colors">
                Open-Access Suite
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://www.linkedin.com/company/immunosentry" target="_blank" rel="noopener noreferrer" aria-label="ImmunoSentry LinkedIn" className="text-gray-400 hover:text-indigo-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://instagram.com/immunosentry" target="_blank" rel="noopener noreferrer" aria-label="ImmunoSentry Instagram" className="text-gray-400 hover:text-indigo-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mb-4">Strategic Planning Document</p>
          <div className="flex justify-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">
            <span>GDPR Principles Applied</span>
            <span>•</span>
            <span>HIPAA-Aware Architecture</span>
            <span>•</span>
            <span>Research Use Only (RUO)</span>
          </div>
          <p className="text-[10px] text-gray-400 max-w-md mx-auto">
            This document contains strategic roadmap information for ImmunoSentry (pre-incorporation research initiative).
          </p>
          <p className="text-[10px] text-gray-400 mt-4">
            © 2026 ImmunoSentry · <Link to="/legal" className="hover:underline">Legal &amp; Regulatory</Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
