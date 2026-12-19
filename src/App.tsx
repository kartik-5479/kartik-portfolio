import { useState } from "react";
import ClickSpark from "./components/ClickSpark";
import { HeroSection } from "./components/HeroSection";
import { MarqueeSection } from "./components/MarqueeSection";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { FooterSection } from "./components/FooterSection";
import { ContactModal } from "./components/ContactModal";
import { ResumeModal } from "./components/ResumeModal";

export function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <ClickSpark
      sparkColor={["#D7E2EA", "#a855f7", "#f97316"]}
      shape="line"
      sparkCount={8}
      sparkSize={12}
      sparkRadius={26}
      duration={450}
      glow={0.4}
    >
      <main
        className="min-h-screen w-full bg-[#0C0C0C] text-[#D7E2EA]"
        style={{ overflowX: "clip" }}
      >
        <HeroSection
          onContactClick={() => setContactOpen(true)}
          onResumeClick={() => setResumeOpen(true)}
        />
        <MarqueeSection />
        <AboutSection onContactClick={() => setContactOpen(true)} />
        <ServicesSection />
        <ProjectsSection />
        <FooterSection onContactClick={() => setContactOpen(true)} />
        <ContactModal
          isOpen={contactOpen}
          onClose={() => setContactOpen(false)}
        />
        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </main>
    </ClickSpark>
  );
}

export default App;
