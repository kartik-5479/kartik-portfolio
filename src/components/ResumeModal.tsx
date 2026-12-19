import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, ExternalLink } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl h-[85vh] flex flex-col rounded-[28px] border border-[#D7E2EA]/25 bg-[#111214] overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#D7E2EA]/15">
              <div>
                <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-[#D7E2EA]">
                  Resume
                </h3>
                <p className="text-xs text-[#D7E2EA]/60">
                  Kartik &mdash; AI &amp; Backend Engineer
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA] hover:border-[#D7E2EA]/60 text-xs uppercase tracking-wider transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Open
                </a>

                <a
                  href="/resume.pdf"
                  download="Kartik_Resume.pdf"
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D7E2EA] text-[#0C0C0C] hover:bg-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <Download className="w-3.5 h-3.5" /> Download
                </a>

                <button
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="p-2 rounded-full text-[#D7E2EA]/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="flex-1 bg-[#0C0C0C]">
              <iframe
                src="/resume.pdf"
                title="Kartik Resume Preview"
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
