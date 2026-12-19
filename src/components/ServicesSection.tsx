import React from "react";
import { FadeIn } from "./Reusable";

const SERVICES = [
  {
    num: "01",
    name: "AI & LLM Applications",
    desc: "Building intelligent web apps powered by Google Gemini, LLMs, Streamlit, and structured prompt engineering to turn complex data into plain-language insights.",
  },
  {
    num: "02",
    name: "Machine Learning & Data",
    desc: "Developing predictive models, feature engineering pipelines, and data-driven dashboards using Python, Pandas, NumPy, and Scikit-learn.",
  },
  {
    num: "03",
    name: "Backend & API Engineering",
    desc: "Designing reliable RESTful APIs, normalized relational SQL schemas, and clean server-side logic with Python, Flask, SQLite, and Supabase.",
  },
  {
    num: "04",
    name: "Full-Stack Web Development",
    desc: "Shipping responsive, modern full-stack applications using Next.js, React, TypeScript, Tailwind CSS, and seamless frontend-to-backend integration.",
  },
  {
    num: "05",
    name: "Document & Media Processing",
    desc: "Automated PDF parsing, text extraction, and image validation pipelines built with PyMuPDF and Pillow for real-world AI workflows.",
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="w-full bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.num} delay={i * 0.1} y={30}>
            <div
              className={`flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 py-8 sm:py-10 md:py-12 ${
                i !== SERVICES.length - 1
                  ? "border-b border-[rgba(12,12,12,0.15)]"
                  : ""
              }`}
            >
              <span
                className="font-black text-[#0C0C0C] leading-none flex-shrink-0 sm:w-[160px] md:w-[220px]"
                style={{ fontSize: "clamp(3rem, 10vw, 140px)" }}
              >
                {service.num}
              </span>
              <div className="flex flex-col gap-2">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] tracking-wide"
                  style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}
                >
                  {service.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl text-[#0C0C0C]/60"
                  style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)" }}
                >
                  {service.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};
