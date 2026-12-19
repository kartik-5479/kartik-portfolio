import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeIn, LiveProjectButton } from "./Reusable";

interface ProjectItem {
  num: string;
  name: string;
  category: string;
  summary: string;
  tech: string[];
  link: string;
  images: {
    col1Top: string;
    col1Bottom: string;
    col2: string;
  };
}

const PROJECTS: ProjectItem[] = [
  {
    num: "01",
    name: "Jod Sparsh",
    category: "Full-Stack & Backend",
    summary:
      "Full-stack web and backend application featuring relational database schemas, RESTful API endpoints, and clean server-side validation.",
    tech: ["Next.js", "Python", "REST APIs", "SQLite", "CSS3"],
    link: "https://www.jodsparsh.com/",
    images: {
      col1Top: "/images/projects/jod-sparsh-1.png",
      col1Bottom: "/images/projects/jod-sparsh-2.png",
      col2: "/images/projects/jod-sparsh-3.png",
    },
  },
  {
    num: "02",
    name: "K&G Log",
    category: "Logging & Record System",
    summary:
      "Structured logging and record management system for personal vlogging with normalized SQL tables and Python CRUD backend endpoints.",
    tech: ["Python", "SQL", "REST APIs", "Next.js", "Supabase"],
    link: "https://kg-log.vercel.app/",
    images: {
      col1Top: "/images/projects/kg-log-1.png",
      col1Bottom: "/images/projects/kg-log-2.png",
      col2: "/images/projects/kg-log-3.png",
    },
  },
  {
    num: "03",
    name: "MealMetric",
    category: "ML & Nutrition Tracker",
    summary:
      "Flask-based calorie tracking and BMI calculation web app with food logging, meal recommendations, and SQLite persistence.",
    tech: ["Python", "Flask", "SQLite", "Machine Learning"],
    link: "https://meal-metric.vercel.app/",
    images: {
      col1Top: "/images/projects/mealmetric-1.png",
      col1Bottom: "/images/projects/mealmetric-2.png",
      col2: "/images/projects/mealmetric-3.png",
    },
  },
  {
    num: "04",
    name: "Pulse Metrics",
    category: "AI Medical Report Analysis",
    summary:
      "AI-powered medical report analysis platform using Google Gemini to extract lab parameters, compare values against reference ranges, and deliver plain-language summaries.",
    tech: ["Python", "Streamlit", "Google Gemini", "PyMuPDF", "Pillow", "Pandas", "NumPy"],
    link: "https://pusle-metrics-kartik.streamlit.app/",
    images: {
      col1Top: "/images/projects/pulse-metrics-1.png",
      col1Bottom: "/images/projects/pulse-metrics-2.png",
      col2: "/images/projects/pulse-metrics-3.png",
    },
  },
];

/* Fallback-safe image tile */
const ProjectImage: React.FC<{
  src: string;
  alt: string;
  label: string;
  className?: string;
  style?: React.CSSProperties;
}> = ({ src, alt, label, className = "", style }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full rounded-[20px] sm:rounded-[32px] md:rounded-[36px] bg-gradient-to-br from-[#16181D] to-[#0C0C0C] border border-[#D7E2EA]/20 flex flex-col items-center justify-center p-3 sm:p-4 text-center ${className}`}
        style={style}
      >
        <span className="text-[#D7E2EA]/40 text-[10px] sm:text-xs uppercase tracking-widest mb-1">
          Screenshot Slot
        </span>
        <span className="text-[#D7E2EA]/80 text-xs sm:text-base font-medium leading-tight">
          {label}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`w-full object-cover rounded-[20px] sm:rounded-[32px] md:rounded-[36px] ${className}`}
      style={style}
    />
  );
};

interface CardProps {
  project: ProjectItem;
  index: number;
  total: number;
}

const ProjectCard: React.FC<CardProps> = ({ project, index, total }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="h-auto sm:h-[95vh] mb-8 sm:mb-0 flex items-start justify-center relative sm:sticky sm:top-4 md:top-6"
    >
      <motion.div
        style={{
          scale,
        }}
        className="relative w-full max-w-6xl rounded-[28px] sm:rounded-[40px] md:rounded-[48px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-5 md:p-6 shadow-2xl"
      >
        {/* Top Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3 sm:gap-4">
            <span
              className="font-black text-[#D7E2EA] leading-none"
              style={{ fontSize: "clamp(1.8rem, 4.5vw, 60px)" }}
            >
              {project.num}
            </span>
            <div>
              <span className="text-[#D7E2EA]/60 text-[10px] sm:text-xs uppercase tracking-widest block">
                {project.category}
              </span>
              <h3 className="text-[#D7E2EA] font-bold uppercase text-lg sm:text-xl md:text-2xl tracking-tight">
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton href={project.link} label="Live Project" />
        </div>

        {/* Summary & Tech chips */}
        <p className="text-[#D7E2EA]/75 text-xs sm:text-sm font-light max-w-3xl mb-2">
          {project.summary}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider bg-[#D7E2EA]/10 text-[#D7E2EA] border border-[#D7E2EA]/20"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Bottom Image Grid: 2-col row on mobile, stacked left col + right col on desktop */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Left Column (side-by-side on mobile) */}
          <div className="w-full sm:w-[40%] grid grid-cols-2 sm:flex sm:flex-col gap-3">
            <ProjectImage
              src={project.images.col1Top}
              alt={`${project.name} preview 1`}
              label={`${project.name} — View 1`}
              className="h-[100px] sm:h-[125px] md:h-[140px]"
            />
            <ProjectImage
              src={project.images.col1Bottom}
              alt={`${project.name} preview 2`}
              label={`${project.name} — View 2`}
              className="h-[100px] sm:h-[125px] md:h-[140px]"
            />
          </div>

          {/* Right Column */}
          <div className="w-full sm:w-[60%]">
            <ProjectImage
              src={project.images.col2}
              alt={`${project.name} main view`}
              label={`${project.name} — Main Dashboard`}
              className="h-[150px] sm:h-[262px] md:h-[292px]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative z-10 w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-16 sm:pb-28"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-10 sm:mb-16 md:mb-20"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          Project
        </h2>
      </FadeIn>

      <div className="relative">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.num}
            project={project}
            index={index}
            total={PROJECTS.length}
          />
        ))}
      </div>
    </section>
  );
};
