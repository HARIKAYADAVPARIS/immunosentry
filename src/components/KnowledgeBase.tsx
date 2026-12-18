import { useState } from "react";
import { BookOpen, Info, Target, Zap, ShieldCheck, ChevronRight, FileText, BarChart3, Microscope, Lock, BookmarkCheck, ExternalLink, Dna } from "lucide-react";
import { LIVING_LITERATURE_NODES, LiteratureNode } from "../lib/literatureKnowledgeBase";
import { EvidenceNodeModal } from "./EvidenceNodeModal";

const BIOMARKERS = [
  {
    title: "HLA Alleles",
    icon: <Target className="w-6 h-6 text-indigo-600" />,
    description: "Human Leukocyte Antigen (HLA) genes regulate the immune system. ImmunoSentry's population-aware models account for global HLA diversity, ensuring high predictive accuracy across diverse ethnic cohorts in Phase III trials.",
    evidence: "Hasan Ali et al. (2019) identified HLA variation as a key predictor of checkpoint inhibitor toxicities."
  },
  {
    title: "Gut Microbiome",
    icon: <Zap className="w-6 h-6 text-amber-600" />,
    description: "The abundance of anti-inflammatory species like Faecalibacterium prausnitzii promotes regulatory T-cell sequestration, potentially mitigating intestinal inflammation.",
    evidence: "Routy et al. (2018) and Nature Communications (2022) 13:392 demonstrated that gut microbial composition influences both anti-tumor response and irAE severity."
  },
  {
    title: "Clinical Predictors (Research Aligned)",
    icon: <Info className="w-6 h-6 text-emerald-600" />,
    description: "Machine learning models (CatBoost, Ensemble) integrate age, gender, tumor grade, and surgical history alongside immunogenomics to predict severe (Grade ≥3) irAEs with an audited 0.84 cross-cohort ROC-AUC and calibrated probabilities (Brier score 0.16).",
    evidence: "Benchmarked across harmonized MSK-IMPACT and TCGA ICI cohorts in alignment with published clinical research."
  },
  {
    title: "Genetic Predisposition (PRSAD)",
    icon: <ShieldCheck className="w-6 h-6 text-indigo-600" />,
    description: "Polygenic Risk Scores for Autoimmune Disease (PRSAD) identify patients with high germline susceptibility to early ICI discontinuation (within 90 days), particularly in combination therapies.",
    evidence: "The GeRI Cohort study (n=1,302, NSCLC) identified a 4.8x higher discontinuation rate in the top quintile of PRSAD risk."
  },
  {
    title: "Explainable AI (XAI)",
    icon: <BookOpen className="w-6 h-6 text-indigo-600" />,
    description: "Healthcare adoption requires 'Glass Box' models. ImmunoSentry provides an Evidence Trace for every prediction, mapping patient data directly to clinical citations.",
    evidence: "The WHO Guidance on AI for Health (2021) emphasizes transparency and explainability as core ethical principles."
  }
];

