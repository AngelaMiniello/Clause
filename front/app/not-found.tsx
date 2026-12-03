import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-[30px] py-[112px] text-center max-[701px]:pt-[80px]">
      <span className="text-[#718591] text-[11px] tracking-[3px] font-semibold">
        YOUR READING SPACE
      </span>
      <h1
        className="my-[25px] text-[clamp(40px,5vw,66px)] font-normal leading-[1.12] tracking-[-2px]"
        style={{ fontFamily: "Georgia, serif" }}
      >
        Page not found
      </h1>
      <p className="text-[#71818a] text-[16px] leading-[1.8]">
        Let’s get you back to your reading space.
      </p>
      <Link className="inline-block mt-[24px] underline" href="/">
        Back to home
      </Link>
    </section>
  );
}
