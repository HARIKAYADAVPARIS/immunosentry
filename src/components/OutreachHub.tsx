import { useState, useEffect, type FormEvent } from "react";
import { 
  Send, 
  Copy, 
  Check, 
  Mail, 
  Building2, 
  Target, 
  Award, 
  GraduationCap, 
  FileText, 
  Clock, 
  ExternalLink, 
  Calendar, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Users, 
  Sparkles, 
  RefreshCw, 
  Plus, 
  Trash2, 
  ChevronRight, 
  MessageSquare,
  ArrowRight,
  TrendingUp,
  Sliders,
  DollarSign
} from "lucide-react";
import { Header } from "./Header";
import { motion, AnimatePresence } from "motion/react";

interface PipelineContact {
  id: string;
  name: string;
  organization: string;
  role: string;
  track: "partner" | "grant" | "academic" | "pharma";
  status: "Drafted" | "Sent" | "Meeting Scheduled" | "NDA Signed" | "LOI / Partnering";
  notes: string;
  lastContact: string;
  email: string;
}

const DEFAULT_CONTACTS: PipelineContact[] = [
  {
    id: "risklick-1",
    name: "Dr. Poorya Amini",
    organization: "Risklick (Inselspital Spin-off)",
    role: "CEO & Co-Founder",
    track: "partner",
    status: "Drafted",
    notes: "Targeting Monday 08:45 CET outreach. Focus on pairing protocol NLP risk de-risking with patient-level biological safety.",
    lastContact: "Ready for Monday",
    email: "poorya.amini@risklick.ch"
  },
  {
    id: "venturekick-1",
    name: "Venture Kick Evaluation Committee",
    organization: "Venture Kick Switzerland",
    role: "Jury / Program Management",
    track: "grant",
    status: "Drafted",
    notes: "Stage 1 application for CHF 10,000 fast seed + Swiss incorporation fast-track. Rolling monthly deadline.",
    lastContact: "Application ready",
    email: "application@venturekick.ch"
  },
  {
    id: "baselaunch-1",
    name: "Basel Area HealthTech Scouting",
    organization: "BaseLaunch / DayOne Hub",
    role: "Venture Manager",
    track: "grant",
    status: "Drafted",
    notes: "Exploring Basel establishment and connections to Roche/Novartis early IO safety pilot cohorts.",
    lastContact: "Draft in review",
    email: "innovations@baselarea.swiss"
  },
  {
    id: "insel-1",
    name: "Prof. Oncology & Biobank Lead",
    organization: "Inselspital Bern / Uni Bern",
    role: "Head of Translational Oncology",
    track: "academic",
    status: "Drafted",
    notes: "Retrospective validation proposal on 150 archived checkpoint inhibitor blood samples. Innosuisse co-grant.",
    lastContact: "Prep stage",
    email: "clinical-oncology@insel.ch"
  }
];

