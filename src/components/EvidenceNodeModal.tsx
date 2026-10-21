import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  BookOpen, 
  ExternalLink, 
  Award, 
  Dna, 
  ShieldAlert, 
  CheckCircle2, 
  Copy, 
  Check, 
  FileText,
  BookmarkCheck
} from "lucide-react";
import { useState } from "react";
import { LiteratureNode } from "../lib/literatureKnowledgeBase";

interface EvidenceNodeModalProps {
  node: LiteratureNode | null;
  shapWeight?: number;
  isOpen: boolean;
  onClose: () => void;
}

export function EvidenceNodeModal({ node, shapWeight, isOpen, onClose }: EvidenceNodeModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen || !node) return null;

  const handleCopyCitation = (citationText: string, id: string) => {
    navigator.clipboard.writeText(citationText);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-gray-950/75 backdrop-blur-sm transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden z-10 my-8 text-gray-900"
        >
          {/* Header Banner */}
          <div className="relative bg-gradient-to-r from-gray-900 via-indigo-950 to-gray-900 p-6 sm:p-8 text-white">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {node.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                    <BookmarkCheck className="w-3 h-3" /> Living Knowledge Node
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-3">
                  {node.displayName}
                </h3>
                <p className="text-xs text-gray-300 font-mono">
                  Feature Key: <span className="text-indigo-300 font-bold">{node.featureKey}</span>
                  {shapWeight !== undefined && (
                    <span className={`ml-3 px-2 py-0.5 rounded font-mono text-[11px] font-bold ${shapWeight < 0 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-white/10 text-white'}`}>
                      SHAP Offset: {shapWeight > 0 ? `+${shapWeight}%` : `${shapWeight}%`} {shapWeight < 0 ? '(Protective)' : '(Risk Contributor)'}
                    </span>
                  )}
                </p>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 transition-all flex-shrink-0"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto space-y-6">
            
            {/* Mechanistic Biological Pathway */}
            <div className="p-5 bg-indigo-50/60 rounded-2xl border border-indigo-100 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-900 uppercase tracking-wider">
                <Dna className="w-4 h-4 text-indigo-600" />
                Biological Mechanism of Toxicity
              </div>
              <p className="text-xs sm:text-sm text-indigo-950 leading-relaxed">
                {node.biologicalMechanism}
              </p>
            </div>

            {/* Target Organs & Clinical Impact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-red-500" /> Target Organs at Elevated Risk
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {node.targetOrgans.map((organ, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-red-50 text-red-700 border border-red-100">
                      {organ}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-indigo-500" /> Consensus Recommendation
                </div>
                <p className="text-xs text-gray-700 leading-snug">
                  {node.consensusRecommendation}
                </p>
              </div>
            </div>

            {/* Direct Literature Citations */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-indigo-600" />
                  Direct Peer-Reviewed Literature Nodes ({node.citations.length})
                </h4>
                <span className="text-[10px] text-gray-400 font-medium">
                  Verified PubMed / ESMO / ASCO Trials
                </span>
              </div>

              <div className="space-y-4">
                {node.citations.map((citation) => (
                  <div
                    key={citation.id}
                    className="p-5 rounded-2xl bg-white border border-gray-200 hover:border-indigo-300 transition-all shadow-sm space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
                          {citation.journal} ({citation.year})
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {citation.evidenceLevel}
                        </span>
                      </div>

                      {/* Hazard Ratio / Effect Size Badge */}
                      {(citation.hazardRatio || citation.oddsRatio || citation.relativeRisk) && (
                        <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-amber-50 text-amber-900 border border-amber-200">
                          {citation.hazardRatio || citation.oddsRatio || citation.relativeRisk} {citation.confidenceInterval && `(${citation.confidenceInterval})`}
                        </span>
                      )}
                    </div>

                    <h5 className="text-sm font-bold text-gray-900 leading-snug">
                      "{citation.title}"
                    </h5>

                    <p className="text-xs text-gray-500 font-medium">
                      Authors: <span className="text-gray-700">{citation.authors}</span>
                    </p>

                    <div className="p-3 bg-gray-50 rounded-xl text-xs text-gray-700 leading-relaxed border border-gray-100">
                      <span className="font-bold text-gray-900 block mb-0.5">Key Trial Finding:</span>
                      {citation.keyFindings}
                      <div className="mt-2 text-[10px] text-gray-500 font-mono">
                        Cohort: {citation.cohortDescription}
                      </div>
                    </div>

                    <div className="text-[11px] text-indigo-700 font-medium flex items-center gap-1.5 pt-1">
                      <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                      Guideline Alignment: {citation.guidelinesCrossReference}
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100 text-xs">
                      <div className="flex items-center gap-3">
                        <a
                          href={citation.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-semibold"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          PubMed PMID: {citation.pmid}
                        </a>
                        <span className="text-gray-300">|</span>
                        <span className="text-gray-500 text-[11px] font-mono">DOI: {citation.doi}</span>
                      </div>

                      <button
                        onClick={() => handleCopyCitation(`${citation.authors}. "${citation.title}". ${citation.journal} (${citation.year}). PMID: ${citation.pmid}.`, citation.id)}
                        className="inline-flex items-center gap-1 text-[11px] text-gray-500 hover:text-indigo-600 font-medium transition-colors"
                      >
                        {copiedId === citation.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600 font-bold">Citation Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Citation</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Regulatory Disclaimer / SaMD Compliance */}
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 text-[11px] text-gray-500 flex items-start gap-2.5">
              <FileText className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
              <span>
                <strong>Clinical Decision Support Notice:</strong> Literature nodes are indexed according to Oxford Centre for Evidence-Based Medicine (CEBM) guidelines for transparent explainability (EU MDR Rule 11 & EU AI Act Article 13 compliance). Clinical discretion is required prior to therapeutic modification.
              </span>
            </div>

          </div>
          
          {/* Footer */}
          <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-gray-900 text-white text-xs font-bold hover:bg-gray-800 transition-colors"
            >
              Close Node Inspector
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
