import { existsSync } from "node:fs";
import { Footer } from "./features/footer/footer";
import LandingHero from "./features/landing/hero";
import HeroCodeSection from "./features/landing/hero-code-section";
import { getExamples } from "./features/landing/examples";
import LandingFeatures from "./features/landing/features";
import { SupportedModelsPreview } from "./features/landing/cta-card";
import release from "@/lib/sdk-release.json";

export default async function Home() {
  const downloads = [release.tarball, release.source].every(file => existsSync(`public/sdk-downloads/${file.name}`));
  const examples = await getExamples();
  return (
    <>
      <main className="relative isolate overflow-clip">
        <LandingHero downloads={downloads} />
        <div id="features" className="scroll-mt-24">
          <HeroCodeSection examples={examples} downloads={downloads} />
        </div>
        <SupportedModelsPreview />
        <LandingFeatures />
      </main>
      <Footer />
    </>
  );
}
