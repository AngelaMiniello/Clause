import Link from "next/link";

export default function NotFound() {
  return (
    <section className="home-intro">
      <span className="eyebrow">YOUR READING SPACE</span>
      <h1>Page not found</h1>
      <p>Let’s get you back to your reading space.</p>
      <Link className="back-link" href="/">
        Back to home
      </Link>
    </section>
  );
}
