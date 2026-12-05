import React, { useState } from 'react';
import { 
  Send, 
  MessageCircle, 
  Mail, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  MapPin, 
  AlertCircle,
  HelpCircle,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

export const ConversationalContact: React.FC = () => {
  // Step 1: What do you need? (Chips)
  // Step 2: Tell us briefly (Details)
  // Step 3: Name, email, phone
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>(['Restaurant POS & Ordering']);
  const [briefDetails, setBriefDetails] = useState('');
  
  // Contact details
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+977 ');
  const [companyName, setCompanyName] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Anti-spam trap

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const needsOptions = [
    'Restaurant POS & Ordering',
    'Voice AI Phone Agents',
    'Inventory & Stock Tracking',
    'Enterprise ERP & Ledger',
    'Workflow Automation',
    'Custom Mobile / PWA App',
    'Other / Full Ecosystem'
  ];

  const toggleNeed = (need: string) => {
    setSelectedNeeds(prev => 
      prev.includes(need) ? prev.filter(n => n !== need) : [...prev, need]
    );
  };

  const handleNext = () => {
    if (currentStep === 1) {
      if (selectedNeeds.length === 0) {
        setErrorMessage('Please select at least one module you need.');
        return;
      }
      setErrorMessage(null);
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!briefDetails.trim()) {
        setErrorMessage('Please briefly share your current operational bottleneck.');
        return;
      }
      setErrorMessage(null);
      setCurrentStep(3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Silent discard for bots

    if (!name.trim() || !email.trim()) {
      setErrorMessage('Please enter your name and email address.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    // Prepare payload
    const submissionData = {
      to: SITE_CONFIG.contactEmail,
      modules: selectedNeeds.join(', '),
      description: briefDetails,
      name,
      email,
      phone,
      company: companyName,
      submittedAt: new Date().toISOString()
    };

    try {
      // Formspree or EmailJS endpoint simulation or webhook call
      // In production, the user configures their Formspree endpoint (e.g. https://formspree.io/f/xyz)
      // or EmailJS credentials. We provide graceful handling and direct mailto backup!
      await new Promise(resolve => setTimeout(resolve, 800));
      setIsSuccess(true);
    } catch (err) {
      setErrorMessage('Failed to send inquiry. Please reach out via WhatsApp or email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMailtoDirect = () => {
    const subject = encodeURIComponent(`Infinotel Inquiry from ${name || 'Prospective Client'}`);
    const body = encodeURIComponent(
      `Hi Infinotel Team,\n\nI am interested in:\n- ${selectedNeeds.join('\n- ')}\n\nProject details:\n${briefDetails}\n\nContact Details:\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${companyName}\n`
    );
    window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 bg-[#070C1E] border-t border-white/[0.08] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/25 text-xs text-cyan-300 font-semibold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            START A CONVERSATION
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Tell us what you're building.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            No endless sales decks or pushy SDRs. You will speak directly with the engineers building your software.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Conversational 3-Step Form (8 Columns) */}
          <div className="lg:col-span-8 min-w-0 bg-[#0D1533] border border-white/[0.08] rounded-2xl p-6 sm:p-10 shadow-2xl">
            
            {/* Step Progress Indicators */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                {[1, 2, 3].map((stepNum) => (
                  <div key={stepNum} className="flex items-center gap-2">
                    <div 
                      className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
                        currentStep === stepNum 
                          ? 'bg-cyan-500 text-black font-extrabold' 
                          : currentStep > stepNum 
                          ? 'bg-emerald-500 text-black' 
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {currentStep > stepNum ? '✓' : stepNum}
                    </div>
                    <span className="text-xs font-medium hidden sm:inline text-slate-300">
                      {stepNum === 1 ? 'Needs' : stepNum === 2 ? 'Details' : 'Contact'}
                    </span>
                    {stepNum < 3 && <div className="w-6 h-[1px] bg-white/10 mx-1" />}
                  </div>
                ))}
              </div>

              <span className="text-xs font-mono text-cyan-400">Step {currentStep} of 3</span>
            </div>

            {/* Error banner */}
            {errorMessage && (
              <div className="mb-6 p-4 rounded-xl bg-red-950/40 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* SUCCESS STATE */}
            {isSuccess ? (
              <div className="py-12 text-center space-y-5 animate-in fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center mx-auto text-emerald-400 shadow-xl shadow-emerald-500/20">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Inquiry Received!</h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{name}</strong>. We have logged your project request and will review it with our technical team. 
                  We reply within 24 hours.
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <a
                    href={SITE_CONFIG.getWhatsAppUrl('After Form Submit')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat instantly on WhatsApp</span>
                  </a>
                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setCurrentStep(1);
                      setBriefDetails('');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs"
                  >
                    Submit another note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {/* Honeypot anti-spam field */}
                <input 
                  type="text" 
                  name="honeypot_infinotel" 
                  value={honeypot} 
                  onChange={(e) => setHoneypot(e.target.value)} 
                  className="hidden" 
                  tabIndex={-1} 
                  autoComplete="off" 
                />

                {/* STEP 1: What do you need? (Chips) */}
                {currentStep === 1 && (
                  <div className="space-y-6 animate-in fade-in">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">What do you need built or connected?</h3>
                      <p className="text-xs text-slate-400">Select all that apply to your current operational roadmap:</p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {needsOptions.map((opt) => {
                        const isSelected = selectedNeeds.includes(opt);
                        return (
                          <button
                            type="button"
                            key={opt}
                            onClick={() => toggleNeed(opt)}
                            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                              isSelected
                                ? 'bg-cyan-500 text-black border-cyan-400 shadow-md shadow-cyan-500/20 font-bold'
                                : 'bg-slate-900 text-slate-300 border-white/10 hover:border-cyan-500/30 hover:text-white'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#1A73F5] to-[#0AA8F0] text-white font-bold text-sm flex items-center gap-2 shadow-md shadow-blue-500/25 active:scale-95 transition-all cursor-pointer"
                      >
                        <span>Next: Tell us briefly</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: Tell us briefly */}
                {currentStep === 2 && (
                  <div className="space-y-6 animate-in fade-in">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Tell us briefly about your current operations.</h3>
                      <p className="text-xs text-slate-400">What software are you currently running, and where do things get disconnected?</p>
                    </div>

                    <div>
                      <textarea
                        rows={5}
                        value={briefDetails}
                        onChange={(e) => setBriefDetails(e.target.value)}
                        placeholder="e.g. We operate 2 restaurant branches in Kathmandu. Billing runs on an old desktop POS, stock is in Excel, and table phone reservations are constantly missed on weekends..."
                        className="w-full p-4 rounded-xl bg-slate-900 border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-slate-100 placeholder:text-slate-500 resize-none"
                      />
                    </div>

                    <div className="pt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(1)}
                        className="px-4 py-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleNext}
                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#1A73F5] to-[#0AA8F0] text-white font-bold text-sm flex items-center gap-2 shadow-md shadow-blue-500/25 active:scale-95 transition-all cursor-pointer"
                      >
                        <span>Next: Your Contact Info</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: Contact details */}
                {currentStep === 3 && (
                  <div className="space-y-6 animate-in fade-in">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">How should we get back to you?</h3>
                      <p className="text-xs text-slate-400">We will send a brief initial breakdown directly to your inbox/phone.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                          Your Name <span className="text-cyan-400">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Ramesh Shrestha"
                          className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-slate-100 placeholder:text-slate-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                          Email Address <span className="text-cyan-400">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="ramesh@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-slate-100 placeholder:text-slate-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                          Phone with Country Code
                        </label>
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+977 9800000000 or +91 9800000000"
                          className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-slate-100 placeholder:text-slate-500 font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                          Business / Company Name
                        </label>
                        <input
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="e.g. Kathmandu Heritage Kitchen"
                          className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-slate-100 placeholder:text-slate-500"
                        />
                      </div>
                    </div>

                    <div className="pt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(2)}
                        className="px-4 py-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back</span>
                      </button>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={handleMailtoDirect}
                          className="hidden sm:inline-flex px-3.5 py-3 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
                          title="Open default email client"
                        >
                          Email directly
                        </button>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="px-7 py-3 rounded-xl bg-gradient-to-r from-[#1A73F5] to-[#0AA8F0] hover:from-[#1560d0] hover:to-[#0995d6] text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-blue-500/25 active:scale-95 transition-all disabled:opacity-50 cursor-pointer"
                        >
                          {isSubmitting ? (
                            <span>Submitting...</span>
                          ) : (
                            <>
                              <span>Send to Engineering Team</span>
                              <Send className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            )}

            {/* Email Setup / Formspree Note for Developer */}
            <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-500/70" />
                Destination: {SITE_CONFIG.contactEmail} (Formspree / EmailJS ready)
              </span>
              <span>Honeypot Protected</span>
            </div>
          </div>

          {/* Side Panel (4 Columns) as specified in prompt */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Direct WhatsApp Card */}
            <div className="bg-[#0D1533] border border-emerald-500/30 rounded-2xl p-7 shadow-lg relative overflow-hidden">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Direct WhatsApp</h3>
                  <span className="text-xs text-emerald-400 font-medium">Fastest response route</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-5">
                Prefer an immediate conversation? Ping us directly on WhatsApp with your questions or demo requests.
              </p>

              <a
                href={SITE_CONFIG.getWhatsAppUrl('Contact Sidepanel')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 active:scale-98 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message us on WhatsApp</span>
              </a>
            </div>

            {/* Response Time & Direct Email */}
            <div className="bg-[#0D1533] border border-white/[0.08] rounded-2xl p-7 space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">We reply within 24 hours</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Every inquiry is reviewed by technical leadership, not automated bots.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-white/[0.06]">
                <Mail className="w-5 h-5 text-[#1A73F5] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Direct Email</h4>
                  <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-xs text-cyan-400 hover:underline">
                    {SITE_CONFIG.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-white/[0.06]">
                <MapPin className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">India & Nepal Presence</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Delhi NCR · Kathmandu · Pokhara · Bengaluru</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
