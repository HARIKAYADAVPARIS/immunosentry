import { motion } from "motion/react";
import { Shield, Lock, FileText, ArrowLeft, Linkedin, Instagram, Scale, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export function Legal() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center gap-3">
              <img src="/logo.svg" alt="ImmunoSentry Logo" className="h-10 w-auto" referrerPolicy="no-referrer" />
            </Link>
            <Link 
              to="/" 
              className="text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-2 px-6 py-3 bg-indigo-50 rounded-2xl transition-all"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Platform
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Legal & Regulatory Disclosure</h1>
          <p className="text-sm text-gray-500 mb-12">
            Transparency notice for clinical researchers, biopharma partners, and ethics committees.
          </p>

          {/* Regulatory Status Disclosure */}
          <section id="regulatory-status" className="mb-20 scroll-mt-28">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                <Scale className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Regulatory & Conformity Status</h2>
            </div>

            <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 mb-6">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-900 mb-2">
                Current Status: Research Use Only (RUO)
              </div>
              <p className="text-sm text-amber-900 leading-relaxed">
                ImmunoSentry is currently an investigational research and simulation platform. It is <strong>not</strong> a licensed or cleared medical device, is <strong>not CE-marked</strong> under EU MDR 2017/745, and is <strong>not FDA-cleared or FDA-approved</strong>. Outputs must not be used for autonomous clinical diagnosis, prescribing, or patient management without qualified physician oversight.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50">
                <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 mb-1">European Union (CE)</div>
                <h3 className="text-sm font-bold text-gray-900 mb-2">EU MDR 2017/745 · Class IIa</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Target SaMD classification under Annex VIII, Rule 11 as non-autonomous clinical decision support, supported by an ISO 13485 / IEC 62304 / ISO 14971 roadmap.
                </p>
              </div>
              <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50">
                <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 mb-1">AI Governance</div>
                <h3 className="text-sm font-bold text-gray-900 mb-2">EU AI Act · Annex III</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Designed toward Regulation (EU) 2024/1689 High-Risk AI requirements: Article 10 bias governance, Article 12 audit traceability, and Article 14 clinician override controls.
                </p>
              </div>
              <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50">
                <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 mb-1">United States</div>
                <h3 className="text-sm font-bold text-gray-900 mb-2">FDA De Novo / Pre-Sub</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Target Product Code LLZ (Clinical Decision Support Software), subject to FDA Pre-Submission alignment and prospective multi-center clinical validation (2027–2028+).
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-gray-200 bg-white flex items-start gap-3 text-xs text-gray-600 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong>Entity & Incubation Status:</strong> ImmunoSentry is an early-stage oncology safety intelligence initiative (PSCC OncoEntrepreneur 2026–2027 cohort, pre-incorporation in France). No commercial medical device claims are made prior to formal QMS certification and regulatory clearance.
              </div>
            </div>
          </section>

          <hr className="border-gray-100 mb-20" />

          {/* Privacy Policy */}
          <section id="privacy" className="mb-20 scroll-mt-28">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                <Lock className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Privacy Policy</h2>
            </div>
            <div className="prose prose-indigo max-w-none text-gray-600 space-y-4 text-sm leading-relaxed">
              <p className="font-bold text-gray-900">Last Updated: December 18, 2026</p>
              <p>
                At ImmunoSentry, we prioritize the security and privacy of clinical data. This Privacy Policy outlines how we handle information in our platform.
              </p>
              <h3 className="text-lg font-bold text-gray-900 mt-6">1. Data Collection</h3>
              <p>
                ImmunoSentry is designed as a "Privacy-First" platform. We do not store personally identifiable information (PII) of patients. All clinical data processed through our API or local deployment should be de-identified or pseudonymized at the source.
              </p>
              <h3 className="text-lg font-bold text-gray-900 mt-6">2. Use of Information</h3>
              <p>
                Information provided during assessments is used solely to generate predictive risk scores and mechanistic simulations. We do not sell or share individual assessment data with third parties.
              </p>
              <h3 className="text-lg font-bold text-gray-900 mt-6">3. Federated Architecture</h3>
              <p>
                For enterprise and academic research partners, ImmunoSentry is architected for containerized, on-premises or federated execution so raw patient genomic and clinical datasets remain inside the partner infrastructure.
              </p>
              <h3 className="text-lg font-bold text-gray-900 mt-6">4. Data Security</h3>
              <p>
                We implement industry-standard transport encryption (TLS) and stateless inference handling. Our architecture is designed to support GDPR and HIPAA compliance workflows during institutional pilots.
              </p>
            </div>
          </section>

          <hr className="border-gray-100 mb-20" />

          {/* Terms and Conditions */}
          <section id="terms" className="mb-20 scroll-mt-28">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                <FileText className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Terms and Conditions</h2>
            </div>
            <div className="prose prose-indigo max-w-none text-gray-600 space-y-4 text-sm leading-relaxed">
              <p className="font-bold text-gray-900">Last Updated: December 18, 2026</p>
              <p>
                By using the ImmunoSentry platform, you agree to the following terms and conditions.
              </p>
              <h3 className="text-lg font-bold text-gray-900 mt-6">1. Research Use Only</h3>
              <p>
                ImmunoSentry is a predictive research and simulation tool intended for pharmaceutical R&amp;D and clinical research exploration. It is not a substitute for professional medical advice, diagnosis, or treatment.
              </p>
              <h3 className="text-lg font-bold text-gray-900 mt-6">2. Clinical Responsibility</h3>
              <p>
                All clinical decisions must be made by qualified medical professionals. ImmunoSentry and its founder assume no liability for clinical outcomes resulting from the use of research risk scores or simulations.
              </p>
              <h3 className="text-lg font-bold text-gray-900 mt-6">3. Intellectual Property</h3>
              <p>
                Except for explicitly licensed Apache 2.0 open-access benchmark scripts, the ImmunoSentry platform interface, mechanistic simulation engine, and "Evidence Trace" methodology remain the intellectual property of ImmunoSentry.
              </p>
              <h3 className="text-lg font-bold text-gray-900 mt-6">4. API Usage</h3>
              <p>
                Users of our API must adhere to rate limits and security protocols and must never submit unanonymized patient identifiers.
              </p>
            </div>
          </section>
        </motion.div>
      </main>

      <footer className="bg-gray-50 border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center justify-center gap-6 mb-8">
            <div className="flex items-center gap-3 opacity-50 mb-4">
              <img src="/logo.svg" alt="ImmunoSentry Logo" className="h-8 w-auto grayscale" referrerPolicy="no-referrer" />
            </div>
            <div className="flex items-center gap-6">
              <a href="https://www.linkedin.com/company/immunosentry" target="_blank" rel="noopener noreferrer" aria-label="ImmunoSentry LinkedIn" className="text-gray-400 hover:text-indigo-600 transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="https://instagram.com/immunosentry" target="_blank" rel="noopener noreferrer" aria-label="ImmunoSentry Instagram" className="text-gray-400 hover:text-indigo-600 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <Link to="/open-access" className="text-xs font-bold text-gray-500 hover:text-indigo-600 transition-colors uppercase tracking-wider">
                Open-Access Suite
              </Link>
              <Link to="/methodology" className="text-xs font-bold text-gray-500 hover:text-indigo-600 transition-colors uppercase tracking-wider">
                White Paper
              </Link>
            </div>
          </div>
          <div className="flex justify-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">
            <span>GDPR Principles Applied</span>
            <span>•</span>
            <span>HIPAA-Aware Architecture</span>
            <span>•</span>
            <span>Research Use Only (RUO)</span>
          </div>
          <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">
            © 2026 ImmunoSentry · Pre-Incorporation Research Initiative · All Rights Reserved
          </p>
        </div>
      </footer>
    </div>
  );
}
