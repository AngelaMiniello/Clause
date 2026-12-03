import "./BookShowcase.css";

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
    <div className="book-showcase-component">
      <section className="showcase-panel" aria-labelledby="showcase-title">
        <h2 className="showcase-title" id="showcase-title">
          Trending
        </h2>
        <img
          className="reader"
          src="/showcase-reader-ink.png"
          alt=""
          loading="lazy"
        />

        <div
          className="shelves"
          role="group"
          aria-label="Bookshelf"
          tabIndex={0}
        >
          <div className="track">
            {repeats.map((repeat) => (
              <ul key={repeat} className="cover-set" aria-hidden={repeat !== 0}>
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
