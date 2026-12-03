const repeats = [0, 1, 2];
const books = [
  { slug: "dungeon-crawler-carl", title: "Dungeon Crawler Carl" },
  { slug: "project-hail-mary", title: "Project Hail Mary" },
  { slug: "golden-son", title: "Golden Son" },
  { slug: "piranesi", title: "Piranesi" },
  { slug: "yesteryear", title: "Yesteryear" },
  { slug: "mistborn", title: "Mistborn: The Final Empire" },
  { slug: "animal-farm", title: "Animal Farm" },
  { slug: "the-will-of-the-many", title: "The Will of the Many" },
  { slug: "fourth-wing", title: "Fourth Wing" },
  { slug: "red-rising", title: "Red Rising" },
  { slug: "harry-potter", title: "Harry Potter and the Philosopher's Stone" },
  { slug: "the-well-of-ascension", title: "The Well of Ascension" },
  { slug: "1984", title: "1984" },
  { slug: "all-systems-red", title: "All Systems Red" },
  { slug: "carls-doomsday-scenario", title: "Carl's Doomsday Scenario" },
  { slug: "morning-star", title: "Morning Star" },
  {
    slug: "there-is-no-antimemetics-division",
    title: "There Is No Antimemetics Division",
  },
  { slug: "the-strength-of-the-few", title: "The Strength of the Few" },
];
export default function BookShowcase() {
  return (
    <div className="block bg-[#c7cd9a] [padding:clamp(48px,_8vw,_128px)_0_clamp(40px,_6vw,_96px)]">
      <section
        className="relative isolate grid content-center overflow-hidden [background-color:#ed8050] [min-height:clamp(480px,_65vw,_800px)] [padding-block:clamp(96px,_14vw,_150px)_clamp(48px,_7vw,_85px)]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #fff1d84d 0.5px, transparent 1.1px), radial-gradient(circle, #78351f38 0.45px, transparent 1px)",
          backgroundSize: "5px 5px, 7px 7px",
          backgroundPosition: "0 0, 2px 3px",
        }}
        aria-labelledby="showcase-title"
      >
        <h2
          className="absolute z-[-2] [inset-inline:0] top-[20%] m-0 [transform:translateY(-50%)] text-[#1c193b] [font:700_clamp(48px,_14vw,_280px)/1_'Satoshi',_Arial,_sans-serif] tracking-[-0.055em] text-left pointer-events-none"
          id="showcase-title"
        >
          Trending
        </h2>
        <img
          className="[--reader-padding:clamp(18px,_3vw,_46px)] absolute z-[-1] [inset:var(--reader-padding)] [width:calc(100%_-_2_*_var(--reader-padding))] [height:calc(100%_-_2_*_var(--reader-padding))] object-contain [object-position:65%_center] pointer-events-none"
          src="/showcase-reader-ink.png"
          alt=""
          loading="lazy"
        />

        <div
          className="[--cover-height:clamp(150px,_15vw,_200px)] [--cover-gap:clamp(7px,_1vw,_14px)] overflow-hidden [padding-block:12px] bg-[#244a3e] motion-reduce:overflow-x-auto"
          role="group"
          style={{ transform: "translateY(60px)" }}
          aria-label="Bookshelf"
          tabIndex={0}
        >
          <div className="flex w-[max-content] [animation:shelf-scroll_84s_linear_infinite] motion-reduce:[animation:none]">
            {repeats.map((repeat) => (
              <ul
                key={repeat}
                className="flex gap-[var(--cover-gap)] [min-width:50vw] m-0 [padding:0_var(--cover-gap)_0_0] list-none [&_li]:flex-none [&_li]:[width:calc(var(--cover-height)_*_2_/_3)] [&_li]:h-[var(--cover-height)] [&_li]:overflow-hidden [&_li]:rounded-[5px] [&_li]:bg-[#1c193b] [&_li]:[box-shadow:0_2px_6px_#101c1780] [&_img]:block [&_img]:w-full [&_img]:h-full [&_img]:object-cover motion-reduce:[&[aria-hidden='true']]:hidden"
                aria-hidden={repeat !== 0}
              >
                {books.map((book) => (
                  <li key={book.slug}>
                    <img
                      src={`/showcase-covers/${book.slug}.webp`}
                      alt={repeat === 0 ? book.title : ""}
                      decoding="async"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
