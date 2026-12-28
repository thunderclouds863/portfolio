import type { Metadata } from "next";
import { Suspense } from "react";

import { Missing } from "@/components/content/missing";
import { BilingualText } from "@/components/i18n/bilingual";
import { SubpageBackBar } from "@/components/layout/subpage-nav";
import { Reveal } from "@/components/motion/reveal";
import { RecommendationForm } from "@/components/testimonials/recommendation-form";
import {
  RelationshipChips,
  RelationshipFilter,
  type RelationshipOption,
} from "@/components/testimonials/relationship-filter";
import { TestimonialCard, relationshipText } from "@/components/testimonials/testimonial-card";
import { getHomeData } from "@/lib/home-data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Recommendations",
  description: "Recommendations and testimonials for Desi Armanda Sari, published with permission.",
  path: "/testimonials",
});

// FR-TST-02 + Phase 3: published recommendations filterable by relationship (URL query),
// plus a moderated public submission form that sends [PENDING MODERATION] emails to the
// owner for manual review and never publishes automatically.
export default async function TestimonialsPage() {
  const { recommendations } = await getHomeData();
  const options: RelationshipOption[] = [];
  for (const item of recommendations) {
    const existing = options.find((o) => o.value === item.relationship);
    if (existing) existing.count += 1;
    else options.push({ value: item.relationship, label: relationshipText(item), count: 1 });
  }

  return (
    <div className="mx-auto flex max-w-[1160px] flex-col gap-10 px-5 pt-24 pb-28 md:px-8 md:pt-28">
      <SubpageBackBar
        backHref="/"
        backLabel="Back to home"
        backLabelId="Kembali ke beranda"
        current="Recommendations"
        currentId="Rekomendasi"
      />
      <header className="flex flex-col gap-4">
        <p className="text-meta text-green-dim text-xs">
          <span className="text-amber">&gt;</span> cat ./recommendations
        </p>
        <h1 className="font-display text-4xl leading-[1.04] font-bold tracking-tight text-white sm:text-5xl">
          <BilingualText en="Recommendations" id="Rekomendasi" />
        </h1>
        <p className="text-meta text-muted text-xs">
          <BilingualText
            en="Published with permission and displayed verbatim in the recommender's original wording."
            id="Dipublikasikan atas izin pemberi rekomendasi dan ditampilkan apa adanya sesuai kutipan asli."
          />
        </p>
      </header>

      {recommendations.length === 0 ? (
        <Missing what="published LinkedIn recommendations with permission (IN-08)" />
      ) : (
        <>
          <Suspense
            fallback={
              <RelationshipChips active="all" options={options} total={recommendations.length} />
            }
          >
            <RelationshipFilter options={options} total={recommendations.length} />
          </Suspense>
          <Reveal as="ul" stagger data-testimonial-list="" className="grid gap-6 md:grid-cols-2">
            {recommendations.map((item) => (
              <li key={item.slug} data-relationship={item.relationship}>
                <TestimonialCard item={item} />
              </li>
            ))}
          </Reveal>
        </>
      )}

      <RecommendationForm />
    </div>
  );
}
