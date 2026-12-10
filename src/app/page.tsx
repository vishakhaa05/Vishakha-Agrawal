import { Navbar } from "@/components/Navbar";
import {
  HeroSection,
  PersonSection,
} from "@/components/sections/HeroAndPerson";
import {
  ExperienceSection,
  JourneySection,
} from "@/components/sections/JourneyAndExperience";
import { SelectedWorkSection } from "@/components/sections/SelectedWork";
import {
  ProcessSection,
  ToolkitSection,
} from "@/components/sections/ProcessAndToolkit";
import {
  BeyondSection,
  ClosingSection,
  LearningSection,
} from "@/components/sections/LearningFutureClosing";

export default function HomePage() {
  return (
    <div className="editorial-dark-canvas min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <PersonSection />
        <JourneySection />
        <ExperienceSection />
        <SelectedWorkSection />
        <ProcessSection />
        <ToolkitSection />
        <LearningSection />
        <BeyondSection />
      </main>
      <ClosingSection />
    </div>
  );
}
