"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail, Send, Sparkles, ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";

const topics = [
  "Coffee Chat",
  "Creative Collaboration",
  "Product Idea",
  "Just Saying Hi",
];

interface ContactFooterProps {
  standaloneHref?: string;
}

export function ContactFooter({ standaloneHref }: ContactFooterProps) {
  const [selectedTopic, setSelectedTopic] = useState(topics[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <section id="contact" className="relative pt-8 pb-12 px-4 sm:px-8 overflow-hidden">
      {/* Warm sunlit glow at bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 h-[380px] w-[760px] rounded-full bg-emerald-400/15 blur-[140px]"
      />

      <div className="mx-auto max-w-[1220px] space-y-10">
        <div className="glass-frame rounded-[28px] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left invitation */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/12 border border-white/25 px-3.5 py-1 text-[12px] text-emerald-200">
                  <Sparkles className="h-3.5 w-3.5 text-[#32d57c]" />
                  <span>Open for thoughtful conversations</span>
                </div>
                {standaloneHref && (
                  <Link
                    href={standaloneHref}
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 px-3 py-1 text-[12px] font-medium text-white/90 transition-colors"
                  >
                    <span>Contact Page</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-emerald-300" />
                  </Link>
                )}
              </div>

              <h2 className="text-[36px] sm:text-[46px] font-normal tracking-[-0.03em] leading-[1.08] text-white">
                Let&apos;s talk about ideas, life, or building together.
              </h2>

              <p className="text-[15px] leading-[1.65] text-white/80">
                Whether you want to collaborate on a calm digital product, trade book recommendations, or simply say hello—my inbox is always a warm, unhurried place.
              </p>

              <div className="pt-2 space-y-3">
                <a
                  href={`mailto:${profileData.brand.email}`}
                  className="inline-flex items-center gap-2.5 text-[14.5px] text-white hover:text-emerald-300 transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#32d57c]" />
                  <span>{profileData.brand.email}</span>
                </a>
                <p className="text-[13px] text-white/55">
                  {profileData.brand.location}
                </p>
              </div>
            </div>

            {/* Right interactive message card */}
            <div className="lg:col-span-7">
              <div className="rounded-[22px] bg-[#0c1f16]/60 border border-white/20 p-6 sm:p-8">
                {sent ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="mx-auto h-12 w-12 rounded-full bg-emerald-400/20 border border-emerald-300/40 flex items-center justify-center text-[#32d57c]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="text-[22px] font-medium text-white">
                      Note received, {name}!
                    </h3>
                    <p className="text-[14.5px] text-white/75 max-w-[380px] mx-auto leading-relaxed">
                      Thanks for reaching out about <span className="text-emerald-300">{selectedTopic}</span>. This demo form confirms your UI works smoothly—wire it to your preferred email API or Resend whenever ready.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName("");
                        setEmail("");
                        setMessage("");
                      }}
                      className="mt-2 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 px-5 py-2 text-[13.5px] text-white cursor-pointer"
                    >
                      Send another note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <span className="block text-[12px] uppercase tracking-[0.12em] text-white/60 mb-2.5">
                        What brings you here?
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {topics.map((topic) => {
                          const active = topic === selectedTopic;
                          return (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => setSelectedTopic(topic)}
                              className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all cursor-pointer ${
                                active
                                  ? "bg-white text-slate-900"
                                  : "bg-white/10 text-white/80 hover:bg-white/18 border border-white/15"
                              }`}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[12px] text-white/70 mb-1.5"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Jordan Lee"
                          className="w-full rounded-xl bg-white/[0.07] border border-white/20 px-4 py-2.5 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#32d57c]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[12px] text-white/70 mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jordan@example.com"
                          className="w-full rounded-xl bg-white/[0.07] border border-white/20 px-4 py-2.5 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#32d57c]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[12px] text-white/70 mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share a thought, idea, or question..."
                        className="w-full rounded-xl bg-white/[0.07] border border-white/20 px-4 py-3 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#32d57c] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#32d57c] hover:bg-[#47e28d] text-[#082415] font-semibold text-[14px] px-7 py-3 shadow-[0_10px_28px_rgba(50,213,124,0.34)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span>Send Note</span>
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
