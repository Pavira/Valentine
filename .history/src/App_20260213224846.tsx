import { useState } from "react";

const girlfriendName = "My Monu";
const yourName = "Forever yours";

export default function App() {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="page">
      <div className="bg-orb orb-one" />
      <div className="bg-orb orb-two" />
      <div className="bg-grid" />

      <main className="container">
        <section
          className="hero reveal"
          style={{ "--delay": "0.1s" } as React.CSSProperties}
        >
          <p className="eyebrow">For {girlfriendName}</p>
          <h1>The Best Part of My Life Is You</h1>
          <p className="lead">
            Every day with you feels like home, adventure, and peace all at
            once. You are my favorite person, my safest place, and my brightest
            future.
          </p>
        </section>

        <section
          className="moments reveal"
          style={{ "--delay": "0.35s" } as React.CSSProperties}
        >
          <article>
            <h2>The Smile</h2>
            <p>The one that makes every difficult day disappear in seconds.</p>
          </article>
          <article>
            <h2>The Laugh</h2>
            <p>
              The sound that I want to keep hearing for the rest of my life.
            </p>
          </article>
          <article>
            <h2>The Future</h2>
            <p>A thousand ordinary days with you is everything I want.</p>
          </article>
        </section>

        <section
          className="proposal reveal"
          style={{ "--delay": "0.6s" } as React.CSSProperties}
        >
          <p className="question">
            Will you make me the luckiest person alive?
          </p>
          <h2>Will you marry me?</h2>
          {!accepted ? (
            <button type="button" onClick={() => setAccepted(true)}>
              Yes, forever
            </button>
          ) : (
            <p className="accepted">
              She said yes.
              <br />
              This is the start of our forever.
            </p>
          )}
          <p className="signature">{yourName}</p>
        </section>
      </main>
    </div>
  );
}
