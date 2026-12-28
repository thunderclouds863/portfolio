import { BilingualText } from "@/components/i18n/bilingual";
import { PageDepthBackdrop } from "@/components/motion/page-depth-backdrop";
import { About } from "@/components/sections/about";
import { Approach } from "@/components/sections/approach";
import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { JourneyWave } from "@/components/sections/journey-wave";
import { Projects } from "@/components/sections/projects";
import { Section } from "@/components/sections/section";
import { Stack } from "@/components/sections/stack";
import { Testimonials } from "@/components/sections/testimonials";
import { WorkspaceDeckRail } from "@/components/sections/workspace-deck-rail";
import { JsonLd } from "@/components/seo/json-ld";
import { getHomeData } from "@/lib/home-data";
import { ID_EXPERIENCE } from "@/lib/i18n/id-content";
import { pageMetadata, personJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({ path: "/" });

// Evidence-first Portfolio Playground (no CV duplication — Experience, Education,
// and IP details live cleanly on /cv):
// Hero -> 01 Projects -> 02 Why IE + System Delivery -> 03 Capabilities
// -> 04 Approach & Real Artifacts -> 05 Stack -> 06 Testimonials -> 07 Contact
export default async function Home() {
  const data = await getHomeData();
  const hasTestimonials = data.recommendations.length > 0;
  const contactNum = String(hasTestimonials ? 8 : 7).padStart(2, "0");

  return (
    <>
      <JsonLd data={personJsonLd(data)} />
      <PageDepthBackdrop />
      <Hero profile={data.profile} settings={data.settings} />
      <Projects projects={data.featuredProjects} number="01" />
      {/* Engineering Workspace with Left Miniature Visual Deck Rail (xl+) */}
      <div className="relative mx-auto flex max-w-[1280px] gap-0 xl:px-4">
        <WorkspaceDeckRail />
        <div className="min-w-0 flex-1">
          <About profile={data.profile} education={data.education[0]} />
          <Section
            id="journey"
            number="03"
            title={<BilingualText en="Career Journey" id="Perjalanan Karier" />}
          >
            <JourneyWave items={data.experience} idItems={ID_EXPERIENCE} />
          </Section>
          <Capabilities settings={data.settings} projects={data.projects} number="04" />
          <Approach
            settings={data.settings}
            projects={data.projects}
            workSamples={data.workSamples}
            number="05"
          />
          <Stack skills={data.skills} projects={data.projects} number="06" />
        </div>
      </div>
      <Testimonials items={data.recommendations} number="07" />
      <Contact
        profile={data.profile}
        settings={data.settings}
        experience={data.experience}
        number={contactNum}
      />
    </>
  );
}
