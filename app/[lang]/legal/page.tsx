import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { legalContent } from "@/components/legal-content";
import { hasLocale } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/legal">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: `${legalContent[lang].impressum.title} | WeGrow`, robots: { index: false } };
}

export default async function LegalPage({ params }: PageProps<"/[lang]/legal">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { title, sections } = legalContent[lang].impressum;
  return (
    <article className="mx-auto w-full max-w-3xl px-6 pb-20 pt-12">
      <h1 className="m-0 mb-10 hyphens-auto [overflow-wrap:anywhere] text-[clamp(28px,4vw,48px)] font-extrabold leading-[1.08]">{title}</h1>
      <div className="space-y-8">
        {sections.map((section) => (
          <section key={section.title} className="space-y-2">
            <h2 className="m-0 text-lg font-bold">{section.title}</h2>
            {section.paragraphs.map((p, i) => (
              <p key={i} className="m-0 whitespace-pre-line text-[15px] [overflow-wrap:anywhere] leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
