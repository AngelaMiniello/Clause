"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";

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
      className=""
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null);
      }}
    >
      <a
        className="fixed -top-17.5 left-4 p-3 [background:white] z-100 focus:top-3"
        href="#main-content"
      >
        Skip to content
      </a>
      <header className="bg-[#EE7E49] [border-bottom:1px_solid_#91c1df] relative z-10">
        <nav
          className="max-w-375 m-auto min-h-29 p-[24px_44px] flex items-center gap-11 max-[1001px]:gap-6 max-[1001px]:p-[22px_26px] max-[701px]:flex-wrap max-[701px]:min-h-auto max-[701px]:gap-4.5 max-[701px]:p-5 max-[371px]:p-[16px_12px] max-[371px]:gap-3 text-white"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="shrink-0 flex items-center [&_img]:w-[172px] [&_img]:h-auto max-[1001px]:[&_img]:w-[142px] max-[701px]:[&_img]:w-[116px] max-[371px]:[&_img]:w-[94px]"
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
            className="text-white flex items-center gap-[12px] [width:min(390px,_100%)] mx-auto [padding:0_15px] h-[46px] bg-[#ffffff70] [border:1px_solid_#ffffffc4] rounded-[8px] [&:focus-within]:bg-[#ffffffb8] [&:focus-within]:[box-shadow:0_0_0_2px_#477c9b] [&_button]:border-0 [&_button]:bg-transparent [&_button]:text-[#476579] [&_button]:[padding:5px] max-[701px]:[order:3] max-[701px]:w-full max-[701px]:max-w-none max-[701px]:h-[44px]"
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
            <label className="sr-only " htmlFor="book-search">
              Search books, authors or ISBN
            </label>
            <input
              id="book-search"
              name="q"
              type="search"
              placeholder="Search books, authors…"
              className="w-full min-w-0 border-0 bg-transparent outline-none text-[14px] text-white placeholder:text-white placeholder:opacity-100"
              required
            />
            <button type="submit" aria-label="Search">
              <Search size={20} strokeWidth={1.5} className="text-white"/>
            </button>
          </form>
          <div className="flex items-center gap-[30px] max-[1001px]:gap-[20px] max-[701px]:ml-auto max-[701px]:gap-[16px] max-[371px]:gap-[10px]">
            <Link
              className="text-[15px] font-semibold whitespace-nowrap [&:hover]:text-[#075680] max-[701px]:text-[13px]"
              href="/library"
              onClick={() => setOpen(null)}
            >
              My Library
            </Link>
            <div className="relative">
              <button
                ref={exploreButton}
                className="text-[15px] font-semibold whitespace-nowrap flex items-center gap-[10px] [padding:12px_0] text-[inherit] [background:none] border-0 [&_svg]:[transition:transform_0.18s] [&[aria-expanded='true']_svg]:[transform:rotate(180deg)] [&:hover]:text-[#075680] max-[701px]:text-[13px]"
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
                  className="absolute [top:calc(100%_+_17px)] right-[0] w-[290px] [padding:13px] bg-[#fffefa] [border:1px_solid_#e5e7e3] rounded-[12px] [box-shadow:0_16px_45px_#24405120] [&_a]:block [&_a]:[padding:12px] [&_a]:rounded-[6px] [&_a]:text-[14px] [&_a]:font-semibold [&_a:hover]:bg-[#edf5fa] [&_small]:block [&_small]:mt-[5px] [&_small]:text-[#6a7d87] [&_small]:text-[12px] [&_small]:font-normal max-[701px]:[top:calc(100%_+_12px)] max-[701px]:right-[-54px] max-[701px]:[width:min(290px,_calc(100vw_-_40px))]"
                >
                  <span className="block text-[#72828a] text-[10px] font-bold tracking-[1.5px] [padding:12px_12px_10px]">
                    A WORLD OF BOOKS
                  </span>
                  {explore.map(([title, description, href]) => (
                    <Link key={href} href={href} onClick={() => setOpen(null)}>
                      {title}
                      <small>{description}</small>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <span
              className="h-[25px] w-[1px] bg-[#5a8da638] max-[701px]:hidden"
              aria-hidden="true"
            />
            <div className="relative">
              <button
                ref={userButton}
                className="w-[46px] h-[46px] rounded-[50%] [border:1px_solid_#ffffffa6] bg-[#ffffff35] grid place-items-center text-[#243d4b] overflow-hidden [&:hover]:bg-[#ffffff8a] [&[aria-expanded='true']]:bg-[#ffffff8a] [&_img]:w-full [&_img]:h-full [&_img]:object-cover max-[701px]:w-[38px] max-[701px]:h-[38px]"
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
                    stroke="white"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="7" r="3.5" />
                    <path d="M4.5 21v-3a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v3" />
                  </svg>
                )}
              </button>
              {open === "user" && (
                <div
                  id="user-panel"
                  className="absolute [top:calc(100%_+_17px)] right-[0]  [padding:13px] bg-[#fffefa] [border:1px_solid_#e5e7e3] rounded-[12px] [box-shadow:0_16px_45px_#24405120] [&_a]:block [&_a]:[padding:12px] [&_a]:rounded-[6px] [&_a]:text-[14px] [&_a]:font-semibold [&_a:hover]:bg-[#edf5fa] [&_small]:block [&_small]:mt-[5px] [&_small]:text-[#6a7d87] [&_small]:text-[12px] [&_small]:font-normal max-[701px]:[top:calc(100%_+_12px)] w-[245px]"
                >
                  <span className="block text-[#72828a] text-[10px] font-bold tracking-[1.5px] [padding:12px_12px_10px]">
                    YOUR READING SPACE
                  </span>
                  {personal.map(([title, href]) => (
                    <Link key={href} href={href} onClick={() => setOpen(null)}>
                      {title}
                    </Link>
                  ))}
                  <div className="[border-top:1px_solid_#e7ecee] mt-[8px] pt-[8px] [&_a]:flex [&_a]:justify-between">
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
