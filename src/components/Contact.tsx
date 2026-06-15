'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MessageSquare, Shield } from 'lucide-react';
import { GithubIcon, LeetCodeIcon } from './Icons';
import Magnetic from './Magnetic';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const validate = () => {
    let isValid = true;
    const newErrors = { name: '', email: '', message: '' };

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
      isValid = false;
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitState('submitting');

    // Simulate database write / network transmission lag
    setTimeout(() => {
      setSubmitState('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => {
        setSubmitState('idle');
      }, 5000);
    }, 2000);
  };

  const socialLinks = [
    { name: 'GitHub', icon: GithubIcon, url: 'https://github.com/sivasai37' },
    { name: 'LeetCode', icon: LeetCodeIcon, url: 'https://leetcode.com/mokara_siva' },
    { name: 'GeeksforGeeks', icon: Shield, url: 'https://www.geeksforgeeks.org/user/mokarasivasai' },
  ];

  return (
    <section id="contact" className="relative min-h-screen w-full py-28 px-6 md:px-12 bg-[#09090b]">
      {/* Top boundary separator */}
      <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      
      {/* Background glow overlay */}
      <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-indigo-500/5 blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Context details (5 cols) */}
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Connect</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-3">Let&apos;s build something epic.</h2>
            <p className="text-sm text-zinc-400 mt-6 leading-relaxed">
              If you are looking for a dedicated engineer, have a role to discuss, or just want to collaborate on open-source, drop a message.
            </p>

            {/* Social Links grid */}
            <div className="mt-12">
              <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Social Channels</span>
              <div className="flex gap-4 mt-4">
                {socialLinks.map((link) => (
                  <Magnetic key={link.name}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="glass-panel flex h-11 w-11 items-center justify-center rounded-full text-zinc-400 hover:text-white transition-colors"
                      title={link.name}
                    >
                      <link.icon className="h-5 w-5" />
                    </a>
                  </Magnetic>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact form (7 cols) */}
          <div className="lg:col-span-7 w-full">
            <div className="glass-panel border-beam-container rounded-3xl p-8 md:p-10 relative">
              <div className="border-beam" style={{ '--beam-size': '150px', '--beam-duration': '8s' } as React.CSSProperties} />

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className={`w-full h-11 px-4 rounded-xl bg-black/40 border text-sm text-white placeholder-zinc-600 focus:outline-none transition-all ${
                      errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-zinc-800 focus:border-indigo-500'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.name && (
                      <motion.span
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-[11px] text-red-400 font-semibold mt-1.5 block"
                      >
                        {errors.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    className={`w-full h-11 px-4 rounded-xl bg-black/40 border text-sm text-white placeholder-zinc-600 focus:outline-none transition-all ${
                      errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-zinc-800 focus:border-indigo-500'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.span
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-[11px] text-red-400 font-semibold mt-1.5 block"
                      >
                        {errors.email}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your project or opportunity..."
                    className={`w-full p-4 rounded-xl bg-black/40 border text-sm text-white placeholder-zinc-600 focus:outline-none resize-none transition-all ${
                      errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-zinc-800 focus:border-indigo-500'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.message && (
                      <motion.span
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-[11px] text-red-400 font-semibold mt-1.5 block"
                      >
                        {errors.message}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* Action button */}
                <div className="pt-2">
                  <Magnetic strength={0.25}>
                    <button
                      type="submit"
                      disabled={submitState === 'submitting'}
                      className="w-full sm:w-auto h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 text-sm font-semibold text-black transition-all hover:bg-zinc-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitState === 'idle' && (
                        <>
                          <span>Send Message</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                      {submitState === 'submitting' && (
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-black border-t-transparent" />
                      )}
                      {submitState === 'success' && (
                        <>
                          <span>Message Sent!</span>
                          <MessageSquare className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </Magnetic>
                </div>

                {/* Submit Feedback banner */}
                <AnimatePresence>
                  {submitState === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold leading-relaxed"
                    >
                      Thanks for reaching out! Your message has been simulated successfully. I will get back to you shortly.
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
