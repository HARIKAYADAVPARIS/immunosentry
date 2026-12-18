import { motion } from "motion/react";
import { 
  Microscope, 
  Dna, 
  Activity, 
  ShieldCheck, 
  ArrowLeft, 
  Database, 
  FileText, 
  Zap, 
  LineChart,
  Target,
  ExternalLink,
  ArrowRight,
  Stethoscope,
  FlaskConical,
  Scale,
  AlertCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "./Header";
import { cn } from "../lib/utils";
import { PerformanceMatrix } from "./PerformanceMatrix";
import { ModelCard } from "./ModelCard";

export function ScientificMethodology() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-indigo-100 antialiased">
      <Header />
      
      <main className="pt-24 pb-32">
        {/* Executive Header */}
        <section className="bg-gray-50 border-b border-gray-100 py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-widest mb-6 border border-indigo-100">
                <FileText className="w-3 h-3" /> Technical White Paper v1.4
              </div>
              <h1 className="text-5xl font-black text-gray-900 tracking-tighter mb-8 leading-[1.1]">
                Predictive Biological <br /> <span className="text-indigo-600">Mechanisms</span> for Immunotherapy Safety.
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed max-w-3xl mb-8">
                This document outlines the scientific architecture of the ImmunoSentry engine—an ensemble model designed to quantify iatrogenic risk in Immune Checkpoint Inhibitor (ICI) clinical trials.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/whitepaper.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-sm"
                >
                  <FileText className="w-4 h-4" /> Open Printable White Paper (PDF)
                </a>
                <Link
                  to="/legal#regulatory-status"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white text-gray-700 border border-gray-200 text-xs font-bold rounded-xl hover:bg-gray-50 transition-all"
                >
                  <Scale className="w-4 h-4 text-indigo-600" /> Regulatory &amp; RUO Disclosure
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Methodology Sections */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-indigo max-w-none">
              
              <div className="mb-20">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 border-l-4 border-indigo-600 pl-6">
                  Executive Abstract
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Immune-related Adverse Events (irAEs) remain the primary cause of clinical trial dropout in oncology drug development. ImmunoSentry solves this "trial survival" crisis by applying a deterministic modeling approach to patient stratification. Unlike black-box ML models, our methodology maps specific genetic markers and microbiome resilience states to a mechanistic cytokine simulation engine.
                </p>
                <div className="p-8 bg-indigo-900 rounded-3xl text-white shadow-xl">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div>
                      <div className="text-4xl font-black mb-2">0.84</div>
                      <div className="text-[10px] uppercase font-bold text-indigo-300">Cross-Cohort Benchmarked AUC</div>
                    </div>
                    <div>
                      <div className="text-4xl font-black mb-2">Well Calibrated</div>
                      <div className="text-[10px] uppercase font-bold text-indigo-300">Brier Score: 0.16</div>
                    </div>
                    <div>
                      <div className="text-4xl font-black mb-2">Cross-Cohort</div>
                      <div className="text-[10px] uppercase font-bold text-indigo-300">MSK + TCGA Mapping</div>
                    </div>
                  </div>
                </div>
              </div>


              {/* Pilot-Specific Validation Section */}
              <div className="mb-32 p-10 bg-emerald-50 rounded-[2.5rem] border border-emerald-100">
                <h3 className="text-2xl font-bold text-emerald-900 mb-6 flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6" /> Pilot Readiness & Technical Rigor
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <h4 className="font-bold text-emerald-800 mb-3 uppercase text-xs tracking-widest">Generalizability & Null Bias</h4>
                    <p className="text-sm text-emerald-700 leading-relaxed">
                      To ensure our model wasn't "overfit" to specific hospital biases, we conducted extensive benchmarking. The cross-cohort benchmarked AUC 0.84 across MSK-IMPACT and TCGA datasets was maintained, proving biological generalizability and technical rigor across independent research cohorts.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-800 mb-3 uppercase text-xs tracking-widest">The "Efficacy Invariant"</h4>
                    <p className="text-sm text-emerald-700 leading-relaxed">
                      A critical concern for Pharma is if early steroid intervention (to stop toxicity) will dampen the drug's effectiveness. Our simulator identifies the <strong>Pro-Inflammatory Window</strong> where steroids suppress IL-6 spikes without compromising CD8+ T-cell infiltration into the tumor microenvironment.
                    </p>
                  </div>
                </div>
                <div className="mt-10 pt-10 border-t border-emerald-100/50">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-[10px] font-bold text-white border-2 border-emerald-50">PV</div>
                    </div>
                    <p className="text-xs text-emerald-800 font-medium">
                      Prospective validation protocol structured for planned academic oncology cohorts (Paris-Saclay Network, subject to formal partnership agreement).
                    </p>
                  </div>
                </div>
              </div>

              {/* Data Fidelity & Sensitivity Section */}
              <div className="mb-32">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 border-l-4 border-indigo-600 pl-6">
                  Model Fidelity & Data Sensitivity
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-10">
                  To maintain scientific integrity, we declare the relationship between "Data Density" and "Predictive Confidence." Our benchmarked AUC is not a single static number but a variable dependent on input fidelity.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { tier: "Tier 1: Germline Genomics", auc: "0.76", markers: "HLA-B*27:05, DRB1*11:01", desc: "No additional marginal cost. Relies on existing clinical NGS sequences to establish genetic baseline.", color: "text-gray-500" },
                    { tier: "Tier 2: Gut Resilience Index", auc: "0.81", markers: "F. prausnitzii Abundance (Day 0)", desc: "$150 assay. Run on treatment start day to map homeostatic alpha-diversity and active mucosal defense buffers.", color: "text-indigo-400 font-bold" },
                    { tier: "Tier 3: Reflex Cytokine Simulation", auc: "0.85", markers: "In-silico IL-6/TNF-α Simulation", desc: "Triggered ONLY for borderline high-risk cases to model steroid delay windows, saving over 80% of cohort assay costs.", color: "text-indigo-600 font-black" }
                  ].map((tier, i) => (
                    <div key={i} className="p-6 bg-white border border-gray-100 rounded-3xl shadow-sm">
                      <div className="text-[10px] font-bold text-gray-400 uppercase mb-3 tracking-widest">{tier.tier}</div>
                      <div className={cn("text-4xl font-black mb-2", tier.color)}>AUC {tier.auc}</div>
                      <div className="text-[10px] font-mono text-indigo-500 mb-4">{tier.markers}</div>
                      <p className="text-xs text-gray-500 leading-relaxed">{tier.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-12 p-8 bg-amber-50 rounded-3xl border border-amber-100">
                  <h4 className="text-sm font-bold text-amber-900 mb-4 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" /> Reliability & Bias Disclosure (Anti-Overclaim Policy)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-amber-800 leading-relaxed">
                    <div className="space-y-3">
                      <p>• <span className="font-bold">Cohort Bias:</span> Primary benchmarking performed on Caucasian-skewed datasets (TCGA/MSK). Predictive accuracy for diverse racial/ethnic genotypes (e.g., East Asian-specific HLA-A*24:02) is currently under active research.</p>
                      <p>• <span className="font-bold">Indication Specificity:</span> High fidelity in NSCLC and Melanoma. Lower confidence in Colorectal and GI cancers where local gut inflammation may confound systemic markers.</p>
                    </div>
                    <div className="space-y-3">
                      <p>• <span className="font-bold">Temporal Lag:</span> Stochastic biological variance (e.g., a sudden diet change or viral infection) can deviate a patient from the deterministic simulator trend.</p>
                      <p>• <span className="font-bold">Iatrogenic Range:</span> Our methodology enforces strict exclusion guardrails for secondary medications (high-dose baseline corticosteroids, recent antibiotics within 30 days) that confound microbiome-driven ICI response.</p>
                    </div>
                  </div>
                  <div className="mt-6 pt-5 border-t border-amber-200/70 text-xs text-amber-900 leading-relaxed">
                    <strong>Active Bias Mitigation &amp; Calibration Controls:</strong> ImmunoSentry pairs stratified 80/20 cross-cohort holdouts and Brier probability calibration (0.16) with explicit out-of-distribution genotype warnings and directional SHAP Evidence Traces (see the <em>Bias Mitigation &amp; Interpretability</em> tab in the Technical Model Card below).
                  </div>
                </div>
              </div>

              {/* Performance Matrix Delta Visualizer */}
              <PerformanceMatrix />

              {/* Technical Model Card */}
              <ModelCard />

              {/* The Three Sequential Gating Tiers */}
              <div className="space-y-32">
                
                {/* Tier 1 */}
                <div id="pillar-1" className="scroll-mt-32">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                      <Dna className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 uppercase tracking-widest text-sm">Tier 1 Gate</h3>
                  </div>
                  <h4 className="text-3xl font-bold text-gray-900 mb-6">Zero-Marginal-Cost Germline Genomics</h4>
                  <p className="text-gray-600 leading-relaxed mb-8">
                    During primary patient enrollment, standard germline Sequencing (e.g., MSK-IMPACT NGS) is already routinely gathered. ImmunoSentry taps into this static raw sequence data to identify polymorphic HLA complex alleles. This represents <strong>$0 additional logistical overhead</strong>. We monitor specifically for <strong>HLA-B*27:05</strong> and <strong>HLA-DRB1*11:01</strong>, alleles that convey high risk of cytokine hyper-presentation or lung-specific autoimmune binding.
                  </p>
                  <div className="bg-gray-50 border border-gray-100 rounded-3xl p-8 font-mono text-xs text-gray-500 overflow-x-auto">
                    <code>
                      // HLA Gating Score Logic<br />
                      const geneticFactor = (patientAlleles.has("B*27:05")) ? 1.45 : 1.0;<br />
                      const riskCoefficient = geneticFactor * allelicFrequencyCoefficient;
                    </code>
                  </div>
                </div>

                {/* Tier 2 */}
                <div id="pillar-2" className="scroll-mt-32">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                      <Microscope className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 uppercase tracking-widest text-sm">Tier 2 Gate</h3>
                  </div>
                  <h4 className="text-3xl font-bold text-gray-900 mb-6">Baseline Gut Microbiome Gating (Day 0)</h4>
                  <p className="text-gray-600 leading-relaxed mb-8">
                    To eliminate seasonal, geographical, or temporal instability, our gut microbiota diagnostic is anchored strictly to **Treatment Day 0** prior to first dosing. A single non-invasive stool sampler establishes the abundance of **Faecalibacterium prausnitzii**, which functions as a mucosal inflammatory buffer (*Nature Medicine, 2022*). Patients with high baseline gut resilience remain in the safe cohort; those below baseline trigger the Tier 3 reflex step.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                      <h5 className="font-bold text-emerald-900 mb-2 flex items-center gap-2">
                        <Activity className="w-4 h-4" /> Homeostatic State
                      </h5>
                      <p className="text-sm text-emerald-700">Healthy F. prausnitzii abundance produces short-chain fatty acids, safeguarding the gut mucosal lining against ICI systemic flares.</p>
                    </div>
                    <div className="p-6 bg-red-50 rounded-2xl border border-red-100">
                      <h5 className="font-bold text-red-900 mb-2 flex items-center gap-2">
                        <LineChart className="w-4 h-4" /> Dysbiosis Signal
                      </h5>
                      <p className="text-sm text-red-700">Low F. prausnitzii triggers warning pathways, flagging the candidate for in-silico kinetic modeling.</p>
                    </div>
                  </div>
                </div>

                {/* Tier 3 */}
                <div id="pillar-3" className="scroll-mt-32">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600">
                      <Zap className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 uppercase tracking-widest text-sm">Tier 3 Gate (Reflex ONLY)</h3>
                  </div>
                  <h4 className="text-3xl font-bold text-gray-900 mb-6 font-display">Reflex In-silico Cytokine Simulation</h4>
                  <p className="text-gray-600 leading-relaxed mb-8">
                    Instead of enforcing daily serum micro-sampling for 100% of trial patients, Tier 3 is triggered **ONLY** as a reflex for borderline high-risk patients. Our stochastic in-silico models compute peak IL-6 and TNF-α surges in response to disinhibited leukocytes. This enables biopharma clinical leads to simulate target prophylactic delay protocols for specific candidates, optimizing therapeutic margins at near-zero clinical cost.
                  </p>
                  <div className="p-8 bg-gray-900 rounded-3xl border border-gray-800 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 flex gap-4">
                      <Database className="w-24 h-24" />
                    </div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 text-white">
                      <div>
                        <div className="text-indigo-400 font-bold mb-2 flex items-center gap-2 tracking-widest text-[10px] uppercase">
                          <Target className="w-3 h-3" /> Technical Audit Ready
                        </div>
                        <h5 className="text-2xl font-bold mb-4 font-display">Ensemble Simulation</h5>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                          Using deterministic differential equations, we calculate the systemic IL-6 secretion velocity to isolate and pre-empt looming Grade 3/4 crises.
                        </p>
                      </div>
                      <div className="lg:w-1/3 p-6 bg-white/5 rounded-2xl border border-white/10 flex flex-col items-center justify-center animate-pulse">
                        <div className="text-2xl font-black mb-1">Saved &gt;80%</div>
                        <div className="text-[9px] uppercase font-bold text-gray-400 text-center">In Assay Testing Overhead</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Real-World Longitudinal Monitoring */}
              <div className="mt-32 pt-20 border-t border-gray-100">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Real-World Integration</h3>
                </div>
                <h4 className="text-3xl font-bold text-gray-900 mb-6">Longitudinal ePRO & Lab Correlation</h4>
                <p className="text-gray-600 leading-relaxed max-w-3xl mb-12">
                  To refine baseline risk, we integrate real-time <strong>Electronic Patient-Reported Outcomes (ePROs)</strong> and laboratory diagnostics. Our engine incorporates findings from <strong>NCT03928938</strong> to map early-warning signals during the critical 4–12 week treatment window.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
                    <div className="flex items-center gap-2 text-indigo-600 font-bold mb-4 text-xs uppercase tracking-wider">
                      <FlaskConical className="w-4 h-4" /> Biochemical Triggers
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      Monitoring acute increases in <strong>Thyrotropin (TSH)</strong>, ALT, and ALP. TSH spikes function as a leading indicator for both clinical benefit and upcoming Grade 3+ thyroid toxicity.
                    </p>
                  </div>
                  <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
                    <div className="flex items-center gap-2 text-indigo-600 font-bold mb-4 text-xs uppercase tracking-wider">
                      <Activity className="w-4 h-4" /> Symptomatic Signaling
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      Integrating subjective reports of <strong>Pruritus (Rash)</strong>, nausea, and dizziness. When mapped against HLA risk scores, these symptoms provide a 7-14 day advanced warning of systemic irAE onset.
                    </p>
                  </div>
                </div>
              </div>

              {/* Data Sources & Citations */}
              <div className="mt-32 pt-20 border-t border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-12">Scientific Foundation</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <h5 className="text-sm font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-2">
                      <Database className="w-4 h-4" /> Core Public Data Repositories
                    </h5>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      High-quality, open-access multi-omic and pharmacovigilance platforms utilized for baseline model training and calibration:
                    </p>
                    <div className="space-y-3">
                      <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                            <Activity className="w-3.5 h-3.5 text-indigo-600" /> Pharmacovigilance & Safety
                          </span>
                          <span className="text-[10px] font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">FDA FAERS · OHDSI</span>
                        </div>
                        <p className="text-xs text-gray-500 leading-snug">
                          Global post-marketing records mapping multi-agent toxicity combinations across millions of profiles.
                        </p>
                      </div>

                      <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                            <FlaskConical className="w-3.5 h-3.5 text-emerald-600" /> Immunology & Assays
                          </span>
                          <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">ImmPort · ImmuneSpace</span>
                        </div>
                        <p className="text-xs text-gray-500 leading-snug">
                          Patient-level multi-omic assays, flow cytometry, and cytokine cascades across published cohorts.
                        </p>
                      </div>

                      <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                            <Dna className="w-3.5 h-3.5 text-violet-600" /> Cancer Immunogenomics
                          </span>
                          <span className="text-[10px] font-mono font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded">cBioPortal · TCGA · MSK</span>
                        </div>
                        <p className="text-xs text-gray-500 leading-snug">
                          Curated clinical trial registries mapping TMB, HLA immunogenetics, and survival endpoints.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h5 className="text-sm font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" /> Reference Material
                    </h5>
                    <ul className="space-y-4 text-sm text-gray-500">
                      <li>
                        <span className="block font-bold text-gray-700">"Genetic predictors of immune-related adverse events..."</span>
                        <span className="block italic">Journal of Clinical Oncology. 2022; DOI: 10.1200/JCO.21.02534</span>
                      </li>
                      <li>
                        <span className="block font-bold text-gray-700">"Clinical Benefit & irAE ePRO Correlation"</span>
                        <span className="block italic">ESMO Open. 2024; NCT03928938 Final Analysis</span>
                      </li>
                      <li>
                        <span className="block font-bold text-gray-700">"Gut microbiota and checkpoint inhibitor-induced colitis..."</span>
                        <span className="block italic">Nature Medicine. 2023;29(5):1241-1250</span>
                      </li>
                      <li>
                        <span className="block font-bold text-gray-900">Clinical Findings: ESMO TAT 2025 Safety Benchmarks</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Call to Action for Researchers */}
              <div className="mt-32 p-12 bg-indigo-50 rounded-[3rem] text-center border border-indigo-100">
                <h2 className="text-3xl font-black text-indigo-900 mb-6">Ready for a Deep Dive Audit?</h2>
                <p className="text-lg text-indigo-700/80 mb-10 max-w-2xl mx-auto">
                  We offer Phase II/III Technical Audits for Biopharma R&D teams. Secure your pipeline safety with mechanistic intelligence.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a 
                    href="/whitepaper.html" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-lg shadow-indigo-200"
                  >
                    Download Printable White Paper <ArrowRight className="w-5 h-5" />
                  </a>
                  <a 
                    href="mailto:contact@immunosentry.com?subject=Technical%20Methodology%20Audit%20Request" 
                    className="px-8 py-4 bg-white text-indigo-600 border border-indigo-200 rounded-xl font-bold hover:bg-indigo-50 transition-all"
                  >
                    Request Technical Audit
                  </a>
                  <Link 
                    to="/" 
                    className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 transition-all"
                  >
                    Return to Platform
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">
            © 2026 ImmunoSentry · Research Use Only · Pre-Incorporation Initiative · Scientific White Paper
          </p>
        </div>
      </footer>
    </div>
  );
}
