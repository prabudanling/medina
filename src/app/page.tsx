import { Navbar } from "@/components/medina/navbar";
import { Hero } from "@/components/medina/hero";
import { Vision } from "@/components/medina/vision";
import { Impact } from "@/components/medina/impact";
import { Benchmarking } from "@/components/medina/benchmarking";
import { Ecosystem } from "@/components/medina/ecosystem";
import { DomainsExplorer } from "@/components/medina/domains";
import { Organization } from "@/components/medina/organization";
import { Roadmap } from "@/components/medina/roadmap";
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
        <Hero />
        <Vision />
        <Impact />
        <Benchmarking />
        <Ecosystem />
        <DomainsExplorer />
        <Organization />
        <Roadmap />
        <Investment />
        <Stakeholders />
        <Partnership />
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
}
