import { useEffect, useMemo, useState } from "react";
import moment1 from "../assets/moment1.jpeg";
import moment2 from "../assets/moment2.jpeg";
import moment3 from "../assets/moment3.jpeg";
import moment4 from "../assets/moment4.jpeg";
import moment5 from "../assets/moment5.jpeg";
import moment6 from "../assets/moment6.jpeg";
import moment7 from "../assets/moment7.jpeg";
import moment8 from "../assets/moment8.jpeg";
import moment9 from "../assets/moment9.jpeg";

const girlfriendName = "My Monu";
const yourName = "Pavi";

const timelineMoments = [
  {
    title: "Our First Hello 💫",
    story:
      "The day we talked all night… we watched the same sunrise, at the same time, just in different places.✨That whole night felt like a second ⏳💞 — filled with endless flirting 😉, shy smiles 😊, secret confessions 🤫💕… and in the end, only one feeling remained — “Moni Mogam.” ❤️🌸",
    image: moment1,
    ratio: "16 / 20",
    focusY: 50,
    zoom: 1.0,
  },
  {
    title: "Our First Meeting 💖✨",
    story: `You traveled so far just to see me 🚗💫
    And when we finally met… we just stood there with shy smiles 😊👉👈

    A little scared, a little nervous 😳
    Couldn’t even hold eye contact for more than a second 👀💞

    We exchanged our tiny first gifts 🎁❤️
    Like two kids who didn’t know what to say next…

    Not knowing whether to talk, laugh, or just keep smiling 🥹💕
    But in that awkward silence, our hearts were already speaking. 💓✨`,
    image: moment2,
    ratio: "16 / 20",
    focusY: 42,
    zoom: 1,
  },
  {
    title: "Best Moment 💛✨",
    story: `We went together in that auto 🛺💫
    Talking about everything and nothing at the same time 🥰

    Holding hands softly 🤝❤️
    And just smiling… smiling… and smiling again 😊💞

    The world kept moving around us,
    But in that little ride, it felt like time stopped just for us. ⏳💕`,
    image: moment3,
    ratio: "16 / 20",
    focusY: 32,
    zoom: 1,
  },
  {
    title: "Our First Friends Trip 🌸✨",
    story: `We went together with all our friends around us 🎉👫
    Laughter everywhere… noise everywhere… but my eyes searched only for you. 👀💞

    Even in that crowd, I felt like it was just us. 🤍
    That was the day I silently took responsibility for you…

    With shy smiles 😊, hidden love 💓,
    Acting normal outside but protecting you in my heart. 🫶✨

    Hiding my feelings… but feeling everything deeply.
    One of the best, best feelings ever. 🌸❤️`,
    image: moment4,
    ratio: "16 / 20",
    focusY: 40,
    zoom: 1,
  },
  {
    title: "Our Favorite Place 🏔️💙",
    story: `It’s our favorite… our most peaceful place. 🤍✨
And it hasn’t even been two days apart, but we already started missing us. 🥹💞

Our first bike trip together 🏍️💨
Riding all the way to Ooty 🌄 into the calm, cold mountains ❄️🌿

Just you, me, and that beautiful scenery 🌫️🌲
The chill air, the silent roads, and our loud hearts. 💓

In that peaceful place, we didn’t just lose ourselves…
We found each other even deeper. 🤝❤️

Now I’m already waiting for our next ride…
To feel that same magic again. 🏍️✨💙`,
    image: moment5,
    ratio: "16 / 20",
    focusY: 50,
    zoom: 1,
  },
  {
    title: "First Flight & North Wedding ✈️❄️💍",
    story: `Our first flight together ✈️ —
    Not just a journey, but a dream we fulfilled with our own savings. 💸❤️
    It felt like healing my childhood wish, finally coming true. 🥹✨

    A beautiful trip to the North ❄️🏔️
    Cold weather, new people, new places, new culture… everything felt magical and different. 🌍💙

    From attending the wedding celebrations 💍🎉
    To riding bikes far, far, far away from home 🏍️💨

    We weren’t just traveling…
    We were exploring the world in our own way — together. 🤝🌎✨

    And that made it even more wonderful. 💕`,
    image: moment6,
    ratio: "16 / 20",
    focusY: 35,
    zoom: 1,
  },
  {
    title: "Adventure Ride 🌧️🌿🏍️",
    story: `Traveling with our friends through the forest roads 🌲💚
Rain falling softly… everything wet, fresh, and alive. 🌧️✨

Mangrove boating 🛶🌿
Surrounded by lush greenery and peaceful waters… it felt like a dream.

Exploring our dream place — Kerala 🌴💞
Every turn felt magical, every moment unforgettable.

And the most special part…
Your first post to the world 📸🌎
You accepted us boldly and shared it without fear ❤️✨

That courage, that confidence…
Made the adventure even more beautiful. 💚`,
    image: moment7,
    ratio: "16 / 20",
    focusY: 60,
    zoom: 1,
  },
  {
    title: "The Luxury Moment ✨🍷🌙",
    story: `We walked into that luxury brewery 🍻✨
Such a wonderful and majestic place… it truly felt like stepping into another world. 🌌💫

The ambience, the lights, the vibe — everything was magical 🕯️🎶
But what made it special was celebrating it with you. 🤍

Thank you for celebrating my birthday 🎂💖
For making my day so beautiful and full of love.

And a special thanks for the wonderful surprise gifts 🎁🥹✨
You didn’t just surprise me… you touched my heart in the sweetest way. ❤️💫`,
    image: moment8,
    ratio: "16 / 20",
    focusY: 45,
    zoom: 1,
  },
  {
    title: "Always Us 💞✨",
    story: `It’s not a dream… it’s been 2 beautiful years of us. 🥹❤️
    The fastest, most magical time I’ve ever lived. ⏳💫

    We tried so many dishes together 🍜🍕
    We traveled to so many places together 🏔️🏍️🌊

    We fought… we understood…
    And no matter what, we always stood for each other. 🤝💖
    A never-give-up kind of bonding.

    I’m very, very happy and so lucky that I met you. 🍀💕
    And it makes my heart even happier knowing we’re going to live this life together. 🏡✨

    I love you so much, Monu. ❤️
    And our life will continue forever with just one feeling —
    “Moni Mogam.” 💓🌸`,
    image: moment9,
    ratio: "16 / 20",
    focusY: 50,
    zoom: 1,
  },
];

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const flowerBlast = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        angle: `${(360 / 28) * i}deg`,
        distance: `${110 + (i % 6) * 14}px`,
        delay: `${(i % 7) * 0.02}s`,
      })),
    [],
  );

  const flowerRain = useMemo(
    () =>
      Array.from({ length: 72 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 1.2}s`,
        duration: `${4 + Math.random() * 2.5}s`,
        size: `${14 + Math.random() * 14}px`,
        drift: `${-28 + Math.random() * 56}px`,
      })),
    [],
  );

  useEffect(() => {
    if (!showCelebration) return;
    const timer = window.setTimeout(() => setShowCelebration(false), 7000);
    return () => window.clearTimeout(timer);
  }, [showCelebration]);

  const handleAccept = () => {
    setAccepted(true);
    setShowCelebration(true);
  };

  return (
    <div className="page">
      <div className="bg-orb orb-one" />
      <div className="bg-orb orb-two" />
      <div className="bg-grid" />
      {showCelebration && (
        <div className="celebration-layer" aria-hidden="true">
          <div className="flower-blast">
            {flowerBlast.map((flower) => (
              <span
                key={`blast-${flower.id}`}
                className="blast-flower"
                style={
                  {
                    "--angle": flower.angle,
                    "--distance": flower.distance,
                    "--delay": flower.delay,
                  } as React.CSSProperties
                }
              >
                ✿
              </span>
            ))}
          </div>
          <div className="flower-rain">
            {flowerRain.map((flower) => (
              <span
                key={`rain-${flower.id}`}
                className="rain-flower"
                style={
                  {
                    left: flower.left,
                    "--delay": flower.delay,
                    "--duration": flower.duration,
                    "--size": flower.size,
                    "--drift": flower.drift,
                  } as React.CSSProperties
                }
              >
                ✿
              </span>
            ))}
          </div>
        </div>
      )}
      <main className="container">
        <section
          className="hero reveal"
          style={{ "--delay": "0.1s" } as React.CSSProperties}
        >
          <p className="eyebrow">For {girlfriendName}</p>
          <h1>The Best Chapter of My Life Is You Monu</h1>
          <p className="lead">
            Every chapter of my life became meaningful the day you walked in.
            You are not just part of my story — you are the reason it’s
            beautiful.
          </p>
        </section>
        <p className="scroll-hint">❤️</p>
        <p className="scroll-down">Scroll Down</p>

        <section
          className="timeline reveal"
          style={{ "--delay": "0.35s" } as React.CSSProperties}
        >
          <div className="timeline-header">
            <h2>Our Story</h2>
            <p>Every moment written with love</p>
          </div>
          <div className="timeline-grid">
            {timelineMoments.map((moment, index) => (
              <div
                key={moment.title}
                className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
              >
                <figure
                  className="timeline-media"
                  style={
                    { "--media-ratio": moment.ratio } as React.CSSProperties
                  }
                >
                  <img
                    src={moment.image}
                    alt={moment.title}
                    loading="lazy"
                    style={{
                      objectPosition: `50% ${moment.focusY}%`,
                      transform: `scale(${moment.zoom})`,
                    }}
                  />
                </figure>
                <article className="timeline-copy">
                  <div className="timeline-moment">
                    {/* <p className="timeline-step">Moment {index + 1}</p> */}
                    <h3>{moment.title}</h3>
                  </div>
                  <p>{moment.story}</p>
                </article>
              </div>
            ))}
          </div>
        </section>

        <p className="bottom-scroll">❤️</p>

        <section
          className="proposal reveal"
          style={{ "--delay": "0.6s" } as React.CSSProperties}
        >
          <p className="question">
            I don’t believe in magic… until I saw you. ✨❤️
          </p>
          <h2>“En kooda indha ulagam sutha ready ah?” 🤍</h2>
          {!accepted ? (
            <button type="button" onClick={handleAccept}>
              Yes, forever
            </button>
          ) : (
            <>
              <p className="accepted"></p>
              <p className="love-message">I Love U Monu</p>
            </>
          )}
          <p className="signature">Monu's {yourName}</p>
        </section>
      </main>
    </div>
  );
}
