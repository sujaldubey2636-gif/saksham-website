import React, { useState } from 'react';

export default function ContactSection({ selectedScope }) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: 'High-Converting Website Development',
    notes: '',
  });
  const [appliedScope, setAppliedScope] = useState(selectedScope);

  // Derived during render (not in an effect) so the estimator's pick lands in
  // the same render pass instead of triggering a cascading re-render.
  if (selectedScope && selectedScope !== appliedScope) {
    setAppliedScope(selectedScope);
    setForm((prev) => ({
      ...prev,
      notes: `Selected Scope: ${selectedScope}`,
    }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      // Free Web3Forms endpoint sending directly to owner's inbox
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'b9d5c41e-3642-4dc8-a831-a8398e4e6cbb', // Free Web3Forms access key
          name: form.name,
          email: form.email,
          service: form.service,
          message: form.notes,
          subject: `SAKSHAM Inquiry from ${form.name}`,
          to_email: 'sujaldubey2636@gmail.com',
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.warn('Form dispatch error:', err);
      setStatus('error');
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hi Saksham, I'm reaching out from your website.\n\n` +
    `Name: ${form.name || 'Client'}\n` +
    `Service: ${form.service}\n` +
    (form.notes ? `Context: ${form.notes}\n` : '')
  );

  return (
    <section id="contact-section" className="scroll-mt-24 py-20 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#070E0D]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 animate-on-scroll delay-100">
        
        {/* Left Side (5 cols) */}
        <div className="lg:col-span-5 flex flex-col text-left">
          <span className="pill-eyebrow self-start mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Direct Communication
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#F5F6F2] font-['Bricolage_Grotesque',sans-serif]">
            Let's talk about your build.
          </h2>
          <p className="text-base text-[#9CA8A3] mt-4 leading-relaxed font-['IBM_Plex_Sans',sans-serif]">
            You communicate directly with Saksham — the senior engineer who will actually write the code. No middleman friction, no canned sales scripts.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 font-mono text-xs">
            <a
              href="mailto:sujaldubey2636@gmail.com"
              className="flex items-center gap-3 p-3.5 rounded-xl spatial-card border border-white/[0.08] hover:border-[#D4A853] text-[#F5F6F2] transition-colors"
            >
              <span className="material-symbols-outlined text-[#D4A853] text-[18px]">mail</span>
              <span>sujaldubey2636@gmail.com</span>
            </a>

            <a
              href={`https://wa.me/919867781756?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-xl spatial-card border border-white/[0.08] hover:border-emerald-400 text-[#F5F6F2] transition-colors"
            >
              <span className="material-symbols-outlined text-emerald-400 text-[18px]">chat</span>
              <div className="flex flex-col">
                <span className="font-semibold">Direct WhatsApp</span>
                <span className="text-[10px] text-[#9CA8A3]">Usually replies within 15-30 minutes</span>
              </div>
            </a>

            <div className="flex items-center gap-3 p-3.5 rounded-xl spatial-card border border-white/[0.08] text-[#9CA8A3]">
              <span className="material-symbols-outlined text-[18px] text-[#34D399]">verified</span>
              <span>100% Confidential &bull; Zero spam guarantee</span>
            </div>
          </div>
        </div>

        {/* Right Side Form (7 cols) */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="glass-3d-panel rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col shadow-2xl font-['IBM_Plex_Sans',sans-serif]"
          >
            {status === 'success' ? (
              <div className="text-center py-12 flex flex-col items-center gap-3 font-mono">
                <span className="material-symbols-outlined text-5xl text-emerald-400">check_circle</span>
                <h3 className="text-xl font-bold text-[#F5F6F2]">Message sent directly to Saksham</h3>
                <p className="text-[#9CA8A3] text-xs max-w-md">
                  Thank you! I review new project inquiries within 2 hours during active business hours.
                </p>
                <div className="mt-4 pt-4 border-t border-[#1B332D] w-full flex justify-center">
                  <a
                    href={`https://wa.me/919867781756?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-emerald-400 hover:underline"
                  >
                    <span>Need immediate response? Open in WhatsApp &rarr;</span>
                  </a>
                </div>
              </div>
            ) : status === 'error' ? (
              <div className="text-center py-12 flex flex-col items-center gap-3 font-mono">
                <span className="material-symbols-outlined text-5xl text-rose-400">error</span>
                <h3 className="text-xl font-bold text-[#F5F6F2]">Submission could not be completed</h3>
                <p className="text-[#9CA8A3] text-xs max-w-md">
                  Please reach out directly on WhatsApp or Email for an instant reply:
                </p>
                <div className="mt-4 flex flex-wrap gap-3 justify-center">
                  <a
                    href={`https://wa.me/919867781756?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-xs"
                  >
                    Chat on WhatsApp &rarr;
                  </a>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="btn-secondary text-xs"
                  >
                    Try Form Again
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 animate-on-scroll delay-100">
                  <div>
                    <label htmlFor="contact-name" className="text-xs font-mono text-[#F5F6F2] mb-1.5 block">
                      Your Name <span className="text-[#D4A853]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded bg-[#0D1917] border border-[#1B332D] p-2.5 text-sm text-[#F5F6F2] placeholder:text-[#6B7E77] focus:outline-none focus:border-[#D4A853] font-mono transition"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="contact-email" className="text-xs font-mono text-[#F5F6F2] mb-1.5 block">
                      Work Email <span className="text-[#D4A853]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded bg-[#0D1917] border border-[#1B332D] p-2.5 text-sm text-[#F5F6F2] placeholder:text-[#6B7E77] focus:outline-none focus:border-[#D4A853] font-mono transition"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="contact-service" className="text-xs font-mono text-[#F5F6F2] mb-1.5 block">
                    What are we building?
                  </label>
                  <select
                    id="contact-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full rounded bg-[#0D1917] border border-[#1B332D] p-2.5 text-sm text-[#F5F6F2] focus:outline-none focus:border-[#D4A853] font-mono transition"
                  >
                    <option>High-Converting Website Development</option>
                    <option>Custom Web Application & Portal</option>
                    <option>Workflow & API Automation</option>
                    <option>Performance Optimization & Code Audit</option>
                    <option>Complete Digital Overhaul</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="contact-notes" className="text-xs font-mono text-[#F5F6F2] mb-1.5 flex justify-between">
                    <span>Project Context / Existing Bottlenecks</span>
                    <span className="text-[#6B7E77] font-normal">Optional</span>
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={4}
                    placeholder="Briefly tell me about your project, timeline targets, or link to your current site..."
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full rounded bg-[#0D1917] border border-[#1B332D] p-2.5 text-sm text-[#F5F6F2] placeholder:text-[#6B7E77] focus:outline-none focus:border-[#D4A853] font-mono transition resize-none"
                  />
                </div>
                
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary w-full sm:flex-1 py-3 text-sm font-mono tracking-tight"
                  >
                    {status === 'submitting' ? 'Dispatching to Saksham...' : 'Send Inquiry to Saksham &rarr;'}
                  </button>

                  <a
                    href={`https://wa.me/919867781756?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full sm:w-auto py-3 text-xs font-mono flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-emerald-400 text-[16px]">chat</span>
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

                <div className="pt-3 mt-1 border-t border-white/[0.06] flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] font-mono text-[#9CA8A3]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[14px] text-emerald-400">lock</span>
                    <span>NDA-Ready Confidentiality</span>
                  </span>
                  <span className="hidden sm:inline text-white/15">|</span>
                  <span>Guaranteed direct response within 2 hours &bull; No marketing lists</span>
                </div>
              </div>
            )}
          </form>
        </div>

      </div>
    </section>
  );
}