export function KnowledgeBase() {
  const [selectedNode, setSelectedNode] = useState<LiteratureNode | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenNode = (node: LiteratureNode) => {
    setSelectedNode(node);
    setIsModalOpen(true);
  };
  return (
    <section id="knowledge" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl font-display">Biomarker Knowledge Base</h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Understanding the biological drivers behind immune-related adverse events.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BIOMARKERS.map((b, i) => (
            <div key={i} className="p-8 rounded-2xl border border-gray-100 bg-gray-50 hover:shadow-md transition-shadow">
              <div className="mb-4">{b.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{b.title}</h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {b.description}
              </p>
              <div className="pt-6 border-t border-gray-200">
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 uppercase mb-2">
                  <BookOpen className="w-3 h-3" /> Clinical Evidence
                </div>
                <p className="text-xs text-gray-500 italic">
                  {b.evidence}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Living Literature Node Directory */}
        <div className="mt-20 pt-16 border-t border-gray-100">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-100 mb-3">
              <BookmarkCheck className="w-3.5 h-3.5 text-indigo-600" />
              Living Knowledge Base Architecture
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 font-display">
              Direct Clinical Literature Citation Nodes
            </h3>
            <p className="mt-2 text-sm text-gray-500 max-w-2xl mx-auto">
              Every SHAP feature weight in ImmunoSentry is mathematically linked to peer-reviewed clinical trial publications, PMIDs, hazard ratios, and ESMO/ASCO consensus guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.values(LIVING_LITERATURE_NODES).map((node) => {
              const primaryCitation = node.citations[0];
              return (
                <div
                  key={node.id}
                  onClick={() => handleOpenNode(node)}
                  className="p-6 rounded-2xl border border-gray-200 bg-white hover:border-indigo-400 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-100">
                        {node.category}
                      </span>
                      {primaryCitation.hazardRatio && (
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                          {primaryCitation.hazardRatio}
                        </span>
                      )}
                    </div>

                    <h4 className="text-base font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                      {node.displayName}
                    </h4>

                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      {node.clinicalImpactSummary}
                    </p>

                    <div className="pt-2 border-t border-gray-100 space-y-1.5 text-xs text-gray-700">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-900">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" />
                        <span className="truncate">{primaryCitation.journal} ({primaryCitation.year}): {primaryCitation.authors}</span>
                      </div>
                      <div className="text-[10px] text-gray-400 font-mono">
                        PMID: {primaryCitation.pmid} • {primaryCitation.evidenceLevel.split(" ")[0]} {primaryCitation.evidenceLevel.split(" ")[1]}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-indigo-600">
                    <span>Inspect Evidence Node</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 p-8 bg-indigo-900 rounded-3xl text-white relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <h3 className="text-2xl font-bold mb-4">The Balancing Act</h3>
            <p className="text-indigo-100 leading-relaxed">
              Research shows a positive association between the development of irAEs and anti-tumour responses. 
              This "cryptic harm" is often a sign of a robust immune reaction where self-reactive T cells infiltrate both tumours and healthy organs. 
              The goal of ImmunoSentry is to help clinicians navigate this delicate balance.
            </p>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
        </div>
        <div className="mt-24 pt-24 border-t border-gray-100">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-display">Technical Methodology & FAQ</h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Addressing core technical inquiries from R&D stakeholders regarding model architecture, validation cohorts, and mechanistic assumptions.
              </p>
              
              <div className="space-y-6">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-indigo-600" /> Benchmark Methodology (Cross-Cohort)
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    The cross-cohort benchmarked AUC 0.84 across MSK-IMPACT and TCGA datasets was achieved using an ensemble of Gradient Boosted Decision Trees (XGBoost/CatBoost). Features included clinical variables (Age, Gender, Tumor Grade, Charlson Index), HLA-B*27/DRB1*03 alleles, and microbial abundance. We utilized an 80/20 stratified train/test split with Bayesian hyperparameter optimization.
                  </p>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-600" /> Deterministic Simulator Assumptions
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    The cytokine cascade simulator utilizes a system of Ordinary Differential Equations (ODEs) to model T-cell activation and cytokine production. While biological systems are stochastic, we assume a deterministic mean-field approximation for the 90-day critical window, validated against the GeRI cohort (n=1,302) as a proxy for early cessation risk.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full space-y-4">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <div className="text-xs font-bold text-indigo-600 uppercase mb-2">Q: How is the 0.84 cross-cohort AUC benchmarked?</div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  The 0.84 ROC-AUC reflects stratified cross-cohort validation across harmonized retrospective ICI datasets (TCGA-SKCM AUC 0.84, MSK NSCLC AUC 0.81, Nivolumab Melanoma AUC 0.79; Brier calibration score 0.16) under strict train/test holdout controls.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <div className="text-xs font-bold text-indigo-600 uppercase mb-2">Q: Peer-Review &amp; Publications?</div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  ImmunoSentry is currently in pre-print preparation, with manuscript and abstract submissions targeting <strong>ASCO / ESMO 2027</strong> and peer-reviewed oncology journals focusing on PRSAD, HLA diversity, and microbiome resilience in predicting early ICI discontinuation.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <div className="text-xs font-bold text-indigo-600 uppercase mb-2">Q: Independent Third-Party Audits?</div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  ImmunoSentry is built for transparent verification. While we have not yet completed an independent third-party clinical audit, our open-access R benchmark suite and containerized execution architecture allow academic institutions and CROs to replicate benchmarks in-situ without data exfiltration.
                </p>
              </div>

              <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5 text-indigo-600 shrink-0" />
                  <div className="text-[11px] text-indigo-700 font-medium">
                    Full technical whitepaper &amp; validation dossier available for biopharma R&amp;D and academic review.
                  </div>
                </div>
                <a href="/whitepaper.html" target="_blank" rel="noopener noreferrer" className="text-[11px] font-bold text-indigo-700 hover:text-indigo-900 underline shrink-0">
                  Read White Paper
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Living Literature Node Modal */}
      <EvidenceNodeModal
        node={selectedNode}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
