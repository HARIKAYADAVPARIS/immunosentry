import { useState } from "react";
import { 
  Printer, 
  Copy, 
  Check, 
  Mail, 
  Building2, 
  Sparkles, 
  ShieldCheck, 
  ArrowLeft, 
  FileText, 
  Calendar, 
  Target, 
  Microscope, 
  Database, 
  Award, 
  Send,
  Lock,
  Cpu,
  Server,
  Layers,
  ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "./Header";

export function ProposalPage() {
  const [copiedEmail1, setCopiedEmail1] = useState(false);
  const [copiedEmail2, setCopiedEmail2] = useState(false);
  const [copiedEmail3, setCopiedEmail3] = useState(false);
  const [copiedProposalText, setCopiedProposalText] = useState(false);
  const [activeTab, setActiveTab] = useState<"proposal" | "appendix" | "emails">("proposal");

  const [meetingDate, setMeetingDate] = useState("next Thursday or a convenient time for your team");
  const [senderName, setSenderName] = useState("Harika Yadav & Krrishi Yadav");

  // Email 1: Maryline Meilland (Servier / Spartners Lead) & Julie Barbier (BioLabs)
  const email1Subject = "ImmunoSentry | Retrospective Safety Pilot Proposal for Servier & Spartners";
  const email1Body = `Dear Maryline (cc: Julie and the Spartners Team),

Thank you for organizing the Summer Business Connect at Servier & BioLabs Paris-Saclay. It was a pleasure discussing the collaborative vision for open innovation across the Paris-Saclay ecosystem.

Following our discussion, we have attached our collaboration proposal for ImmunoSentry, our predictive multi-omic safety engine for immunotherapy clinical trials.

ImmunoSentry evaluates baseline gut microbiome metagenomics, host HLA genomic variants, and early cytokine kinetics to predict severe Grade 3–4 Immune-Related Adverse Events (irAEs) fourteen to twenty-one days before clinical presentation (ROC-AUC: 0.84, PR-AUC: 0.79).

We are proposing a zero-licensing-cost retrospective pilot starting in September 2026, aligning with the return of clinical R&D teams post-August recess. The study executes entirely on-premises via a lightweight Docker container inside Servier's secure firewall, ensuring raw patient data never leaves your infrastructure. Your biostatistical leads maintain complete authority over cohort selection (100–250 historical profiles) and clinical endpoints.

We would welcome a brief 20-minute introductory call on ${meetingDate} or early September to discuss how this pilot can support Servier's active oncology pipeline.

Best regards,

${senderName}
ImmunoSentry Founding Team
harikayadavlakshmi@gmail.com`;

  // Email 2: Christophe Tallec / BioLabs Broussais & Selection Committee
  const email2Subject = "ImmunoSentry - BioLabs Broussais Extension Visit & Selection Committee Inquiry";
  const email2Body = `Dear Christophe,

Thank you for sharing details regarding the new 1,000 m² extension at BioLabs Broussais and the upcoming site visits.

Following up from the Summer Business Connect, we are very interested in joining the BioLabs Paris community and presenting ImmunoSentry to the upcoming Selection Committee alongside founding sponsors including Sanofi, Ipsen, Pfizer, Servier, and AP-HP.

ImmunoSentry is a predictive multi-omic safety engine that identifies oncology patients at high risk of severe immunotherapy toxicities weeks before clinical manifestation. Establishing our validation base within BioLabs Paris would allow us to connect our wet-lab microbial sample workflows directly with our computational benchmarking cluster.

We would appreciate the opportunity to visit the Broussais campus or join a brief visio call on ${meetingDate}. We would like to tour the new laboratory space, review the timeline for the autumn Selection Committee, and discuss potential clinical trial data synergies with the BioLabs Hôtel-Dieu initiative.

Please let us know if that timeframe works for your schedule.

Best regards,

${senderName}
ImmunoSentry Founders
harikayadavlakshmi@gmail.com`;

  // Email 3: Direct Paris-Saclay / Biopharma R&D Collaboration Lead Outreach
  const email3Subject = "Predictive Safety Biomarker Collaboration | ImmunoSentry Pilot Proposal";
  const email3Body = `Dear Clinical R&D Team,

Following our participation at the Paris-Saclay Summer Business Connect, we are writing to propose a collaborative retrospective validation study for ImmunoSentry, our AI-driven predictive safety engine for immunotherapy trials.

ImmunoSentry identifies oncology patients at high risk of developing severe Grade 3–4 Immune-Related Adverse Events fourteen to twenty-one days before clinical presentation. By evaluating baseline gut microbiome profiles, host HLA genomic risk variants, and early serological cytokine trends, the engine helps clinical trial teams anticipate toxicities rather than reacting after symptoms appear.

We offer a straightforward retrospective pilot structure with zero upfront software licensing fees. Your clinical leads select the historical patient cohort and pre-specify the target endpoints. The software runs fully containerized on your local servers, meaning raw clinical and genomic files remain safely inside your corporate firewall. Upon completion, we deliver a comprehensive biostatistical report with ROC-AUC, PR-AUC, and calibration metrics, and we welcome the opportunity to co-author a peer-reviewed publication with your team.

We would be glad to schedule a brief introductory call on ${meetingDate} to walk through the technical methodology and explore how this pilot could support your active clinical programs.

Best regards,

${senderName}
ImmunoSentry R&D Team
harikayadavlakshmi@gmail.com`;

  const proposalTextPlain = `================================================================================
IMMUNOSENTRY CLINICAL COLLABORATION PROPOSAL
Predictive Multi-Omic Safety Stratification Engine for Immunotherapy Trials
Target Ecosystem: Paris-Saclay Innovation Hub & Biopharma R&D Partners
Reference: IS-PS-2026-PILOT | Date: September 2026 (Autumn Kickoff)
================================================================================

1. CLINICAL CONTEXT & OBJECTIVE
--------------------------------
Severe Immune-Related Adverse Events, including colitis, myocarditis, pneumonitis, and hepatitis, develop in 30% to 50% of patients receiving immune checkpoint inhibitors or bispecific antibodies. Severe Grade 3–4 toxicities frequently force trial investigators to lower doses, pause dosing, or permanently discontinue therapy, which compromises patient survival and endangers clinical development programs.

ImmunoSentry is a predictive safety stratification engine designed to identify patients at risk of developing Grade 3–4 toxicities fourteen to twenty-one days before clinical symptoms manifest. By evaluating baseline gut microbiome metagenomics, host HLA genomic risk variants, and early inflammatory cytokine kinetics, ImmunoSentry achieves a Receiver Operating Characteristic AUC of 0.84 and a Precision-Recall AUC of 0.79 across benchmarked retrospective datasets.

Following our participation in the Paris-Saclay Summer Business Connect, we invite biopharma R&D teams to participate in a zero-software-licensing-cost retrospective validation pilot launching in September 2026, aligning with the return of clinical teams post-August recess. This study allows partner teams to evaluate model performance on historical trial cohorts under an on-premises container deployment.

2. STRATEGIC ALIGNMENT FOR BIOPHARMA PARTNERS
----------------------------------------------
Partner R&D leads retain full control over trial cohort selection and endpoint definition. Your biostatistical and clinical leads select the historical cohort (typically 100 to 250 anonymized patient profiles) and specify the clinical endpoints that align with your pipeline priorities.

Patient data remains completely secure inside your corporate network. ImmunoSentry is deployed as an isolated Docker container running ONNX computational models locally on your servers. Raw patient files, genomic sequences, and clinical records never cross your corporate firewall.

The platform provides interpretable decision support with actionable lead time. Model outputs deliver patient-level SHAP feature attributions that explain how microbial dysbiosis, host genomic risk alleles, and systemic cytokine surges contribute to each predicted risk score.

The retrospective pilot is offered without any software licensing fee. It is structured as a collaborative research initiative with optional co-authored scientific publications and a clear path toward prospective trial integration.

3. PHASED TIMELINES & 12-WEEK PILOT ROADMAP TABLE (SEPTEMBER KICKOFF)
-------------------------------------------------------------------
+-----------------------------------+--------------------+----------------------------------------------------+----------------------------------------------------+
| Phase & Name                      | Calendar Timeline  | Core Focus & Objectives                            | Key Deliverables & Milestones                      |
+-----------------------------------+--------------------+----------------------------------------------------+----------------------------------------------------+
| Phase 1: Protocol & Setup         | Weeks 1–3          | Our biostatistics team works closely with your     | Approved statistical protocol, mapped data schema, |
|                                   | (September 2026)   | clinical leads post-August recess to finalize the  | verified on-premises Docker environment, and       |
|                                   |                    | study protocol, map variables, and deploy Docker.  | completed dry-run data ingestion test.             |
+-----------------------------------+--------------------+----------------------------------------------------+----------------------------------------------------+
| Phase 2: Inference & Calibration  | Weeks 4–8          | The containerized engine executes local model      | Automated local risk scores, ROC-AUC and PR-AUC    |
|                                   | (October 2026)     | inference across the historical cohort and computes | performance metrics, feature contribution graphs,  |
|                                   |                    | exact receiver operating characteristic metrics.   | and model calibration plots.                       |
+-----------------------------------+--------------------+----------------------------------------------------+----------------------------------------------------+
| Phase 3: Evaluation & Strategy    | Weeks 9–12         | We compile and present a comprehensive report to   | Final biostatistical validation report, executive  |
|                                   | (November 2026)    | your R&D leadership, review prospective biomarker  | presentation to R&D leadership, joint manuscript   |
|                                   |                    | options, and outline joint publication goals.      | outline, and companion biomarker roadmap.          |
+-----------------------------------+--------------------+----------------------------------------------------+----------------------------------------------------+

4. COMMERCIAL CO-DEVELOPMENT PATHWAY
------------------------------------
Stage 1 begins with the zero-licensing-cost retrospective validation pilot in September 2026 to confirm model accuracy on historical partner datasets.

Stage 2 offers optional integration into active Phase I and Phase II trials as an exploratory pre-screening tool to identify high-risk patients prior to dosing.

Stage 3 enables long-term companion diagnostic co-development, where ImmunoSentry can be co-developed as a Software-as-a-Medical-Device companion diagnostic alongside targeted oncology therapeutics.

Contact Information:
Harika Yadav & Krrishi Yadav
ImmunoSentry R&D Team | Email: harikayadavlakshmi@gmail.com`;

  const copyToClipboard = (text: string, setFn: (val: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setFn(true);
    setTimeout(() => setFn(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans print:bg-white print:text-black">
      {/* Header component for web navigation */}
      <div className="print:hidden">
        <Header />
      </div>

      {/* Print Styling */}
      <style>{`
        @media print {
          body {
            background-color: #ffffff !important;
            color: #000000 !important;
            font-size: 11pt !important;
            line-height: 1.5 !important;
          }
          .print\\:hidden { display: none !important; }
          .print\\:block { display: block !important; }
          .print\\:p-0 { padding: 0 !important; }
          @page {
            margin: 1.5cm;
            size: A4 portrait;
          }
        }
      `}</style>

      {/* Top Banner Bar */}
      <div className="bg-slate-800/90 border-b border-slate-700/80 sticky top-20 z-40 backdrop-blur-md print:hidden">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to="/strategy" className="text-slate-400 hover:text-white text-xs font-semibold flex items-center gap-1 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Strategy Deck
            </Link>
            <span className="h-4 w-px bg-slate-700" />
            <span className="text-xs font-mono font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
              PARIS-SACLAY & BIOPHARMA COLLABORATION SUITE
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-slate-900 p-1 rounded-xl border border-slate-700 flex text-xs">
              <button
                onClick={() => setActiveTab("proposal")}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 ${
                  activeTab === "proposal" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-white"
                }`}
              >
                <FileText className="w-3.5 h-3.5" /> Executive Proposal
              </button>
              <button
                onClick={() => setActiveTab("appendix")}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 ${
                  activeTab === "appendix" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-white"
                }`}
              >
                <Microscope className="w-3.5 h-3.5" /> Tech & Biomarkers
              </button>
              <button
                onClick={() => setActiveTab("emails")}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 ${
                  activeTab === "emails" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-white"
                }`}
              >
                <Mail className="w-3.5 h-3.5" /> Email Drafts
              </button>
            </div>

            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-emerald-900/30 flex items-center gap-2"
            >
              <Printer className="w-4 h-4" /> Save / Print PDF
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 print:p-0 print:max-w-none">
        
        {/* TAB 1: EXECUTIVE PROPOSAL */}
        {activeTab === "proposal" && (
          <div className="block">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden print:bg-white print:border-none print:shadow-none">
              
              {/* Header Letterhead */}
              <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-b border-indigo-500/20 p-8 sm:p-10 print:bg-white print:border-b-2 print:border-indigo-900 print:p-0 print:pb-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-400 p-0.5 shadow-lg shadow-indigo-500/20 print:border print:border-black">
                      <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center print:bg-white">
                        <ShieldCheck className="w-6 h-6 text-emerald-400 print:text-indigo-900" />
                      </div>
                    </div>
                    <div>
                      <h1 className="text-2xl font-black tracking-tight text-white font-display print:text-slate-900">
                        IMMUNOSENTRY
                      </h1>
                      <p className="text-[11px] font-mono text-emerald-400 font-bold uppercase tracking-widest print:text-indigo-800">
                        Predictive Multi-Omic Safety Engine
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right text-xs font-mono text-slate-400 space-y-0.5 print:text-slate-700">
                    <p className="font-bold text-slate-200 print:text-slate-900">Doc Ref: <span className="text-indigo-400 print:text-indigo-900">IS-PS-2026-PILOT</span></p>
                    <p>Date: September 2026 (Post-August Recess)</p>
                    <p>Paris-Saclay Innovation Ecosystem</p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap justify-between items-center text-xs text-slate-300 gap-4 print:border-slate-300 print:text-slate-800">
                  <div>
                    <span className="font-bold text-slate-400 uppercase tracking-wider block text-[10px] print:text-slate-600">PREPARED BY</span>
                    <p className="font-bold text-white print:text-slate-900">Harika Yadav & Krrishi Yadav (ImmunoSentry R&D)</p>
                    <p className="text-slate-400 print:text-slate-700">harikayadavlakshmi@gmail.com</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-400 uppercase tracking-wider block text-[10px] print:text-slate-600">TARGET PARTNERS</span>
                    <p className="font-bold text-white print:text-slate-900">Paris-Saclay Oncology R&D Hub & Biopharma Leaders</p>
                    <p className="text-slate-400 print:text-slate-700">Clinical Trial R&D & Translational Safety</p>
                  </div>
                </div>
              </div>

              {/* Proposal Content */}
              <div className="p-8 sm:p-10 space-y-8 text-slate-300 print:p-0 print:pt-6 print:text-black">
                
                <div className="space-y-2 border-b border-slate-800/80 pb-6 print:border-slate-300">
                  <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono font-bold tracking-wider uppercase print:bg-slate-100 print:text-indigo-900 print:border-slate-300">
                    Collaborative Retrospective Validation Framework
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-display print:text-black">
                    Retrospective Pilot Proposal: Integrating ImmunoSentry as a Predictive Toxicity Biomarker in Immunotherapy Trials
                  </h2>
                </div>

                {/* Section 1 */}
                <section className="space-y-3">
                  <h3 className="text-base font-bold text-emerald-400 flex items-center gap-2 font-display print:text-indigo-900">
                    <Target className="w-4 h-4 text-emerald-400 print:text-indigo-900" />
                    1. Clinical Context & Objective
                  </h3>
                  <p className="text-slate-300 leading-relaxed text-xs sm:text-sm print:text-slate-900">
                    Severe Immune-Related Adverse Events (irAEs—colitis, myocarditis, pneumonitis, hepatitis) strike <strong className="text-white print:text-black">30% to 50%</strong> of patients treated with immune checkpoint inhibitors or bispecific antibodies. Grade 3–4 toxicities frequently force trial dose reductions, treatment discontinuation, or premature trial failure.
                  </p>
                  <p className="text-slate-300 leading-relaxed text-xs sm:text-sm print:text-slate-900">
                    <strong className="text-white print:text-black">ImmunoSentry</strong> predicts Grade 3–4 irAE onset <strong className="text-emerald-400 print:text-indigo-900">14 to 21 days prior to clinical presentation</strong>. Following our participation in the Paris-Saclay business connect, we offer a <strong>zero-software-licensing-cost retrospective pilot</strong> to validate ImmunoSentry on historical biopharma clinical trial cohorts.
                  </p>
                </section>

                {/* Section 2 */}
                <section className="space-y-3">
                  <h3 className="text-base font-bold text-indigo-400 flex items-center gap-2 font-display print:text-indigo-900">
                    <Sparkles className="w-4 h-4 text-indigo-400 print:text-indigo-900" />
                    2. Strategic Alignment & Technical Safeguards for Biopharma Partners
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2 print:bg-slate-50 print:border-slate-300">
                      <div className="font-bold text-white flex items-center gap-2 print:text-black">
                        <Building2 className="w-4 h-4 text-indigo-400 print:text-indigo-900" /> Partner-Led Cohort Co-Design
                      </div>
                      <p className="text-slate-300 leading-relaxed print:text-slate-800">
                        Your clinical and biostatistical leads maintain complete authority over cohort selection. Partner teams select historical trials encompassing 100 to 250 patient profiles and pre-specify primary toxicological endpoints that directly inform active pipeline development.
                      </p>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2 print:bg-slate-50 print:border-slate-300">
                      <div className="font-bold text-white flex items-center gap-2 print:text-black">
                        <Lock className="w-4 h-4 text-emerald-400 print:text-indigo-900" /> On-Premises Data Security
                      </div>
                      <p className="text-slate-300 leading-relaxed print:text-slate-800">
                        The entire inference pipeline is deployed as an isolated, lightweight Docker container with ONNX computational graphs. Execution takes place locally within your corporate network firewall, guaranteeing that raw genomic, microbiome, or patient records never leave your infrastructure.
                      </p>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2 print:bg-slate-50 print:border-slate-300">
                      <div className="font-bold text-white flex items-center gap-2 print:text-black">
                        <Award className="w-4 h-4 text-amber-400 print:text-indigo-900" /> Precision-Recall Optimization
                      </div>
                      <p className="text-slate-300 leading-relaxed print:text-slate-800">
                        ImmunoSentry is specifically calibrated for highly imbalanced clinical trial toxicity datasets. By maintaining a Precision-Recall AUC of 0.79, the model minimizes false alarms while reliably isolating true high-risk patient subgroups prior to severe disease onset.
                      </p>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2 print:bg-slate-50 print:border-slate-300">
                      <div className="font-bold text-white flex items-center gap-2 print:text-black">
                        <Microscope className="w-4 h-4 text-cyan-400 print:text-indigo-900" /> Transparent Biological Interpretability
                      </div>
                      <p className="text-slate-300 leading-relaxed print:text-slate-800">
                        Every patient risk score is paired with SHAP feature attribution metrics. Clinical researchers receive clear visual breakdowns showing how specific gut species shifts, host HLA alleles, and early cytokine surges contribute to individual risk projections.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Section 3 */}
                <section className="space-y-4">
                  <h3 className="text-base font-bold text-emerald-400 flex items-center gap-2 font-display print:text-indigo-900">
                    <Calendar className="w-4 h-4 text-emerald-400 print:text-indigo-900" />
                    3. Phased Timelines & 12-Week Pilot Execution Matrix
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed print:text-slate-900">
                    The retrospective pilot is structured into three consecutive four-week phases. Each phase establishes clear operational milestones to deliver comprehensive statistical validation with minimal demand on partner engineering resources.
                  </p>

                  <div className="border border-slate-800 rounded-xl overflow-hidden print:border-slate-300 shadow-xl">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead className="bg-slate-900 text-slate-200 uppercase font-mono font-bold print:bg-slate-200 print:text-black">
                        <tr>
                          <th className="p-3 border-b border-r border-slate-800 print:border-slate-300 w-1/5">Phase & Name</th>
                          <th className="p-3 border-b border-r border-slate-800 print:border-slate-300 w-1/6">Timeline</th>
                          <th className="p-3 border-b border-r border-slate-800 print:border-slate-300 w-1/3">Core Focus & Objectives</th>
                          <th className="p-3 border-b border-slate-800 print:border-slate-300">Key Deliverables & Milestones</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 print:divide-slate-300 text-slate-300 print:text-black">
                        <tr className="hover:bg-slate-900/40">
                          <td className="p-3 font-bold text-indigo-400 border-r border-slate-800/60 print:border-slate-300 print:text-indigo-900">
                            Phase 1: Protocol & Deployment Setup
                          </td>
                          <td className="p-3 font-mono border-r border-slate-800/60 print:border-slate-300">
                            <span className="block font-bold text-white print:text-black">Weeks 1–3</span>
                            <span className="text-[10px] text-indigo-400 print:text-indigo-800">Sept 2026 (Kickoff)</span>
                          </td>
                          <td className="p-3 leading-relaxed border-r border-slate-800/60 print:border-slate-300">
                            Our biostatistics team works closely with your clinical leads post-August recess to finalize the study protocol, align clinical variables with our input schema, and deploy the isolated Docker container on your secure local server.
                          </td>
                          <td className="p-3 leading-relaxed">
                            Approved statistical protocol, mapped data schema, verified on-premises Docker environment, and completed dry-run data ingestion test.
                          </td>
                        </tr>
                        <tr className="hover:bg-slate-900/40">
                          <td className="p-3 font-bold text-emerald-400 border-r border-slate-800/60 print:border-slate-300 print:text-indigo-900">
                            Phase 2: Local Inference & Statistical Calibration
                          </td>
                          <td className="p-3 font-mono border-r border-slate-800/60 print:border-slate-300">
                            <span className="block font-bold text-white print:text-black">Weeks 4–8</span>
                            <span className="text-[10px] text-emerald-400 print:text-emerald-800">Oct 2026</span>
                          </td>
                          <td className="p-3 leading-relaxed border-r border-slate-800/60 print:border-slate-300">
                            The containerized engine executes model inference locally across the historical trial cohort, performs 1,000 bootstrap validation iterations, and computes exact receiver operating characteristic and precision-recall metrics.
                          </td>
                          <td className="p-3 leading-relaxed">
                            Automated local risk scores, ROC-AUC and PR-AUC performance metrics, feature contribution graphs (SHAP values), and model calibration plots.
                          </td>
                        </tr>
                        <tr className="hover:bg-slate-900/40">
                          <td className="p-3 font-bold text-amber-400 border-r border-slate-800/60 print:border-slate-300 print:text-indigo-900">
                            Phase 3: Executive Review & Co-Development Roadmap
                          </td>
                          <td className="p-3 font-mono border-r border-slate-800/60 print:border-slate-300">
                            <span className="block font-bold text-white print:text-black">Weeks 9–12</span>
                            <span className="text-[10px] text-amber-400 print:text-amber-800">Nov 2026</span>
                          </td>
                          <td className="p-3 leading-relaxed border-r border-slate-800/60 print:border-slate-300">
                            We compile and present a comprehensive biostatistical evaluation report to your clinical R&D leadership, review prospective trial biomarker integration options, and outline joint scientific publication goals.
                          </td>
                          <td className="p-3 leading-relaxed">
                            Final biostatistical validation report, executive presentation to R&D leadership, joint manuscript outline, and a proposed Phase I/II companion biomarker roadmap.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Section 4 */}
                <section className="space-y-3">
                  <h3 className="text-base font-bold text-indigo-400 flex items-center gap-2 font-display print:text-indigo-900">
                    <Send className="w-4 h-4 text-indigo-400 print:text-indigo-900" />
                    4. Commercial Co-Development Pathway
                  </h3>
                  <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-3 print:bg-slate-50 print:border-slate-300 text-xs text-slate-300 print:text-slate-900 leading-relaxed">
                    <p>
                      <strong className="text-emerald-400 print:text-indigo-900">Stage 1: Retrospective Validation Pilot.</strong> The study is conducted with zero software licensing fees to validate model accuracy on historical partner cohorts under an on-premises deployment.
                    </p>
                    <p>
                      <strong className="text-indigo-400 print:text-indigo-900">Stage 2: Active Trial Safety Stratification.</strong> Following successful validation, ImmunoSentry can be integrated into upcoming Phase I and Phase II trials as an exploratory pre-screening biomarker tool to identify patients at elevated risk prior to dosing.
                    </p>
                    <p>
                      <strong className="text-amber-400 print:text-indigo-900">Stage 3: Companion Diagnostic (CDx) Co-Development.</strong> For high-priority therapeutic assets, ImmunoSentry can be co-developed alongside the drug candidate as a Software-as-a-Medical-Device companion diagnostic under a joint regulatory strategy.
                    </p>
                  </div>
                </section>

                {/* Sign-Off */}
                <div className="pt-6 border-t border-slate-800 print:border-slate-400 flex justify-between items-end text-xs">
                  <div className="space-y-0.5 text-slate-400 print:text-slate-800">
                    <p className="font-bold text-white print:text-black">IMMUNOSENTRY R&D TEAM</p>
                    <p>Harika Yadav & Krrishi Yadav</p>
                    <p className="font-mono text-indigo-400 print:text-indigo-900">Email: harikayadavlakshmi@gmail.com</p>
                  </div>
                  <div className="text-right text-slate-500 font-mono print:text-slate-700">
                    <p>ImmunoSentry Technologies</p>
                    <p>Paris-Saclay Innovation Ecosystem</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TECH & BIOMARKERS */}
        {activeTab === "appendix" && (
          <div className="space-y-6 print:block">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
              
              <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
                <div>
                  <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-bold tracking-wider uppercase">
                    TECHNICAL SPECIFICATIONS
                  </span>
                  <h2 className="text-xl font-bold text-white mt-1">
                    Multi-Omic Inputs & On-Premises Container Workflow
                  </h2>
                </div>
                <Microscope className="w-7 h-7 text-cyan-400 hidden sm:block" />
              </div>

              {/* Biomarkers */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-emerald-400 border-b border-slate-800 pb-2">
                    <Database className="w-4 h-4" /> Gut Microbiome Metagenomics
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    Evaluates taxonomic species composition, focusing on key keystone taxa such as <em>Akkermansia muciniphila</em> and <em>Faecalibacterium prausnitzii</em>, while measuring baseline Shannon alpha-diversity declines and short-chain fatty acid metabolic gene pathways.
                  </p>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-indigo-400 border-b border-slate-800 pb-2">
                    <Cpu className="w-4 h-4" /> Host Genomic Profiling
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    Screens major histocompatibility complex class II risk alleles, specifically targeting HLA-DRB1*11:01 and HLA-DQB1*03:01, alongside functional single nucleotide polymorphisms across CTLA-4 promoter and PDCD1 intronic regions.
                  </p>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-amber-400 border-b border-slate-800 pb-2">
                    <Layers className="w-4 h-4" /> Serological Cytokine Kinetics
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    Tracks early kinetic rate-of-change across inflammatory cytokines including interleukin-6, TNF-alpha, CXCL10, soluble checkpoint shedding dynamics (sTIM-3, sPD-L1), and high-sensitivity C-reactive protein multipliers.
                  </p>
                </div>
              </div>

              {/* Docker steps */}
              <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 text-xs space-y-3">
                <p className="font-bold text-white text-sm">On-Premises Container Execution Protocol</p>
                <p className="text-slate-300 leading-relaxed">
                  To ensure complete compliance with European data privacy regulations (GDPR) and corporate data security policies, the ImmunoSentry evaluation pipeline executes entirely inside your firewall.
                </p>
                <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800/80 font-mono text-[11px] space-y-1.5 text-slate-300">
                  <p><span className="text-indigo-400 font-bold">1. Container Retrieval:</span> Partner IT pulls the container image via <code className="text-emerald-400">docker pull registry.immunosentry.io/pilot:v2.4</code>.</p>
                  <p><span className="text-indigo-400 font-bold">2. Local Volume Mounting:</span> Anonymized cohort data is mounted locally using read-only flags (<code className="text-emerald-400">-v /partner/clinical_data:/data:ro</code>).</p>
                  <p><span className="text-indigo-400 font-bold">3. Local Model Inference:</span> Model inference executes entirely on-premises without generating any outbound network traffic.</p>
                  <p><span className="text-indigo-400 font-bold">4. Report Generation:</span> The system generates local PDF and HTML biostatistical reports containing ROC/PR curves, confusion matrices, and SHAP feature attribution graphs.</p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 3: EMAIL DRAFTS */}
        {activeTab === "emails" && (
          <div className="space-y-6 print:hidden">
            
            {/* Variable Tweaker */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
              <h3 className="text-xs font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Customize Email Variables
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1 font-mono">Proposed Meeting Date / Timeframe:</label>
                  <input
                    type="text"
                    value={meetingDate}
                    onChange={(e) => setMeetingDate(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-mono">Sender Sign-Off Names:</label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Email 1 */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 font-mono text-xs font-bold uppercase">
                    EMAIL 1: BIOLABS / SPARTNERS FOLLOW-UP
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">
                    Follow-Up to Julie Barbier & Maryline Meilland
                  </h3>
                </div>

                <button
                  onClick={() => copyToClipboard(`Subject: ${email1Subject}\n\n${email1Body}`, setCopiedEmail1)}
                  className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5"
                >
                  {copiedEmail1 ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedEmail1 ? "Copied!" : "Copy Email 1"}
                </button>
              </div>

              <div className="text-xs font-mono bg-slate-900/90 p-3 rounded-lg border border-slate-800 text-slate-300 space-y-1">
                <p><span className="text-slate-500">To:</span> Julie Barbier (BioLabs Paris-Saclay) & Maryline Meilland (Servier / Spartners Lead)</p>
                <p><span className="text-slate-500">Subject:</span> {email1Subject}</p>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-xs text-slate-300 leading-relaxed bg-slate-900 p-4 rounded-lg border border-slate-800/80">
                {email1Body}
              </pre>
            </div>

            {/* Email 2 */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-xs font-bold uppercase">
                    EMAIL 2: BIOLABS BROUSSAIS & SELECTION COMMITTEE
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">
                    Direct Outreach to Christophe Tallec (Site Director, BioLabs Hôtel-Dieu)
                  </h3>
                </div>

                <button
                  onClick={() => copyToClipboard(`Subject: ${email2Subject}\n\n${email2Body}`, setCopiedEmail2)}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5"
                >
                  {copiedEmail2 ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedEmail2 ? "Copied!" : "Copy Email 2"}
                </button>
              </div>

              <div className="text-xs font-mono bg-slate-900/90 p-3 rounded-lg border border-slate-800 text-slate-300 space-y-1">
                <p><span className="text-slate-500">To:</span> ctallec@biolabs.io</p>
                <p><span className="text-slate-500">Subject:</span> {email2Subject}</p>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-xs text-slate-300 leading-relaxed bg-slate-900 p-4 rounded-lg border border-slate-800/80">
                {email2Body}
              </pre>
            </div>

            {/* Email 3 */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold uppercase">
                    EMAIL 3: GENERAL BIOPHARMA & PARIS-SACLAY R&D LEAD
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">
                    Outreach to Pharma R&D / Innovation Leads
                  </h3>
                </div>

                <button
                  onClick={() => copyToClipboard(`Subject: ${email3Subject}\n\n${email3Body}`, setCopiedEmail3)}
                  className="px-3.5 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5"
                >
                  {copiedEmail3 ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedEmail3 ? "Copied!" : "Copy Email 3"}
                </button>
              </div>

              <div className="text-xs font-mono bg-slate-900/90 p-3 rounded-lg border border-slate-800 text-slate-300 space-y-1">
                <p><span className="text-slate-500">To:</span> [Pharma Partner R&D Lead]</p>
                <p><span className="text-slate-500">Subject:</span> {email3Subject}</p>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-xs text-slate-300 leading-relaxed bg-slate-900 p-4 rounded-lg border border-slate-800/80">
                {email3Body}
              </pre>
            </div>

            {/* Plain Text Proposal Box */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white">
                  Plain Text Proposal Copy (For Email Attachments / Word)
                </h3>

                <button
                  onClick={() => copyToClipboard(proposalTextPlain, setCopiedProposalText)}
                  className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5"
                >
                  {copiedProposalText ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedProposalText ? "Copied!" : "Copy Plain Text"}
                </button>
              </div>

              <textarea
                readOnly
                value={proposalTextPlain}
                className="w-full h-56 bg-slate-900 text-slate-300 font-mono text-xs p-3 rounded-lg border border-slate-800 focus:outline-none"
              />
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
