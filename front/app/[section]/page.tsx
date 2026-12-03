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
    <section className="home-intro">
      <span className="eyebrow">YOUR READING SPACE</span>
      <h1>{sections[section]}</h1>
      <p>This section is coming soon.</p>
      <Link className="back-link" href="/">
        Back to home
      </Link>
    </section>
  );
}
