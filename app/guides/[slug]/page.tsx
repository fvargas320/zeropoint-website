import { notFound } from "next/navigation";
import { GuidePage, guideMetadata } from "@/components/pages/guide-page";
import { guideBySlug, guides } from "@/content/guides";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const guide = guideBySlug((await params).slug);
  return guide ? guideMetadata(guide) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const guide = guideBySlug((await params).slug);
  if (!guide) notFound();
  return <GuidePage guide={guide} />;
}
