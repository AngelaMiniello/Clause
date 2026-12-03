"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import "./Navbar.css";

const explore = [
  ["Discover", "Find your next favorite book", "/discover"],
  ["Top Rated", "The community’s best-loved books", "/top-rated"],
  ["Lists", "Collections made by readers", "/lists"],
  ["Genres", "Explore by genre and theme", "/genres"],
];
const personal = [
  ["My Profile", "/profile"],
  ["My Library", "/library"],
  ["Reading Journal", "/journal"],
  ["Goals & Stats", "/goals"],
  ["Settings", "/settings"],
];

export default function Navbar({ avatarUrl }: { avatarUrl?: string }) {
  const [open, setOpen] = useState<"explore" | "user" | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const exploreButton = useRef<HTMLButtonElement>(null);
  const userButton = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setOpen(null);
  }, [pathname]);

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        (open === "explore" ? exploreButton : userButton).current?.focus();
        setOpen(null);
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  function toggle(menu: "explore" | "user") {
    setOpen((current) => (current === menu ? null : menu));
  }

  return (
    <div
      ref={root}
      className="navbar-component"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null);
      }}
    >
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <nav className="navbar" aria-label="Main navigation">
          <Link
            href="/"
            className="brand"
            aria-label="Clause home"
            onClick={() => setOpen(null)}
          >
            <img
              src="/clause-logo.png"
              alt="Clause"
              width="294"
              height="98"
              fetchPriority="high"
            />
          </Link>
          <form
            role="search"
            className="search"
            onSubmit={(event) => {
              event.preventDefault();
              const q = String(
                new FormData(event.currentTarget).get("q") ?? "",
              ).trim();
              if (q) {
                setOpen(null);
                router.push(`/search?${new URLSearchParams({ q })}`);
              }
            }}
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 4 4" />
            </svg>
            <label className="sr-only" htmlFor="book-search">
              Search books, authors or ISBN
            </label>
            <input
              id="book-search"
              name="q"
              type="search"
              placeholder="Search books, authors…"
              required
            />
            <button type="submit" aria-label="Search">
              ↵
            </button>
          </form>
          <div className="nav-actions">
            <Link
              className="library-link"
              href="/library"
              onClick={() => setOpen(null)}
            >
              My Library
            </Link>
            <div className="dropdown">
              <button
                ref={exploreButton}
                className="nav-trigger"
                aria-expanded={open === "explore"}
                aria-controls="explore-panel"
                onClick={() => toggle("explore")}
              >
                Explore
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {open === "explore" && (
                <div
                  id="explore-panel"
                  className="dropdown-panel explore-panel"
                >
                  <span className="menu-label">A WORLD OF BOOKS</span>
                  {explore.map(([title, description, href]) => (
                    <Link key={href} href={href} onClick={() => setOpen(null)}>
                      {title}
                      <small>{description}</small>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <span className="nav-divider" aria-hidden="true" />
            <div className="dropdown">
              <button
                ref={userButton}
                className="avatar-trigger"
                aria-label="Open account menu"
                aria-expanded={open === "user"}
                aria-controls="user-panel"
                onClick={() => toggle("user")}
              >
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt="Your profile"
                    width="40"
                    height="40"
                  />
                ) : (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="7" r="3.5" />
                    <path d="M4.5 21v-3a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v3" />
                  </svg>
                )}
              </button>
              {open === "user" && (
                <div id="user-panel" className="dropdown-panel user-panel">
                  <span className="menu-label">YOUR READING SPACE</span>
                  {personal.map(([title, href]) => (
                    <Link key={href} href={href} onClick={() => setOpen(null)}>
                      {title}
                    </Link>
                  ))}
                  <div className="menu-footer">
                    <Link href="/login" onClick={() => setOpen(null)}>
                      Log in / Sign up <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </nav>
      </header>
    </div>
  );
}
