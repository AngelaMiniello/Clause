import "./Header.css";

export default function Header() {
  return (
    <div className="header-component">
      <section className="reading-header" aria-labelledby="header-title">
        <div className="header-inner">
          <img
            className="reader-illustration"
            src="/reading-header.png"
            alt="A woman reading a book in a comfortable armchair"
            width="1024"
            height="1024"
            fetchPriority="high"
          />
          <div className="header-copy">
            <h1 id="header-title">The modern app for every reader</h1>
            <p>
              Track every book, share them with the world (or don’t!)
              <br className="desktop-break" /> and find new life-changing reads.
            </p>
            <button className="app-button" type="button" aria-disabled="true">
              Get the app
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
