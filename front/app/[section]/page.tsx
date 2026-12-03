import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const sections: Record<string, string> = {
  discover: "Discover",
  "top-rated": "Top Rated",
  lists: "Lists",
  genres: "Genres",
  library: "My Library",
  profile: "My Profile",
  journal: "Reading Journal",
  goals: "Goals & Stats",
  settings: "Settings",
  login: "Log in / Sign up",
  search: "Search",
};

type Props = { params: Promise<{ section: string }> };

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  return { title: `${sections[section] ?? "Page not found"} — Clause` };
}

export default async function SectionPage({ params }: Props) {
  const { section } = await params;
  if (!Object.hasOwn(sections, section)) notFound();
  return (
    <section className="px-[30px] py-[112px] text-center max-[701px]:pt-[80px]">
      <span className="text-[#718591] text-[11px] tracking-[3px] font-semibold">
        YOUR READING SPACE
      </span>
      <h1
        className="my-[25px] text-[clamp(40px,5vw,66px)] font-normal leading-[1.12] tracking-[-2px]"
        style={{ fontFamily: "Georgia, serif" }}
      >
        {sections[section]}
      </h1>
      <p className="text-[#71818a] text-[16px] leading-[1.8]">
        This section is coming soon.
      </p>
      <Link className="inline-block mt-[24px] underline" href="/">
        Back to home
      </Link>
    </section>
  );
}
