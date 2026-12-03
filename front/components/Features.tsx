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
    <div className="block">
      <section
        className="bg-[#c7cd9a] [padding:0_36px_120px] relative max-[701px]:[padding:0_20px_72px]"
        aria-labelledby="features-title"
      >
        <svg
          className="block [width:calc(100%_+_72px)] [height:clamp(40px,_6vw,_90px)] ml-[-36px] mt-[-1px] max-[701px]:[width:calc(100%_+_40px)] max-[701px]:ml-[-20px]"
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
        <div className="max-w-[1120px] [margin:0_auto]">
          <h2
            className="[margin:50px_0_70px] text-center text-[#151b16] [font:700_clamp(26px,_3vw,_36px)/1.25_'Satoshi',_Arial,_sans-serif] tracking-[-1px] max-[701px]:[margin:30px_0_36px] max-[701px]:text-[28px]"
            id="features-title"
          >
            What can you find in Clause?
          </h2>
          <div className="grid [grid-template-columns:repeat(8,_minmax(0,_1fr))] [gap:38px_22px] [padding:32px] rounded-[38px] bg-[#d9dad7] max-[1051px]:[gap:24px_16px] max-[1051px]:[padding:26px] max-[701px]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] max-[701px]:[padding:20px] max-[701px]:gap-[16px] max-[701px]:rounded-[28px] max-[391px]:[grid-template-columns:minmax(0,_1fr)] max-[391px]:[padding:16px]">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="[grid-column:span_2] [padding:22px_20px_26px] rounded-[38px] bg-[#ed8050] text-[#fff] [&:nth-child(1)]:[grid-column:2_/_span_2] [&:nth-child(2)]:[grid-column:4_/_span_2] [&:nth-child(3)]:[grid-column:6_/_span_2] max-[1051px]:[padding:20px_16px] max-[1051px]:rounded-[28px] max-[701px]:[&:nth-child(n)]:[grid-column:auto] max-[701px]:[&:last-child]:[grid-column:1_/_-1]"
              >
                <div className="flex items-center gap-[10px] mb-[15px] max-[1051px]:flex-col max-[1051px]:items-start max-[391px]:flex-row max-[391px]:items-center">
                  <svg
                    className="[flex:0_0_36px] w-[36px] h-[36px] [padding:7px] bg-[#ffffff22] rounded-[10px]"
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
                  <h3 className="m-0 text-[21px] font-semibold leading-[1.2] max-[701px]:text-[19px]">
                    {feature.title}
                  </h3>
                </div>
                {"detail" in feature && (
                  <span className="block mb-[8px] text-[14px] font-semibold">
                    {feature.detail}
                  </span>
                )}
                <p className="m-0 text-[15px] leading-[1.45] max-[701px]:text-[14px]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
