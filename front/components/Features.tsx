import "./Features.css";

const features = [
  {
    title: "Discover",
    description: "Books and authors based on your reading preferences.",
    icon: "M12 3 14.5 9.5 21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z",
  },
  {
    title: "Explore",
    description: "Search books or find inspiration in other readers’ lists.",
    icon: "M21 21l-5-5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z",
  },
  {
    title: "Connect",
    description:
      "Follow other readers and find your next favorite on their bookshelf.",
    icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M16 3a4 4 0 0 1 0 8 M22 21v-2a4 4 0 0 0-3-3.87 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  },
  {
    title: "Rate",
    detail: "Half-star ratings",
    description:
      "Express how you really feel, with ratings and your own reviews.",
    icon: "m12 3 2.78 5.63L21 9.54l-4.5 4.39 1.06 6.2L12 17.2l-5.56 2.93 1.06-6.2L3 9.54l6.22-.91L12 3Z",
  },
  {
    title: "Track",
    description:
      "Want to read? Currently reading? Read or didn’t finish. Keep a record of your reading life.",
    icon: "M12 5v16 M3 3h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v16h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3V3Z",
  },
  {
    title: "Challenges",
    description:
      "Set personal reading goals and celebrate your progress, at your own pace.",
    icon: "M21 12a9 9 0 1 1-9-9 M17 12a5 5 0 1 1-5-5 M12 12l9-9 M16 3h5v5",
  },
  {
    title: "Lists",
    description:
      "Organize your books and share your curated lists with friends.",
    icon: "M9 6h12 M9 12h12 M9 18h12 M3 6h1 M3 12h1 M3 18h1",
  },
];

export default function Features() {
  return (
    <div className="features-component">
      <section className="features" aria-labelledby="features-title">
        <svg
          className="section-wave"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            fill="#a4d3f1"
            d="M0 0H1440V49C1380 110 1300 42 1240 66C1160 103 1090 86 1040 41C950 105 835 47 780 65C685 97 565 87 480 27C405 100 300 82 250 65C160 38 130 103 0 57Z"
          />
        </svg>
        <div className="features-inner">
          <h2 id="features-title">What can you find in Clause?</h2>
          <div className="feature-board">
            {features.map((feature) => (
              <article key={feature.title} className="feature-card">
                <div className="card-heading">
                  <svg
                    className="icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d={feature.icon} />
                  </svg>
                  <h3>{feature.title}</h3>
                </div>
                {"detail" in feature && (
                  <span className="detail">{feature.detail}</span>
                )}
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
