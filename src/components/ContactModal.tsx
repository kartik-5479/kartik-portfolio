import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Code2, Briefcase, MessageCircle, ExternalLink } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CONTACT_LINKS = [
  {
    label: "Gmail",
    value: "kartiknabha5479@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=kartiknabha5479@gmail.com",
    icon: Mail,
    accent: "hover:border-red-400/60",
  },
  {
    label: "WhatsApp",
    value: "+91 9814602829",
    href: "https://wa.me/919814602829",
    icon: MessageCircle,
    accent: "hover:border-green-400/60",
  },
  {
    label: "GitHub",
    value: "github.com/kartik-5479",
    href: "https://github.com/kartik-5479",
    icon: Code2,
    accent: "hover:border-white/60",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/kartik-k-9325a9370",
    href: "https://www.linkedin.com/in/kartik-k-9325a9370/",
    icon: Briefcase,
    accent: "hover:border-blue-400/60",
  },
];

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[32px] border border-[#D7E2EA]/25 bg-[#111214] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold uppercase tracking-tight text-[#D7E2EA]">
                  Let&rsquo;s Connect
                </h3>
                <p className="text-sm text-[#D7E2EA]/60 font-light">
                  Reach out for internships, projects, or collaborations.
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close contact modal"
                className="p-2 rounded-full text-[#D7E2EA]/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {CONTACT_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center justify-between p-4 rounded-2xl bg-[#0C0C0C] border border-[#D7E2EA]/15 transition-all duration-200 ${item.accent}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2.5 rounded-xl bg-white/5 text-[#D7E2EA]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/50">
                          {item.label}
                        </span>
                        <span className="block text-sm sm:text-base font-medium text-[#D7E2EA]">
                          {item.value}
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#D7E2EA]/40 group-hover:text-[#D7E2EA] transition-colors" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
