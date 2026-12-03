"use client";

import { useState } from "react";
import "./BookPreview.css";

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
    <div className="book-preview-component">
      <section className="book-section" aria-labelledby="book-preview-title">
        <svg
          className="section-wave"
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
        <div className="book-inner">
          <div
            className="demo"
            role="group"
            aria-label="Interactive reading record example. Changes are not saved."
          >
            <div className="book">
              <img
                className="cover"
                src="/the-elegance-of-the-hedgehog.jpg"
                alt="Cover of The Elegance of the Hedgehog by Muriel Barbery"
                width="148"
                height="230"
                loading="lazy"
              />
              <div className="book-heading">
                <span className="demo-label">A LITTLE PREVIEW</span>
                <h3>
                  The Elegance
                  <br />
                  of the Hedgehog
                </h3>
                <p className="author">Muriel Barbery</p>
                <span className="status-badge" aria-live="polite">
                  {status} <span aria-hidden="true">⌄</span>
                </span>
              </div>
            </div>
            <div className="reading-panel">
              <p className="panel-label">Your reading journey</p>
              <div
                className="statuses"
                role="group"
                aria-label="Example reading status"
              >
                {statuses.map((item) => (
                  <button
                    key={item.label}
                    className="status"
                    type="button"
                    aria-pressed={status === item.label}
                    onClick={() => setStatus(item.label)}
                  >
                    <span className="status-icon" aria-hidden="true">
                      {item.icon}
                    </span>
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="row rating">
                <span>Your rating</span>
                <div
                  className="stars"
                  role="group"
                  aria-label="Example book rating"
                >
                  {stars.map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={star <= rating ? "active" : undefined}
                      aria-label={`Rate ${star} out of 5 stars`}
                      aria-pressed={rating === star}
                      onClick={() => setRating(star)}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <div className="row">
                <span>✎ &nbsp; Your review & notes</span>
                <span className="tag">Your words</span>
              </div>
              <div className="row">
                <span>◷ &nbsp; Dates & rereads</span>
                <span className="tag">Your pace</span>
              </div>
              <div className="row">
                <span>☷ &nbsp; Add to lists</span>
                <span className="tag">Favorites</span>
              </div>
              <div className="privacy">
                <span>Privacy</span>
                <span>Everyone</span>
                <span>Friends</span>
                <span className="privacy-choice">Only you</span>
              </div>
            </div>
            <p className="demo-caption">
              Your books, your way. Try the stars and reading status.
              <br />
              Demo only · changes aren’t saved.
            </p>
          </div>
          <div className="copy">
            <span className="kicker">EVERY BOOK HAS A PLACE</span>
            <h2 id="book-preview-title">
              Keep track of your books.
              <br />
              Make room for your thoughts.
            </h2>
            <p className="intro">
              From your next read to your all-time favorite, keep your reading
              life together in one place.
            </p>
            <ul>
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <span className="check" aria-hidden="true">
                    ✓
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
            <p className="closing">
              Share what you want. Keep the rest just for you.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
