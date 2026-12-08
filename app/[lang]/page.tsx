import { notFound } from "next/navigation";
import { FindYourTeam, HomeHero, HowItWorks, PromiseSection } from "@/components/sections/home";
import { hasLocale } from "./dictionaries";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <>
      <HomeHero lang={lang} />
      <PromiseSection lang={lang} />
      <HowItWorks lang={lang} />
      <FindYourTeam lang={lang} />
    </>
  );
}
