import React, { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn, Magnet, ContactButton } from "./Reusable";

interface HeroSectionProps {
  onContactClick: () => void;
  onResumeClick: () => void;
}

type NavTab = {
  id: string;
  label: string;
  href?: string;
  onClick?: () => void;
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onContactClick,
  onResumeClick,
}) => {
  const [activeTab, setActiveTab] = useState<string>("about");
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const navTabs: NavTab[] = [
    { id: "about", label: "About", href: "#about" },
    { id: "services", label: "Services", href: "#services" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "resume", label: "Resume", onClick: onResumeClick },
    { id: "contact", label: "Contact", onClick: onContactClick },
  ];

  const currentPill = hoveredTab ?? activeTab;

  return (
    <section
      id="hero"
      className="relative h-screen w-full flex flex-col justify-between bg-[#0C0C0C] overflow-hidden"
      style={{ overflowX: "clip" }}
    >
      {/* Top Group: Sliding Tabs Navbar + Headline */}
      <div className="w-full z-20 flex flex-col">
        {/* Sliding Tabs Navbar */}
        <FadeIn delay={0} y={-20} className="w-full">
          <nav
            className="w-full flex justify-center px-4 md:px-10 pt-5 md:pt-7"
            onMouseLeave={() => setHoveredTab(null)}
          >
            <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 p-1.5 rounded-full bg-white/5 border border-[#D7E2EA]/15 backdrop-blur-md">
              {navTabs.map((tab) => {
                const isSelected = currentPill === tab.id;
                const sharedClass =
                  "relative px-3 sm:px-5 py-1.5 sm:py-2 rounded-full font-medium uppercase tracking-wider text-xs sm:text-sm md:text-base transition-colors duration-200 cursor-pointer";

                const content = (
                  <>
                    {isSelected && (
                      <motion.span
                        layoutId="nav-sliding-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#D7E2EA] -z-10"
                      />
                    )}
                    <span
                      className={
                        isSelected ? "text-[#0C0C0C]" : "text-[#D7E2EA]"
                      }
                    >
                      {tab.label}
                    </span>
                  </>
                );

                if (tab.href) {
                  return (
                    <a
                      key={tab.id}
                      href={tab.href}
                      onMouseEnter={() => setHoveredTab(tab.id)}
                      onClick={() => setActiveTab(tab.id)}
                      className={sharedClass}
                    >
                      {content}
                    </a>
                  );
                }

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onMouseEnter={() => setHoveredTab(tab.id)}
                    onClick={() => {
                      setActiveTab(tab.id);
                      tab.onClick?.();
                    }}
                    className={sharedClass}
                  >
                    {content}
                  </button>
                );
              })}
            </div>
          </nav>
        </FadeIn>

        {/* Massive Hero Heading right below Navbar */}
        <div className="w-full overflow-hidden px-4 md:px-8 mt-3 sm:mt-4 md:mt-2">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[13vw] sm:text-[13.5vw] md:text-[13vw] lg:text-[12.5vw]">
              Hi, i&rsquo;m kartik
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Centered Magnetic + Floating 3D Avatar */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 z-10 w-[260px] sm:w-[320px] md:w-[380px] lg:w-[440px] max-h-[58vh] flex items-end justify-center pointer-events-auto">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={500}
            strength={2}
            activeTransition="transform 0.25s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <img
                src="/images/kartik-3d.png"
                alt="Kartik 3D avatar"
                className="w-full max-h-[58vh] object-contain object-bottom drop-shadow-2xl"
              />
            </motion.div>
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="w-full flex justify-between items-end px-6 md:px-10 pb-6 sm:pb-8 md:pb-10 z-20">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[260px] md:max-w-[320px]"
            style={{ fontSize: "clamp(0.75rem, 1.3vw, 1.25rem)" }}
          >
            An AI &amp; Backend Engineer building intelligent, data-driven applications
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
};
