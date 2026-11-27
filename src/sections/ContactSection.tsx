import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Mail, Phone, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SpeechBubble } from '../components/SpeechBubble';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    category: 'DIGITAL DEVELOPMENT',
    details: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const serviceCategories = [
    'DIGITAL DEVELOPMENT',
    'BUSINESS SOLUTIONS',
    'AI & AUTOMATION',
    'DIGITAL EXPERIENCE & GROWTH'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.details.trim()) {
      setErrorMessage('Please fill out your name, email, and project details.');
      return;
    }

    setErrorMessage('');
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);

      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#E02020', '#171717', '#FFFFFF']
      });
    }, 600);
  };

  return (
    <section id="connect" className="h-screen w-full flex items-center justify-center bg-[#FAFAFC] relative overflow-hidden pt-12 pb-4 border-t border-[#171717]/5">
      {/* Background Architectural Canvas lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#171717_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center h-full max-h-[820px]">
        
        {/* Section Heading */}
        <div className="mb-4">
          <h2 className="text-xl sm:text-2xl font-black text-[#171717] tracking-tight">
            Contact
          </h2>
        </div>

        {/* 2 Halves Grid: Swapped -> Left Side Content (col-span-5), Right Side Form (col-span-7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* LEFT SIDE: Content Text & Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            
            <div className="space-y-3">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#171717] tracking-tight leading-tight">
                Enough about me.<br />
                Tell me about <span className="text-[#E02020]">you</span>.
              </h3>
              <p className="text-sm text-[#171717]/75 leading-relaxed font-normal">
                Ready to build something impactful? Tell me about your idea, challenge or vision. Let's create purposeful digital solutions with clean and lasting commitment.
              </p>
            </div>

            {/* Direct Contact Details: Email, Phone Number, Location */}
            <div className="space-y-3 pt-3 border-t border-[#171717]/10">
              {/* Email */}
              <a 
                href="mailto:info@zevo.com" 
                className="flex items-start gap-3 p-2.5 -mx-2.5 rounded-xl hover:bg-white hover:shadow-sm border border-transparent hover:border-[#171717]/10 transition-all group"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-[#171717]/10 flex items-center justify-center text-[#E02020] group-hover:bg-[#E02020] group-hover:text-white transition-colors shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#171717]/60">Email</h4>
                  <p className="text-xs sm:text-sm font-semibold text-[#171717] group-hover:text-[#E02020] transition-colors">
                    info@zevo.com
                  </p>
                </div>
              </a>

              {/* Number */}
              <a 
                href="tel:0000000000" 
                className="flex items-start gap-3 p-2.5 -mx-2.5 rounded-xl hover:bg-white hover:shadow-sm border border-transparent hover:border-[#171717]/10 transition-all group"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-[#171717]/10 flex items-center justify-center text-[#E02020] group-hover:bg-[#E02020] group-hover:text-white transition-colors shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#171717]/60">Phone Number</h4>
                  <p className="text-xs sm:text-sm font-semibold text-[#171717] group-hover:text-[#E02020] transition-colors">
                    00000 00000
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-start gap-3 p-2.5 -mx-2.5 rounded-xl">
                <div className="w-9 h-9 rounded-lg bg-white border border-[#171717]/10 flex items-center justify-center text-[#E02020] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#171717]/60">Location</h4>
                  <p className="text-xs sm:text-sm font-semibold text-[#171717]">
                    ZEVO - Global Technology Partner , Banglore
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: Form Container */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#171717]/10 rounded-2xl p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-4"
                >
                  <div className="w-14 h-14 bg-[#E02020]/10 text-[#E02020] rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-[#171717]">
                    Project Brief Received!
                  </h3>

                  <div className="max-w-sm mx-auto">
                    <SpeechBubble
                      text="Got it! I am already reviewing your project details. We will reach back out within 24 hours."
                      className="mb-2"
                    />
                  </div>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        company: '',
                        category: 'DIGITAL DEVELOPMENT',
                        details: ''
                      });
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#171717] hover:bg-black text-white text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  
                  {errorMessage && (
                    <div className="p-2.5 rounded-lg bg-red-50 border border-[#E02020]/20 flex items-center gap-2 text-xs text-[#E02020] font-medium">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Row 1: Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#171717] mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Mercer"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAFAFC] border border-[#171717]/10 focus:border-[#E02020] focus:bg-white focus:outline-none transition-colors text-xs font-medium text-[#171717]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#171717] mb-1">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAFAFC] border border-[#171717]/10 focus:border-[#E02020] focus:bg-white focus:outline-none transition-colors text-xs font-medium text-[#171717]"
                      />
                    </div>
                  </div>

                  {/* Row 2: Company & Category */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#171717] mb-1">
                        Company Name (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Mercer Labs"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAFAFC] border border-[#171717]/10 focus:border-[#E02020] focus:bg-white focus:outline-none transition-colors text-xs font-medium text-[#171717]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#171717] mb-1">
                        Interested Solution
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAFAFC] border border-[#171717]/10 focus:border-[#E02020] focus:bg-white focus:outline-none transition-colors text-xs font-medium text-[#171717] cursor-pointer"
                      >
                        {serviceCategories.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Details */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#171717] mb-1">
                      Project Details *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      placeholder="Tell us about the product or challenge you are looking to solve..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAFAFC] border border-[#171717]/10 focus:border-[#E02020] focus:bg-white focus:outline-none transition-colors text-xs font-medium text-[#171717] resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-1.5">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#E02020] hover:bg-[#c41818] text-white font-semibold text-xs tracking-wide transition-all transform hover:-translate-y-0.5 shadow-[0_4px_16px_rgba(224,32,32,0.25)] disabled:opacity-50 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{submitting ? 'Sending...' : 'Send Project Brief'}</span>
                    </button>
                  </div>

                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
