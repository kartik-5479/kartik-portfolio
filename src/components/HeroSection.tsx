import React from "react";
import { motion } from "framer-motion";
import { FadeIn, Magnet, ContactButton } from "./Reusable";

interface HeroSectionProps {
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  return (
    <section
      id="hero"
      className="relative h-screen w-full flex flex-col justify-between bg-[#0C0C0C] overflow-hidden"
      style={{ overflowX: "clip" }}
    >
      {/* Top Group: Navbar + Headline stacked cleanly */}
      <div className="w-full z-20 flex flex-col">
        {/* Navbar */}
        <FadeIn delay={0} y={-20} className="w-full">
          <nav className="w-full flex justify-between items-center px-6 md:px-10 pt-5 md:pt-7">
            <a
              href="#about"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
            >
              About
            </a>
            <a
              href="#services"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
            >
              Services
            </a>
            <a
              href="#projects"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
            >
              Projects
            </a>
            <button
              onClick={onContactClick}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
            >
              Contact
            </button>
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