export function OutreachHub() {
  const [activeTab, setActiveTab] = useState<"composer" | "pipeline" | "rebuttals" | "inbound">("composer");
  const [selectedTrack, setSelectedTrack] = useState<"risklick" | "venturekick" | "basel" | "academic" | "pharma">("risklick");
  
  // Customization state for composer
  const [recipientName, setRecipientName] = useState("Poorya");
  const [recipientOrg, setRecipientOrg] = useState("Risklick");
  const [recipientEmail, setRecipientEmail] = useState("poorya.amini@risklick.ch");
  const [meetingWindow, setMeetingWindow] = useState("next Thursday or a convenient morning for your team");
  const [senderName, setSenderName] = useState("Harika Yadav");
  const [senderTitle, setSenderTitle] = useState("Founder & CEO, ImmunoSentry");
  const [copied, setCopied] = useState(false);

  // Pipeline CRM state
  const [pipeline, setPipeline] = useState<PipelineContact[]>(() => {
    const saved = localStorage.getItem("immunosentry_outreach_pipeline");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* use default */ }
    }
    return DEFAULT_CONTACTS;
  });

  const [newContactModal, setNewContactModal] = useState(false);
  const [newContact, setNewContact] = useState<Partial<PipelineContact>>({
    name: "",
    organization: "",
    role: "",
    track: "partner",
    status: "Drafted",
    notes: "",
    email: ""
  });

  // Inbound Form state
  const [inboundSubmitted, setInboundSubmitted] = useState(false);
  const [inboundForm, setInboundForm] = useState({
    name: "",
    email: "",
    organization: "",
    inquiryType: "retrospective_pilot",
    message: ""
  });

  // Rebuttal practice interactive state
  const [selectedRebuttal, setSelectedRebuttal] = useState<number>(0);

  useEffect(() => {
    localStorage.setItem("immunosentry_outreach_pipeline", JSON.stringify(pipeline));
  }, [pipeline]);

  // Sync templates on track change
  const handleTrackChange = (track: "risklick" | "venturekick" | "basel" | "academic" | "pharma") => {
    setSelectedTrack(track);
    if (track === "risklick") {
      setRecipientName("Poorya");
      setRecipientOrg("Risklick");
      setRecipientEmail("poorya.amini@risklick.ch");
      setMeetingWindow("next week or early Thursday");
    } else if (track === "venturekick") {
      setRecipientName("Venture Kick Jury");
      setRecipientOrg("Venture Kick Foundation");
      setRecipientEmail("application@venturekick.ch");
      setMeetingWindow("upcoming monthly pitch session");
    } else if (track === "basel") {
      setRecipientName("Venture Manager");
      setRecipientOrg("Basel Area Business & Innovation / BaseLaunch");
      setRecipientEmail("baselaunch@baselarea.swiss");
      setMeetingWindow("next Wednesday 10:00 CET");
    } else if (track === "academic") {
      setRecipientName("Professor & Clinical Trial PI");
      setRecipientOrg("Inselspital Bern / University Biobank");
      setRecipientEmail("oncology.research@insel.ch");
      setMeetingWindow("a 20-minute clinical research briefing");
    } else if (track === "pharma") {
      setRecipientName("Search & Evaluation Team");
      setRecipientOrg("Biopharma Oncology Asset Diligence");
      setRecipientEmail("partnering@biopharma.com");
      setMeetingWindow("next Tuesday afternoon");
    }
  };

  // Generate dynamic email / pitch text
  const generateOutreachContent = () => {
    if (selectedTrack === "risklick") {
      return {
        subject: `Synergies between ${recipientOrg} & ImmunoSentry (Swiss HealthTech / Oncology Trial Safety)`,
        body: `Dear ${recipientName},

I hope you had a great weekend.

I’ve been closely tracking ${recipientOrg}’s leadership in applying AI to clinical trial protocol design and operational risk de-risking—the platform’s ability to streamline trial architecture and reduce costly amendments is exceptionally impressive.

At ImmunoSentry, we focus on the complementary biological companion piece in oncology: predicting severe immune-related adverse events (CTCAE Grade ≥3 irAEs) early during immunotherapy trials using dynamic biomarker kinetics and immunogenetics (validated with an 18-day lead time before clinical symptom onset, AUROC 0.90).

While ${recipientOrg} de-risks trials at the protocol and operational design stage, ImmunoSentry monitors patient-level immune safety during trial execution. We see an immediate strategic synergy in pairing protocol design intelligence with translational biological safety—particularly as European biopharma sponsors push for risk-adapted trial designs and joint Innosuisse R&D consortia.

Would you be open to a brief 15-minute introductory virtual coffee on ${meetingWindow} to explore whether a technical or ecosystem alignment makes sense?

Best regards,

${senderName}
${senderTitle}
harikayadavlakshmi@gmail.com | Basel / Switzerland`
      };
    }

    if (selectedTrack === "venturekick") {
      return {
        subject: `ImmunoSentry | Venture Kick Stage 1 Application (AI-Driven IO Safety & Dose-Preservation)`,
        body: `Dear ${recipientName},

We are pleased to submit ImmunoSentry for the upcoming Venture Kick Stage 1 evaluation.

1. The Unmet Need:
Cancer immunotherapies (checkpoint inhibitors) are multi-billion-dollar therapies, yet up to 55% of patients develop severe, life-threatening Immune-Related Adverse Events (CTCAE Grade ≥3 irAEs). This causes premature drug discontinuations, trial failures, and costly hospitalizations.

2. The Innovation:
ImmunoSentry is a predictive biological safety engine. By coupling dynamic early-treatment biomarker velocities (routine blood chemistry and hematology) with host immunogenetics (HLA alleles), we predict severe irAEs 18.5 days before clinical symptom onset with 94.4% Negative Predictive Value (AUROC 0.90). 

3. Commercial Strategy & Swiss Base:
Rather than adding operational friction, our software integrates into routine lab workflows. We offer high-margin retrospective toxicity risk audits ($150k per audit) for biopharmas evaluating early-stage assets, and containerized private deployments for active clinical trials. We are committed to establishing our operational headquarters in the Swiss Health Valley (Basel/Bern).

4. Immediate Milestone for Venture Kick:
Securing Stage 1 will fund Swiss incorporation (AG/GmbH) and complete our retrospective validation cohort with regional Swiss university biobanks.

We look forward to presenting ImmunoSentry to the jury.

Respectfully submitted,

${senderName}
${senderTitle}
harikayadavlakshmi@gmail.com`
      };
    }

    if (selectedTrack === "basel") {
      return {
        subject: `ImmunoSentry | Establishing Swiss Presence & BaseLaunch Precision IO Safety Validation`,
        body: `Dear ${recipientName},

I am writing to initiate contact regarding ImmunoSentry's upcoming establishment in the Basel life sciences corridor and our alignment with the BaseLaunch / DayOne programs.

ImmunoSentry is an AI-driven predictive safety platform for immuno-oncology. We address the primary failure mode of checkpoint inhibitors—severe immune-related toxicities (irAEs)—by intercepting toxic cascade triggers 18 days before irreversible organ damage occurs.

Why Basel:
Our commercial roadmap prioritizes retrospective trial safety audits and co-pilot validations with global pharma sponsors (e.g., Roche, Novartis infrastructure). Basel provides the ideal regulatory and clinical biobank density for our containerized, on-premises audit engine (zero external data transfer).

We would welcome an introductory dialogue on ${meetingWindow} to discuss how Basel Area Business & Innovation can support our Swiss incorporation, cantonal tech-transfer connections, and accelerator integration.

Sincerely,

${senderName}
${senderTitle}
harikayadavlakshmi@gmail.com`
      };
    }

    if (selectedTrack === "academic") {
      return {
        subject: `Collaborative Research Proposal: Retrospective irAE Kinetic Validation & Innosuisse Co-Grant`,
        body: `Dear ${recipientName},

I am reaching out regarding a prospective clinical research collaboration between your translational oncology department at ${recipientOrg} and ImmunoSentry.

We have developed a computational immunology engine that detects dynamic multi-marker velocity shifts (routine blood panels + HLA immunogenetics) to predict Grade ≥3 immune-related toxicities with an 18-day window prior to clinical symptom manifestation.

Proposed Collaborative Framework:
1. Retrospective Cohort Audit: We propose a zero-cost validation study analyzing 100–200 archived de-identified patient records (patients receiving anti-PD-(L)1 or anti-CTLA-4 therapy).
2. Data Governance: Analysis runs strictly behind your hospital's secure firewall via a lightweight container—zero patient data leaves your infrastructure.
3. Co-Authorship & Innosuisse Application: We aim to co-publish the validation findings in high-impact oncology literature (ESMO/JSMO) and jointly apply for an Innosuisse Innovation Grant to fund dedicated translational research fellows at your clinic.

Could we schedule a 20-minute research briefing on ${meetingWindow} to review the study protocol?

Warm regards,

${senderName}
${senderTitle}
harikayadavlakshmi@gmail.com`
      };
    }

    // Pharma
    return {
      subject: `De-risking IO Assets & Trial Retention: ImmunoSentry Toxicity Diligence Audit`,
      body: `Dear ${recipientName},

When evaluating early-stage immuno-oncology assets or managing high-risk combination trials, the greatest threat to asset valuation is severe, unexpected immune-related adverse events (CTCAE Grade ≥3).

ImmunoSentry provides an off-the-shelf Predictive Toxicity Audit for biopharma Search & Evaluation and Clinical Development teams:
• Pre-Symptomatic Interception: Predicts severe irAEs 18.5 days before clinical damage.
• Dose Preservation: Enables risk-adapted steroid micro-dosing and continuation of therapy, avoiding premature trial withdrawals.
• Zero Operational Friction: Runs on routine standard-of-care laboratory panels and standard HLA typing.
• Private Infrastructure: Containerized on-premises execution within your private cloud.

We would welcome a confidential discussion on ${meetingWindow} to demonstrate our retrospective audit on historical trial cohorts.

Best regards,

${senderName}
${senderTitle}
harikayadavlakshmi@gmail.com`
    };
  };

  const currentContent = generateOutreachContent();

  const handleCopy = () => {
    const text = `Subject: ${currentContent.subject}\n\n${currentContent.body}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleUpdateStatus = (id: string, newStatus: PipelineContact["status"]) => {
    setPipeline(prev => prev.map(c => c.id === id ? { ...c, status: newStatus } : c));
  };

  const handleDeleteContact = (id: string) => {
    setPipeline(prev => prev.filter(c => c.id !== id));
  };

  const handleAddContact = () => {
    if (!newContact.name || !newContact.organization) return;
    const item: PipelineContact = {
      id: "custom-" + Date.now(),
      name: newContact.name || "",
      organization: newContact.organization || "",
      role: newContact.role || "Partner",
      track: (newContact.track as any) || "partner",
      status: (newContact.status as any) || "Drafted",
      notes: newContact.notes || "",
      lastContact: "Just added",
      email: newContact.email || ""
    };
    setPipeline(prev => [item, ...prev]);
    setNewContactModal(false);
    setNewContact({ name: "", organization: "", role: "", track: "partner", status: "Drafted", notes: "", email: "" });
  };

  const handleInboundSubmit = (e: FormEvent) => {
    e.preventDefault();
    setInboundSubmitted(true);
  };

  // Objections & Rebuttals Data
  const REBUTTALS = [
    {
      question: "Pharma won't use this because excluding patients before Phase III shrinks their market size.",
      shortVerdict: "ImmunoSentry is a Dose-Preservation tool, NOT an exclusion gatekeeper.",
      explanation: "Pharma's biggest clinical and financial nightmare is when patients on multi-million-dollar therapies suffer sudden Grade 4 colitis or myocarditis, forcing permanent treatment discontinuation or fatal trial pauses. ImmunoSentry intercepts the cascade 18 days earlier, allowing oncologists to initiate proactive, low-dose anti-inflammatory mitigation. This keeps patients safely on therapy longer, directly protecting trial duration and cumulative drug exposure."
    },
    {
      question: "Gathering multi-omics (stool kits, deep genetics, active cytokines) across trial sites causes operational nightmare.",
      shortVerdict: "Modular Graceful Degradation: Runs primarily on routine hospital blood panels.",
      explanation: "ImmunoSentry does not mandate complex stool collection at clinical sites. The primary dynamic engine uses routine complete blood counts (CBC), neutrophil-to-lymphocyte ratios (dNLR), and basic CRP kinetics already drawn at every treatment cycle. Deep microbiome metagenomics is an optional precision layer, but the engine achieves AUROC 0.88 with standard bloodwork alone—creating zero procedural delay for trial staff."
    },
    {
      question: "Are you just a boutique consulting service or a scalable venture-grade platform?",
      shortVerdict: "Dual-Engine Strategy: High-margin M&A audits today, 'Intel Inside' API tomorrow.",
      explanation: "In the immediate term, retrospective $150k asset diligence audits generate rapid, non-dilutive cash flow from pharma in-licensing deals. In parallel, our containerized inference engine is designed as an embedded safety API for diagnostic platforms (Tempus, Illumina, SOPHiA GENETICS), scaling effortlessly as an industry-standard safety layer without hospital-by-hospital sales overhead."
    },
    {
      question: "Why should a clinical trial group partner with an early-stage startup like ImmunoSentry?",
      shortVerdict: "Zero Data Exfiltration + Joint Academic Pre-eminence.",
      explanation: "We deploy containerized on-premises Docker modules that run inside the academic clinic's firewall—zero patient data ever leaves their institution. Furthermore, we co-apply for Innosuisse innovation grants to directly fund research personnel at the university hospital, while providing co-authorship on high-impact ESMO/JSMO publications."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900 antialiased selection:bg-indigo-100 selection:text-indigo-900">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page Title & Context Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Active Ecosystem & Partner Engagement Center
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
                Outreach & Partnership Interaction Hub
              </h1>
              <p className="text-gray-600 mt-2 max-w-3xl text-sm sm:text-base">
                Coordinate high-leverage Swiss HealthTech outreach (Risklick, Inselspital), submit fast-turnaround non-dilutive grant applications (Venture Kick, BaseLaunch), and track biopharma pilot interactions.
              </p>
            </div>

            {/* Quick Metrics Bar */}
            <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-gray-200 shadow-xs">
              <div className="text-center px-3 border-r border-gray-100">
                <span className="block text-xl font-black text-indigo-600">CHF 150k</span>
                <span className="text-[11px] text-gray-500 font-medium">Fast Grant Pipeline</span>
              </div>
              <div className="text-center px-3 border-r border-gray-100">
                <span className="block text-xl font-black text-emerald-600">18.5 Days</span>
                <span className="text-[11px] text-gray-500 font-medium">Pre-Symptomatic Lead</span>
              </div>
              <div className="text-center px-3">
                <span className="block text-xl font-black text-amber-600">{pipeline.length}</span>
                <span className="text-[11px] text-gray-500 font-medium">Active Targets</span>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="mt-8 border-b border-gray-200 flex gap-2 sm:gap-6 overflow-x-auto pb-px">
            <button
              onClick={() => setActiveTab("composer")}
              className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                activeTab === "composer" 
                  ? "border-indigo-600 text-indigo-600" 
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              <Send className="w-4 h-4" /> Interactive Campaign Composer
            </button>
            <button
              onClick={() => setActiveTab("pipeline")}
              className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                activeTab === "pipeline" 
                  ? "border-indigo-600 text-indigo-600" 
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              <Users className="w-4 h-4" /> Partner & Grant CRM ({pipeline.length})
            </button>
            <button
              onClick={() => setActiveTab("rebuttals")}
              className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                activeTab === "rebuttals" 
                  ? "border-indigo-600 text-indigo-600" 
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              <MessageSquare className="w-4 h-4" /> Objection Coach & Defense
            </button>
            <button
              onClick={() => setActiveTab("inbound")}
              className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                activeTab === "inbound" 
                  ? "border-indigo-600 text-indigo-600" 
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              <ShieldCheck className="w-4 h-4" /> External Partner Request Portal
            </button>
          </div>
        </div>

        {/* TAB 1: INTERACTIVE CAMPAIGN COMPOSER */}
        {activeTab === "composer" && (
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Left Column: Track Selector & Variables */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
                <h3 className="text-base font-bold text-gray-900 flex items-center gap-2 mb-4">
                  <Target className="w-4 h-4 text-indigo-600" /> Select Outreach Campaign Track
                </h3>

                <div className="space-y-2.5">
                  <button
                    onClick={() => handleTrackChange("risklick")}
                    className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all flex items-start justify-between ${
                      selectedTrack === "risklick"
                        ? "bg-indigo-50/70 border-indigo-300 ring-1 ring-indigo-500 text-indigo-950 font-medium"
                        : "bg-gray-50/60 border-gray-200 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <div>
                      <div className="font-bold flex items-center gap-1.5 text-gray-900">
                        <Building2 className="w-4 h-4 text-indigo-600" /> Swiss HealthTech Co-Pilot (Risklick)
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Pair protocol NLP risk de-risking with patient biological safety (Target: Dr. Poorya Amini).
                      </p>
                    </div>
                    {selectedTrack === "risklick" && <CheckCircle2 className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />}
                  </button>

                  <button
                    onClick={() => handleTrackChange("venturekick")}
                    className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all flex items-start justify-between ${
                      selectedTrack === "venturekick"
                        ? "bg-indigo-50/70 border-indigo-300 ring-1 ring-indigo-500 text-indigo-950 font-medium"
                        : "bg-gray-50/60 border-gray-200 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <div>
                      <div className="font-bold flex items-center gap-1.5 text-gray-900">
                        <Award className="w-4 h-4 text-amber-500" /> Venture Kick Stage 1 (CHF 10k–150k)
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Fastest Swiss non-dilutive ROI (monthly decision cycle) + incorporation fast-track.
                      </p>
                    </div>
                    {selectedTrack === "venturekick" && <CheckCircle2 className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />}
                  </button>

                  <button
                    onClick={() => handleTrackChange("basel")}
                    className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all flex items-start justify-between ${
                      selectedTrack === "basel"
                        ? "bg-indigo-50/70 border-indigo-300 ring-1 ring-indigo-500 text-indigo-950 font-medium"
                        : "bg-gray-50/60 border-gray-200 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <div>
                      <div className="font-bold flex items-center gap-1.5 text-gray-900">
                        <Building2 className="w-4 h-4 text-emerald-600" /> BaseLaunch / Basel Area HealthTech
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Establish Swiss base in Basel and connect directly to Roche/Novartis trial safety teams.
                      </p>
                    </div>
                    {selectedTrack === "basel" && <CheckCircle2 className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />}
                  </button>

                  <button
                    onClick={() => handleTrackChange("academic")}
                    className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all flex items-start justify-between ${
                      selectedTrack === "academic"
                        ? "bg-indigo-50/70 border-indigo-300 ring-1 ring-indigo-500 text-indigo-950 font-medium"
                        : "bg-gray-50/60 border-gray-200 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <div>
                      <div className="font-bold flex items-center gap-1.5 text-gray-900">
                        <GraduationCap className="w-4 h-4 text-purple-600" /> Academic Biobank & Clinical PI (Inselspital)
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Retrospective oncology biobank validation (100–250 profiles) & Innosuisse research co-grant.
                      </p>
                    </div>
                    {selectedTrack === "academic" && <CheckCircle2 className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />}
                  </button>

                  <button
                    onClick={() => handleTrackChange("pharma")}
                    className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all flex items-start justify-between ${
                      selectedTrack === "pharma"
                        ? "bg-indigo-50/70 border-indigo-300 ring-1 ring-indigo-500 text-indigo-950 font-medium"
                        : "bg-gray-50/60 border-gray-200 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <div>
                      <div className="font-bold flex items-center gap-1.5 text-gray-900">
                        <DollarSign className="w-4 h-4 text-blue-600" /> Biopharma M&A / Asset Diligence Audit
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Pre-clinical & Phase I/II toxicity risk audit ($150k pilot) before in-licensing deals.
                      </p>
                    </div>
                    {selectedTrack === "pharma" && <CheckCircle2 className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />}
                  </button>
                </div>
              </div>

              {/* Dynamic Variables Form */}
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
                <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-indigo-600" /> Customize Personalization Variables
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Recipient Name</label>
                    <input
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="w-full text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-indigo-600 bg-gray-50/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Organization</label>
                    <input
                      type="text"
                      value={recipientOrg}
                      onChange={(e) => setRecipientOrg(e.target.value)}
                      className="w-full text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-indigo-600 bg-gray-50/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Recipient Email</label>
                    <input
                      type="email"
                      value={recipientEmail}
                      onChange={(e) => setRecipientEmail(e.target.value)}
                      className="w-full text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-indigo-600 bg-gray-50/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Proposed Meeting Window</label>
                    <input
                      type="text"
                      value={meetingWindow}
                      onChange={(e) => setMeetingWindow(e.target.value)}
                      className="w-full text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-indigo-600 bg-gray-50/50"
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <span>Sender: <strong>{senderName}</strong></span>
                  <span>Title: <strong>{senderTitle}</strong></span>
                </div>
              </div>

              {/* IP Defense Guarantee Badge */}
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold">IP Leakage Protection Guaranteed</strong>
                  This template only mentions top-line validation benchmarks (AUROC 0.90, 18.5-day lead time) and containerized private infrastructure. Zero algorithmic code, weight equations, or raw datasets are disclosed.
                </div>
              </div>
            </div>

            {/* Right Column: Live Email Preview & Quick Actions */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden flex flex-col h-full">
                {/* Header bar */}
                <div className="bg-gray-50/80 px-6 py-4 border-b border-gray-200 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-indigo-600" />
                    <span className="text-sm font-bold text-gray-900">Email & Application Preview</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-semibold uppercase">
                      {selectedTrack}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-50 transition-colors shadow-2xs"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-gray-500" /> Copy Text
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${recipientEmail}?subject=${encodeURIComponent(currentContent.subject)}&body=${encodeURIComponent(currentContent.body)}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors shadow-xs"
                    >
                      <Send className="w-3.5 h-3.5" /> Open in Mail App
                    </a>
                  </div>
                </div>

                {/* Email Subject */}
                <div className="px-6 py-3 border-b border-gray-100 bg-white">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Subject Line</span>
                  <p className="text-sm font-semibold text-gray-900">{currentContent.subject}</p>
                </div>

                {/* Email Body */}
                <div className="p-6 bg-white flex-1 overflow-y-auto font-mono text-xs sm:text-sm text-gray-800 leading-relaxed whitespace-pre-wrap selection:bg-indigo-100">
                  {currentContent.body}
                </div>

                {/* Quick Add to Pipeline Footer */}
                <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                  <div className="text-xs text-gray-500">
                    Recommended send time: <strong>Monday, 08:30–09:15 CET</strong>
                  </div>
                  <button
                    onClick={() => {
                      const item: PipelineContact = {
                        id: "track-" + Date.now(),
                        name: recipientName,
                        organization: recipientOrg,
                        role: selectedTrack === "risklick" ? "CEO" : "Lead Evaluator",
                        track: selectedTrack === "venturekick" || selectedTrack === "basel" ? "grant" : selectedTrack === "academic" ? "academic" : "partner",
                        status: "Drafted",
                        notes: `Prepared outreach draft using ${selectedTrack} template.`,
                        lastContact: "Ready to send",
                        email: recipientEmail
                      };
                      setPipeline(prev => [item, ...prev]);
                      setActiveTab("pipeline");
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" /> Save to Pipeline Tracker
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PARTNER & GRANT CRM */}
        {activeTab === "pipeline" && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-600" /> Active Outreach & Partnership Pipeline
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Track your ongoing conversations across Swiss healthtech peers, non-dilutive grant juries, and university research clinics.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setNewContactModal(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs sm:text-sm font-bold hover:bg-indigo-700 transition-all shadow-xs"
                >
                  <Plus className="w-4 h-4" /> Add Target Contact
                </button>
                <button
                  onClick={() => {
                    const csvContent = "data:text/csv;charset=utf-8," + 
                      ["Name,Organization,Role,Track,Status,Email,Notes"].join(",") + "\n" +
                      pipeline.map(c => `"${c.name}","${c.organization}","${c.role}","${c.track}","${c.status}","${c.email}","${c.notes}"`).join("\n");
                    const encodedUri = encodeURI(csvContent);
                    const link = document.createElement("a");
                    link.setAttribute("href", encodedUri);
                    link.setAttribute("download", "immunosentry_outreach_pipeline.csv");
                    document.body.appendChild(link);
                    link.click();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 text-xs sm:text-sm font-bold hover:bg-gray-50 transition-all"
                >
                  <FileText className="w-4 h-4 text-gray-500" /> Export CSV
                </button>
              </div>
            </div>

            {/* Pipeline Table */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50/80 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      <th className="py-3 px-4">Contact & Organization</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Strategic Notes</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm">
                    {pipeline.map((contact) => (
                      <tr key={contact.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-gray-900">{contact.name}</div>
                          <div className="text-xs text-gray-500 flex items-center gap-1.5 mt-0.5">
                            <Building2 className="w-3.5 h-3.5 text-gray-400" /> {contact.organization} • <span className="text-gray-400">{contact.role}</span>
                          </div>
                          {contact.email && (
                            <div className="text-xs text-indigo-600 mt-0.5">
                              {contact.email}
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                            contact.track === "partner" ? "bg-blue-50 text-blue-700 border border-blue-200" :
                            contact.track === "grant" ? "bg-amber-50 text-amber-700 border border-amber-200" :
                            contact.track === "academic" ? "bg-purple-50 text-purple-700 border border-purple-200" :
                            "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          }`}>
                            {contact.track}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            value={contact.status}
                            onChange={(e) => handleUpdateStatus(contact.id, e.target.value as any)}
                            className={`text-xs font-bold px-2.5 py-1 rounded-lg border focus:outline-indigo-600 cursor-pointer ${
                              contact.status === "Drafted" ? "bg-gray-100 border-gray-300 text-gray-700" :
                              contact.status === "Sent" ? "bg-indigo-50 border-indigo-300 text-indigo-700" :
                              contact.status === "Meeting Scheduled" ? "bg-blue-50 border-blue-300 text-blue-700" :
                              contact.status === "NDA Signed" ? "bg-purple-50 border-purple-300 text-purple-700" :
                              "bg-emerald-50 border-emerald-300 text-emerald-800"
                            }`}
                          >
                            <option value="Drafted">Drafted</option>
                            <option value="Sent">Sent</option>
                            <option value="Meeting Scheduled">Meeting Scheduled</option>
                            <option value="NDA Signed">NDA Signed</option>
                            <option value="LOI / Partnering">LOI / Partnering</option>
                          </select>
                        </td>
                        <td className="py-3.5 px-4 max-w-xs text-xs text-gray-600 leading-snug">
                          {contact.notes}
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2">
                            {contact.email && (
                              <a
                                href={`mailto:${contact.email}`}
                                className="p-1.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                title="Send email"
                              >
                                <Mail className="w-4 h-4" />
                              </a>
                            )}
                            <button
                              onClick={() => handleDeleteContact(contact.id)}
                              className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                              title="Delete contact"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Modal for adding contact */}
            {newContactModal && (
              <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Add Pipeline Contact</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Dr. Thomas Meyer"
                        value={newContact.name}
                        onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                        className="w-full text-sm px-3 py-2 border rounded-lg focus:outline-indigo-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Organization</label>
                      <input
                        type="text"
                        placeholder="e.g. Inselspital / Roche"
                        value={newContact.organization}
                        onChange={(e) => setNewContact({ ...newContact, organization: e.target.value })}
                        className="w-full text-sm px-3 py-2 border rounded-lg focus:outline-indigo-600"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Role</label>
                        <input
                          type="text"
                          placeholder="e.g. Head of Oncology"
                          value={newContact.role}
                          onChange={(e) => setNewContact({ ...newContact, role: e.target.value })}
                          className="w-full text-sm px-3 py-2 border rounded-lg focus:outline-indigo-600"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Category</label>
                        <select
                          value={newContact.track}
                          onChange={(e) => setNewContact({ ...newContact, track: e.target.value as any })}
                          className="w-full text-sm px-3 py-2 border rounded-lg focus:outline-indigo-600"
                        >
                          <option value="partner">Partner (Swiss AI)</option>
                          <option value="grant">Grant / Accelerator</option>
                          <option value="academic">Academic Biobank</option>
                          <option value="pharma">Biopharma M&A</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Email</label>
                      <input
                        type="email"
                        placeholder="e.g. contact@domain.ch"
                        value={newContact.email}
                        onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                        className="w-full text-sm px-3 py-2 border rounded-lg focus:outline-indigo-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Notes</label>
                      <textarea
                        rows={2}
                        placeholder="Key priorities or next steps..."
                        value={newContact.notes}
                        onChange={(e) => setNewContact({ ...newContact, notes: e.target.value })}
                        className="w-full text-sm px-3 py-2 border rounded-lg focus:outline-indigo-600"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end gap-2">
                    <button
                      onClick={() => setNewContactModal(false)}
                      className="px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleAddContact}
                      className="px-4 py-2 text-xs font-bold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                    >
                      Save to Pipeline
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: OBJECTION COACH & DEFENSE */}
        {activeTab === "rebuttals" && (
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-3">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
                <h3 className="text-base font-bold text-gray-900 flex items-center gap-2 mb-2">
                  <MessageSquare className="w-4 h-4 text-indigo-600" /> Common VC & Pharma Hard Questions
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  Select an objection to review the data-backed clinical defense for your meetings with Risklick, Venture Kick, or pharma evaluators.
                </p>

                <div className="space-y-2">
                  {REBUTTALS.map((r, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedRebuttal(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${
                        selectedRebuttal === idx
                          ? "bg-indigo-50 border-indigo-300 ring-1 ring-indigo-500 text-indigo-950 font-bold"
                          : "bg-gray-50/50 border-gray-200 text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <div className="text-xs font-semibold text-gray-400 mb-1">Scenario #{idx + 1}</div>
                      <div className="leading-snug">{r.question}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-xs space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
                    The Challenge
                  </span>
                  <h3 className="text-xl font-black text-gray-900 mt-3 leading-snug">
                    "{REBUTTALS[selectedRebuttal].question}"
                  </h3>
                </div>

                <div className="p-4 rounded-xl bg-indigo-50/80 border border-indigo-200">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-1">
                    The 1-Sentence Punchline Defense
                  </div>
                  <p className="text-base font-bold text-indigo-950">
                    {REBUTTALS[selectedRebuttal].shortVerdict}
                  </p>
                </div>

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                    Detailed Clinical & Strategic Rebuttal
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {REBUTTALS[selectedRebuttal].explanation}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <span>Grounding: ESMO Clinical Guidelines & Retrospective Validation</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(
                        `Objection: ${REBUTTALS[selectedRebuttal].question}\n\nPunchline: ${REBUTTALS[selectedRebuttal].shortVerdict}\n\nFull Defense: ${REBUTTALS[selectedRebuttal].explanation}`
                      );
                      alert("Rebuttal notes copied to clipboard!");
                    }}
                    className="inline-flex items-center gap-1 text-indigo-600 font-bold hover:underline"
                  >
                    <Copy className="w-3.5 h-3.5" /> Copy Rebuttal to Notes
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: EXTERNAL PARTNER REQUEST PORTAL */}
        {activeTab === "inbound" && (
          <div className="max-w-3xl mx-auto bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 shadow-xs">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold mb-3">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Confidential Clinical Collaboration
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
                Partner Interaction & Retrospective Audit Request
              </h2>
              <p className="text-sm text-gray-500 mt-2 max-w-lg mx-auto">
                Are you a clinical trial sponsor, university hospital PI, or accelerator evaluator? Request a confidential technical briefing or retrospective pilot audit below.
              </p>
            </div>

            {inboundSubmitted ? (
              <div className="p-8 text-center bg-emerald-50 border border-emerald-200 rounded-2xl">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-emerald-950">Inquiry Received</h3>
                <p className="text-sm text-emerald-800 mt-2 max-w-md mx-auto">
                  Thank you for connecting. Our founding team (Harika Yadav) will review your parameters and follow up within 24 business hours to coordinate an mNDA and technical briefing.
                </p>
                <button
                  onClick={() => setInboundSubmitted(false)}
                  className="mt-6 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleInboundSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Poorya Amini / Dr. Julie Barbier"
                      value={inboundForm.name}
                      onChange={(e) => setInboundForm({ ...inboundForm, name: e.target.value })}
                      className="w-full text-sm px-3.5 py-2.5 border border-gray-200 rounded-xl focus:outline-indigo-600 bg-gray-50/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Professional Email</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. name@organization.ch"
                      value={inboundForm.email}
                      onChange={(e) => setInboundForm({ ...inboundForm, email: e.target.value })}
                      className="w-full text-sm px-3.5 py-2.5 border border-gray-200 rounded-xl focus:outline-indigo-600 bg-gray-50/40"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Organization / Institution</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Risklick / Inselspital / Novartis"
                      value={inboundForm.organization}
                      onChange={(e) => setInboundForm({ ...inboundForm, organization: e.target.value })}
                      className="w-full text-sm px-3.5 py-2.5 border border-gray-200 rounded-xl focus:outline-indigo-600 bg-gray-50/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Inquiry Purpose</label>
                    <select
                      value={inboundForm.inquiryType}
                      onChange={(e) => setInboundForm({ ...inboundForm, inquiryType: e.target.value })}
                      className="w-full text-sm px-3.5 py-2.5 border border-gray-200 rounded-xl focus:outline-indigo-600 bg-gray-50/40"
                    >
                      <option value="retrospective_pilot">Zero-Cost Retrospective Pilot (100–250 historical cases)</option>
                      <option value="risklick_synergy">Trial Design AI Partnership (Risklick / Platform Synergy)</option>
                      <option value="grant_innosuisse">Innosuisse Co-Grant / University Research Collaboration</option>
                      <option value="accelerator_evaluation">Accelerator Selection & Technical De-risking Memo</option>
                      <option value="asset_diligence">Pharma In-Licensing / M&A Asset Toxicity Audit</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Brief Description of Clinical Scope</label>
                  <textarea
                    rows={4}
                    placeholder="Specify tumor indication (e.g. Melanoma, NSCLC), checkpoint inhibitor regimens (e.g. anti-PD-1 + anti-CTLA-4), or desired meeting dates..."
                    value={inboundForm.message}
                    onChange={(e) => setInboundForm({ ...inboundForm, message: e.target.value })}
                    className="w-full text-sm px-3.5 py-2.5 border border-gray-200 rounded-xl focus:outline-indigo-600 bg-gray-50/40"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" /> Submit Interaction Request
                  </button>
                  <p className="text-center text-[11px] text-gray-400 mt-3">
                    Protected by European GDPR and Swiss Federal Data Protection Act (revFADP). Zero data transmission without mutually executed mNDA.
                  </p>
                </div>
              </form>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
