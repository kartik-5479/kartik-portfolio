import React from "react";
import { ArrowUp, Mail, MessageCircle, Code2, Briefcase } from "lucide-react";
import { FadeIn, ContactButton } from "./Reusable";

interface FooterSectionProps {
  onContactClick: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onContactClick }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-20 w-full bg-[#0C0C0C] border-t border-[#D7E2EA]/15 px-6 md:px-10 pt-20 pb-10">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-8">
        <FadeIn delay={0} y={30}>
          <span className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#D7E2EA]/50 block mb-3">
            Have an idea or opportunity?
          </span>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(2.8rem, 10vw, 130px)" }}
          >
            Let&rsquo;s Build
          </h2>
        </FadeIn>

        <FadeIn delay={0.15} y={20}>
          <p className="text-[#D7E2EA]/70 font-light max-w-md text-sm sm:text-base leading-relaxed">
            Open to AI, Machine Learning, and Python Backend internships, freelance
            projects, and collaborations.
          </p>
        </FadeIn>

        <FadeIn delay={0.25} y={20}>
          <ContactButton onClick={onContactClick} label="Get In Touch" />
        </FadeIn>

        {/* Social Links Row */}
        <FadeIn delay={0.3} y={20}>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=kartiknabha5479@gmail.com"

              className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#D7E2EA]/15 text-[#D7E2EA]/80 hover:text-white hover:border-[#D7E2EA]/50 text-xs uppercase tracking-wider transition-colors"
            >
              <Mail className="w-4 h-4" /> Gmail
            </a>
            <a
              href="https://wa.me/919814602829"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#D7E2EA]/15 text-[#D7E2EA]/80 hover:text-white hover:border-green-400/60 text-xs uppercase tracking-wider transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
            <a
              href="https://github.com/kartik-5479"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#D7E2EA]/15 text-[#D7E2EA]/80 hover:text-white hover:border-white/60 text-xs uppercase tracking-wider transition-colors"
            >
              <Code2 className="w-4 h-4" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/kartik-k-9325a9370/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#D7E2EA]/15 text-[#D7E2EA]/80 hover:text-white hover:border-blue-400/60 text-xs uppercase tracking-wider transition-colors"
            >
              <Briefcase className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </FadeIn>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="w-full mt-14 pt-6 border-t border-[#D7E2EA]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs uppercase tracking-widest text-[#D7E2EA]/40">
          <span>&copy; 2026 Kartik &mdash; AI &amp; Backend Engineer</span>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[#D7E2EA]/70 hover:text-white transition-colors"
          >
            Back to Top
            <span className="p-1.5 rounded-full border border-[#D7E2EA]/25">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};
