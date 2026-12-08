import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { content } from "@/components/content";
import { DoingCta, DreamingHero, EpisodesSection } from "@/components/sections/dreaming";
import { hasLocale } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/dreaming">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = content[lang].dreaming;
  return { title: `${t.title} | WeGrow`, description: t.sub };
}

export default async function DreamingPage({ params }: PageProps<"/[lang]/dreaming">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <>
      <DreamingHero lang={lang} />
      <EpisodesSection lang={lang} />
      <DoingCta lang={lang} />
    </>
  );
}
