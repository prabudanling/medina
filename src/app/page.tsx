import { Navbar } from "@/components/medina/navbar";
import { Hero } from "@/components/medina/hero";
import { Vision } from "@/components/medina/vision";
import { Impact } from "@/components/medina/impact";
import { CommandCenter } from "@/components/medina/command-center";
import { Benchmarking } from "@/components/medina/benchmarking";
import { GigaProjects } from "@/components/medina/giga-projects";
import { SovereigntyScorecard } from "@/components/medina/sovereignty-scorecard";
import { GlobalBestPractices } from "@/components/medina/global-best-practices";
import { Ecosystem } from "@/components/medina/ecosystem";
import { CitizenJourney } from "@/components/medina/citizen-journey";
import { DomainsExplorer } from "@/components/medina/domains";
import { Organization } from "@/components/medina/organization";
import { Roadmap } from "@/components/medina/roadmap";
import { FutureCivilization } from "@/components/medina/future-civilization";
import { Investment } from "@/components/medina/investment";
import { Stakeholders } from "@/components/medina/stakeholders";
import { Partnership } from "@/components/medina/partnership";
import { Footer } from "@/components/medina/footer";
import { AIAssistant } from "@/components/medina/ai-assistant";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        {/* Cinematic entry — vision & impact */}
        <Hero />
        <Vision />
        <Impact />

        {/* Real-time nation pulse — Singapore Smart Nation / Dubai Command Center style */}
        <CommandCenter />

        {/* Global positioning — benchmark vs world leaders */}
        <Benchmarking />

        {/* Megaprojects — NEOM / PIF giga-projects approach */}
        <GigaProjects />

        {/* Sovereignty measurement — 8 dimensions radar */}
        <SovereigntyScorecard />

        {/* Global learning — 16 innovations from 9 countries */}
        <GlobalBestPractices />

        {/* Ecosystem architecture & citizen transformation */}
        <Ecosystem />
        <CitizenJourney />

        {/* Complete architecture — 20 Domain × 165 PGA */}
        <DomainsExplorer />
        <Organization />
        <Roadmap />

        {/* Future vision — Indonesia Emas 2045 + Japan Society 5.0 */}
        <FutureCivilization />

        {/* Investment & partnership */}
        <Investment />
        <Stakeholders />
        <Partnership />
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
}
