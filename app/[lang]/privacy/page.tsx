import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { legalContent } from "@/components/legal-content";
import { hasLocale } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: `${legalContent[lang].privacy.title} | WeGrow`, robots: { index: false } };
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { title, sections } = legalContent[lang].privacy;
  return (
    <article className="mx-auto w-full max-w-3xl px-6 pb-20 pt-12">
      <h1 className="m-0 mb-10 hyphens-auto [overflow-wrap:anywhere] text-[clamp(28px,4vw,48px)] font-extrabold leading-[1.08]">{title}</h1>
      <div className="space-y-10">
        {sections.map((section) => (
          <section key={section.title} className="space-y-4">
            <h2 className="m-0 text-xl font-bold">{section.title}</h2>
            <div className="space-y-6">
              {section.items.map((item, i) => (
                <div key={i} className="space-y-1.5">
                  <h3 className="m-0 text-base font-semibold [overflow-wrap:anywhere]">{item.subtitle}</h3>
                  <p className="m-0 whitespace-pre-line text-[15px] [overflow-wrap:anywhere] leading-relaxed text-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
