import { useState } from "react";

const girlfriendName = "My Monu";
const yourName = "Pavi";

const timelineMoments = [
  {
    title: "First Hello",
    story:
      "The day we first talked, everything felt unexpectedly easy and warm.",
    image: "https://placehold.co/900x620/E9DDFF/3D2A5B?text=Moment+1",
  },
  {
    title: "First Long Chat",
    story:
      "Hours passed like minutes, and I knew I never wanted that conversation to end.",
    image: "https://placehold.co/900x620/E3D2FF/3D2A5B?text=Moment+2",
  },
  {
    title: "First Date",
    story:
      "I was nervous, you were glowing, and the whole world felt softer around us.",
    image: "https://placehold.co/900x620/DCC6FF/3D2A5B?text=Moment+3",
  },
  {
    title: "First Laugh Attack",
    story: "We laughed so much that I forgot every worry I carried that day.",
    image: "https://placehold.co/900x620/D5BBFF/3D2A5B?text=Moment+4",
  },
  {
    title: "Our Favorite Place",
    story:
      "Wherever we are together somehow became my favorite place in the world.",
    image: "https://placehold.co/900x620/CFB0FF/3D2A5B?text=Moment+5",
  },
  {
    title: "The Hard Day Hug",
    story:
      "You held me close and reminded me that love makes us stronger than fear.",
    image: "https://placehold.co/900x620/C8A5FF/3D2A5B?text=Moment+6",
  },
  {
    title: "Dreaming Ahead",
    story:
      "We started planning tiny details of a big future, and it felt exactly right.",
    image: "https://placehold.co/900x620/C19AFF/3D2A5B?text=Moment+7",
  },
  {
    title: "This Moment",
    story:
      "Every step brought me here, to ask you the most important question of my life.",
    image: "https://placehold.co/900x620/BA90FF/3D2A5B?text=Moment+8",
  },
];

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
          className="timeline reveal"
          style={{ "--delay": "0.35s" } as React.CSSProperties}
        >
          <div className="timeline-header">
            <p>Chapter by chapter</p>
            <h2>Love Story Timeline</h2>
          </div>
          <div className="timeline-grid">
            {timelineMoments.map((moment, index) => (
              <article key={moment.title} className="timeline-card">
                <img src={moment.image} alt={moment.title} loading="lazy" />
                <div className="timeline-copy">
                  <p className="timeline-step">Moment {index + 1}</p>
                  <h3>{moment.title}</h3>
                  <p>{moment.story}</p>
                </div>
              </article>
            ))}
          </div>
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
