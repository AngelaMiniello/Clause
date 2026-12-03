"use client";

import { useState } from "react";

const statuses = [
  { label: "Want to Read", icon: "⌑" },
  { label: "Currently Reading", icon: "◷" },
  { label: "Read", icon: "✓" },
  { label: "Did Not Finish", icon: "–" },
];

const stars = [1, 2, 3, 4, 5];

const benefits = [
  "Keep track of every book’s reading status",
  "Update your progress as you read",
  "Save your ratings and write your own reviews",
  "Keep private notes, thoughts and favorite moments",
  "Organize your books into personal lists",
  "Look back on your dates, editions and rereads",
];

export default function BookPreview() {
  const [status, setStatus] = useState("Want to Read");
  const [rating, setRating] = useState(4);

  return (
    <div className="block">
      <section
        className="relative bg-[#1c193b] text-[#f5f1df] [padding:calc(90px_+_clamp(40px,_6vw,_90px))_36px_90px] max-[701px]:[padding:calc(60px_+_clamp(40px,_6vw,_90px))_24px_60px] max-[371px]:[padding-inline:18px]"
        aria-labelledby="book-preview-title"
      >
        <svg
          className="absolute top-[-1px] left-[0] block w-full [height:clamp(40px,_6vw,_90px)] pointer-events-none"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            fill="#c7cd9a"
            d="M0 0H1440V49C1380 110 1300 42 1240 66C1160 103 1090 86 1040 41C950 105 835 47 780 65C685 97 565 87 480 27C405 100 300 82 250 65C160 38 130 103 0 57Z"
          />
        </svg>
        <div className="max-w-[1120px] m-auto grid [grid-template-columns:1fr_1fr] gap-[80px] items-center max-[951px]:gap-[36px] max-[701px]:[grid-template-columns:minmax(0,_1fr)] max-[701px]:gap-[36px] max-[701px]:max-w-[480px]">
          <div
            className="relative [padding:0_24px_38px_0] max-[951px]:pr-[0] max-[701px]:pb-[0]"
            role="group"
            aria-label="Interactive reading record example. Changes are not saved."
          >
            <div className="flex items-start gap-[22px] max-[371px]:gap-[16px]">
              <img
                className="w-[148px] h-auto rounded-[4px] [box-shadow:8px_12px_26px_#08051a60] max-[951px]:w-[120px] max-[701px]:w-[135px] max-[371px]:w-[110px]"
                src="/the-elegance-of-the-hedgehog.jpg"
                alt="Cover of The Elegance of the Hedgehog by Muriel Barbery"
                width="148"
                height="230"
                loading="lazy"
              />
              <div className="pt-[9px] [&_h3]:[margin:0_0_7px] [&_h3]:[font-family:'Satoshi',_Arial,_sans-serif] [&_h3]:text-[20px] [&_h3]:leading-[1.25] max-[951px]:[&_h3]:text-[17px] max-[701px]:[&_h3]:text-[20px] max-[371px]:[&_h3]:text-[17px]">
                <span className="block text-[#a4d3f1] text-[10px] font-bold tracking-[2px] mb-[12px]">
                  A LITTLE PREVIEW
                </span>
                <h3>
                  The Elegance
                  <br />
                  of the Hedgehog
                </h3>
                <p className="text-[#c7cd9a] text-[13px] m-0">Muriel Barbery</p>
                <span
                  className="mt-[20px] inline-block [padding:9px_13px] rounded-[7px] bg-[#ed8050] text-[#1c193b] text-[12px] font-bold"
                  aria-live="polite"
                >
                  {status} <span aria-hidden="true">⌄</span>
                </span>
              </div>
            </div>
            <div className="relative [width:calc(100%_-_95px)] [margin:-65px_0_0_95px] [padding:17px] [border:1px_solid_#f5f1df20] rounded-[14px] bg-[#282346] [box-shadow:0_16px_40px_#0b082c50] max-[951px]:ml-[50px] max-[951px]:[width:calc(100%_-_50px)] max-[951px]:mt-[-25px] max-[701px]:mt-[-40px] max-[701px]:ml-[70px] max-[701px]:[width:calc(100%_-_70px)] max-[371px]:[margin:16px_0_0] max-[371px]:w-full">
              <p className="text-[#c5bfd6] text-[10px] tracking-[1.5px] uppercase [margin:0_0_10px]">
                Your reading journey
              </p>
              <div
                className="grid gap-[3px]"
                role="group"
                aria-label="Example reading status"
              >
                {statuses.map((item) => (
                  <button
                    key={item.label}
                    className="flex items-center gap-[9px] border-0 bg-transparent text-[#f5f1df] [padding:9px] rounded-[6px] text-left text-[12px] [&[aria-pressed='true']]:bg-[#ed805024] [&[aria-pressed='true']]:text-[#ffad7d] [&:hover]:bg-[#ffffff10]"
                    type="button"
                    aria-pressed={status === item.label}
                    onClick={() => setStatus(item.label)}
                  >
                    <span className="w-[16px] text-center" aria-hidden="true">
                      {item.icon}
                    </span>
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between gap-[10px] [padding:12px_4px] [border-top:1px_solid_#f5f1df14] text-[12px] mt-[12px]">
                <span>Your rating</span>
                <div
                  className="flex gap-[2px]"
                  role="group"
                  aria-label="Example book rating"
                >
                  {stars.map((star) => (
                    <button
                      key={star}
                      type="button"
                      className="border-0 [padding:0_1px] bg-transparent text-[22px] leading-[1]"
                      style={{ color: star <= rating ? "#ed8050" : "#827895" }}
                      aria-label={`Rate ${star} out of 5 stars`}
                      aria-pressed={rating === star}
                      onClick={() => setRating(star)}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between gap-[10px] [padding:12px_4px] [border-top:1px_solid_#f5f1df14] text-[12px]">
                <span>✎ &nbsp; Your review & notes</span>
                <span className="rounded-[20px] [padding:4px_8px] bg-[#e873ac22] text-[#f2a8cc] text-[10px] whitespace-nowrap">
                  Your words
                </span>
              </div>
              <div className="flex items-center justify-between gap-[10px] [padding:12px_4px] [border-top:1px_solid_#f5f1df14] text-[12px]">
                <span>◷ &nbsp; Dates & rereads</span>
                <span className="rounded-[20px] [padding:4px_8px] bg-[#e873ac22] text-[#f2a8cc] text-[10px] whitespace-nowrap">
                  Your pace
                </span>
              </div>
              <div className="flex items-center justify-between gap-[10px] [padding:12px_4px] [border-top:1px_solid_#f5f1df14] text-[12px]">
                <span>☷ &nbsp; Add to lists</span>
                <span className="rounded-[20px] [padding:4px_8px] bg-[#e873ac22] text-[#f2a8cc] text-[10px] whitespace-nowrap">
                  Favorites
                </span>
              </div>
              <div className="flex items-center gap-[7px] pt-[9px] text-[10px] text-[#c5bfd6] flex-wrap">
                <span>Privacy</span>
                <span>Everyone</span>
                <span>Friends</span>
                <span className="text-[#c7cd9a] bg-[#c7cd9a15] rounded-[4px] [padding:5px_8px]">
                  Only you
                </span>
              </div>
            </div>
            <p className="text-[#c7cd9a] text-center text-[11px] [margin:18px_0_0_95px] max-[951px]:ml-[50px] max-[701px]:ml-[70px] max-[371px]:ml-[0]">
              Your books, your way. Try the stars and reading status.
              <br />
              Demo only · changes aren’t saved.
            </p>
          </div>
          <div className="">
            <span className="text-[#ed8050] text-[11px] tracking-[2px] font-bold">
              EVERY BOOK HAS A PLACE
            </span>
            <h2
              className="[font:700_clamp(28px,_3vw,_40px)/1.15_'Satoshi',_Arial,_sans-serif] [margin:16px_0_22px] tracking-[-1px]"
              id="book-preview-title"
            >
              Keep track of your books.
              <br />
              Make room for your thoughts.
            </h2>
            <p className="text-[#c5bfd6] text-[15px] leading-[1.7] [margin:0_0_22px]">
              From your next read to your all-time favorite, keep your reading
              life together in one place.
            </p>
            <ul className="list-none p-0 m-0 grid gap-[14px]">
              {benefits.map((benefit) => (
                <li
                  className="flex items-start gap-[12px] text-[14px] leading-[1.5]"
                  key={benefit}
                >
                  <span
                    className="grid place-items-center [flex:0_0_20px] h-[20px] rounded-[50%] bg-[#c7cd9a22] text-[#c7cd9a] text-[12px]"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
            <p className="text-[#a4d3f1] [border-top:1px_solid_#f5f1df20] [margin:28px_0_0] pt-[20px] text-[14px] leading-[1.6]">
              Share what you want. Keep the rest just for you.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
