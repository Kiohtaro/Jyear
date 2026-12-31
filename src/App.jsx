import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  Heart,
  Lock,
  Music,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useAudioSystem } from "./hooks/useAudioSystem";
import { SVGFilters } from "./SVGFilters";
import "./App.css";

const cx = (...classes) => classes.filter(Boolean).join(" ");
const publicAsset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const MAX_LEAVES = 5;
const FLIP_LOCK_MS = 800;

const COVER_DATA = {
  title: "2026 Memories",
  hint: "Tap to open",
};

const OPENING_NOTE = {
  title: "Mga Memories Natin This 2026 (Na Nahanap Ko)",
  note: "naghalungkat ako ng mga memories natin HAHHAHAHAHAH, So nag ka idea ems na gawin itong book website type shi :P",
};

const GAMING_PAGES = {
  page2: [
    {
      id: "g1-1",
      src: publicAsset("/photos/Screenshot%202026-04-28%20005632.png"),
      placeholder: false,
      caption: "First hike together",
      label: "Photo 1",
    },
    {
      id: "g1-2",
      src: publicAsset("/photos/Screenshot%202026-12-02%20012159.png"),
      placeholder: false,
      caption: "Midnight mini games",
      label: "Photo 2",
    },
    {
      id: "g1-3",
      src: publicAsset("/photos/Screenshot%202026-08-10%20232851.png"),
      placeholder: false,
      caption: "AHHAHAHAHA",
      label: "Photo 3",
    },
    {
      id: "g1-4",
      src: publicAsset("/photos/Screenshot%202026-12-02%20004747.png "),
      placeholder: false,
      caption: "Monopoly",
      label: "Photo 4",
    },
  ],
  page3: [
    {
      id: "g2-1",
      src: publicAsset("/photos/Screenshot%202026-08-16%20220759.png"),
      placeholder: false,
      caption: "Squid games",
      label: "Photo 5",
    },
    {
      id: "g2-2",
      src: publicAsset("/photos/Screenshot%202026-09-26%20000106.png"),
      placeholder: false,
      caption: "Blackjack",
      label: "Photo 6",
    },
    {
      id: "g2-3",
      src: publicAsset("/photos/Screenshot%202026-08-21%20195251.png"),
      placeholder: false,
      caption: "Hikeee",
      label: "Photo 7",
    },
    {
      id: "g2-4",
      src: publicAsset("/photos/Screenshot%202026-09-11%20230148.png"),
      placeholder: false,
      caption: "Machine Party",
      label: "Photo 8",
    },
  ],
  page4: [
    {
      id: "g3-1",
      src: publicAsset("/photos/Screenshot%202026-09-12%20220620.png"),
      placeholder: false,
      caption: "Random SS",
      label: "Photo 9",
    },
    {
      id: "g3-2",
      src: publicAsset("/photos/Screenshot%202026-09-27%20220339.png "),
      placeholder: false,
      caption: "Slaaayyy",
      label: "Photo 10",
    },
    {
      id: "g3-3",
      src: publicAsset("/photos/Screenshot%202026-09-24%20171936.png"),
      placeholder: false,
      caption: "Speed draw",
      label: "Photo 11",
    },
    {
      id: "g3-4",
      src: publicAsset("/photos/Screenshot%202026-09-27%20230414.png "),
      placeholder: false,
      caption: "Baker yarn",
      label: "Photo 12",
    },
  ],
  page5: [
    {
      id: "g4-1",
      src: publicAsset("/photos/Screenshot%202026-09-24%20175241.png"),
      placeholder: false,
      caption: "Speed draw shenanigans",
      label: "Photo 13",
      tag: "FAV",
    },
    {
      id: "g4-2",
      src: publicAsset("/photos/Screenshot%202026-09-24%20173601.png"),
      placeholder: false,
      caption: "Speed draw shenanigans 2",
      label: "Photo 14",
      tag: "2AM",
    },
    {
      id: "g4-3",
      src: publicAsset("/photos/Screenshot%202026-08-17%20171557.png"),
      placeholder: false,
      caption: "Gakuran art",
      label: "Photo 15",
      tag: "WIN",
    },
    {
      id: "g4-4",
      src: publicAsset("/photos/Screenshot%202026-09-24%20171116.png"),
      placeholder: false,
      caption: "Speed draw shenanigans 3",
      label: "Photo 16",
      tag: "DUO",
    },
  ],
  page6: [
    {
      id: "g5-1",
      src: publicAsset("/photos/Screenshot%202026-09-25%20234100.png"),
      placeholder: false,
      caption: "AHSHASHSAHSAHASHAHAHHAH",
      label: "Photo 17",
    },
    {
      id: "g5-2",
      src: publicAsset("/photos/Screenshot%202026-08-16%20190726.png"),
      placeholder: false,
      caption: "Peak",
      label: "Photo 18",
    },
    {
      id: "g5-3",

      src: publicAsset("/photos/Screenshot%202026-05-28%20020825.png"),
      placeholder: false,
      caption: "♥",
      label: "Photo 19 — Featured",
      featured: true,
    },
  ],
};

const FIVE_LETTERS = [
  {
    id: "letter-1",
    number: "01",
    label: "Letter 1",
    title: "Locked",
    locked: true,
    seal: "1",
    body: "",
    signature: "",
  },
  {
    id: "letter-2",
    number: "02",
    label: "Letter 2",
    title: "Locked",
    locked: true,
    seal: "2",
    body: "",
    signature: "",
  },
  {
    id: "letter-3",
    number: "03",
    label: "Letter 3",
    title: "Locked",
    locked: true,
    seal: "3",
    body: "",
    signature: "",
  },
  {
    id: "letter-4",
    number: "04",
    label: "Letter 4",
    title: "For the days we laughed the loudest",
    locked: false,
    seal: "IV",
    accent: "pastel",
    url: "https://kiohtaro.github.io/Jday/",
    body: "",
    signature: "",
  },
  {
    id: "letter-5",
    number: "05",
    label: "",
    title: "Fifth",
    locked: false,
    seal: "V",
    accent: "gold",
    confetti: true,
    body: `2026 has honestly been such a rollercoaster looking back at it now I can honestly say that you were one of the most beautiful parts of it.

Sometimes I find myself pondering on how blessed I am that our paths crossed.Of all the people I could have met somehow God allowed me to meet you, im glad that I was given the opportunity to know you, share moments with you and create memories that I'll always hold close to my heart.

I also want you to know that I see your efforts even the little ones.I notice how you would send me random jokes just to start a conversation, how you would share the most random things throughout your day just to keep me updated, and how you would find little ways to make sure we always had something to talk about.You might think these are just simple things but to me, they meant so much.I hope you never think that those efforts go unnoticed, because I appreciate every single one of them.

You made ordinary days feel a little less ordinary, and there were times when a simple message from you was enough to make me smile and make my day better.I hope you know how much happiness youve brought into my life without even realizing it.

I want you to know that your presence made this year a lot more meaningful.I dont think words will ever fully express how much I appreciate you.

Thank you for being you.Thank you for making an effort, for letting me be part of your little world, and for allowing me to be part of mine with you.`,
    signature: "Always, with love, Ian",
  },
];

const FINAL_NOTE = {
  title: "",
  highlight: "Di ka mahirap mahalin.",
  body: `Before you close this little collection of memories theres one last thing I want you to know.

I know things might never go back to how they used to be. I understand that things have changed and maybe you have become tired of everything and the endless cycle. I will not pretend that I fully understand everything youre going through but I hope you know that you dont always have to be okay. You don't have to pretend that nothing bothers you or even feel like you have to carry everything on your own.

I want you to understand that none of the things I have ever done, none of the letters I have written for you and none of the efforts I have put into making these memories were ever meant to make you love me or fall for me in return. I never wanted you to feel like you owed me something because of how much I care. All I wanted was for you to know that you are loved. That someone genuinely cares about you, appreciates you and sees so much more in you than you might sometimes see in yourself.

I especially hope that somehow when you are down, all of this reminds you that you arent too much. Youre not difficult to care about, youre not a burden for having bad days, and youre not any less deserving of love just because there are times when things get overwhelming. You don't have to tone yourself down, hide your feelings or apologize for being yourself just to make yourself easier to love.

Insert line from the song Dito Ka Sa'kin sabi dun "Di ka mahirap mahalin." HSAHSHAAHAH ang corny pero diba nga “embrace the corniness”. I really do mean all of it. I hope you eventually learn to see yourself the way the people who genuinely care about you see you. Because theres so much about you worth appreciating even on the days when you cant seem to find those things yourself.

You are never too much, you are never a burden and you never had to do anything to deserve being cared for.

Thank you for letting me know you, even if it was only for a few months. I'll always be grateful that I got the chance.

You deserve all the good things this world has to offer.`,
  signature: "Always, with love, Ian ♥",
};

function Tape({ className = "" }) {
  return <span className={cx("tape", className)} aria-hidden="true" />;
}

function PhotoCard({ photo, className = "", onSelect }) {
  return (
    <button
      type="button"
      className={cx("photo-card", photo.featured && "photo-card-featured", className)}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(photo);
      }}
      aria-label={`View ${photo.caption}`}
    >
      <div className="photo-frame">
        {photo.placeholder ? (
          <div className="photo-placeholder" role="img" aria-label={photo.caption}>
            <Sparkles className="placeholder-icon" aria-hidden="true" />
            <span>{photo.label}</span>
            <small>{photo.src}</small>
          </div>
        ) : (
          <img src={photo.src} alt={photo.caption} />
        )}
        {photo.tag && <b className="photo-tag">{photo.tag}</b>}
      </div>
      <span className="photo-caption">{photo.caption}</span>
    </button>
  );
}

function CoverFront({ onOpenCover, onCoverPointerDown, onCoverPointerUp, onCoverPointerCancel }) {
  return (
    <div className="cover-front">
      <button
        type="button"
        className="cover-front-button"
        onClick={(event) => {
          event.stopPropagation();
          onOpenCover();
        }}
        onPointerDown={onCoverPointerDown}
        onPointerUp={onCoverPointerUp}
        onPointerCancel={onCoverPointerCancel}
        aria-label="Open the scrapbook"
      >
        <div className="cover-glow" aria-hidden="true" />
        <div className="cover-border" aria-hidden="true" />
        <div className="cover-ribbon" aria-hidden="true" />
        <span className="cover-kicker">Jai Year</span>
        <h1>{COVER_DATA.title}</h1>
        <div className="cover-heart" aria-hidden="true">♥</div>
        <p>{COVER_DATA.hint}</p>
      </button>
    </div>
  );
}

function Page1OpeningNote() {
  return (
    <div className="journal-page page-opening">
      <div className="paper-lines" aria-hidden="true" />
      <Tape className="tape-top-left" />
      <Tape className="tape-bottom-right" />
      <div className="page-kicker"></div>
      <h2 className="opening-title wiggly-text">{OPENING_NOTE.title}</h2>
      <div className="opening-note-card">
        <p>{OPENING_NOTE.note}</p>
      </div>
      <div className="opening-doodles" aria-hidden="true">
        <span>✦</span>
        <span className="doodle-heart-mark">♥</span>
        <span>✧</span>
      </div>
      <img
        className="gif-sticker gif-opening"
        src={publicAsset("/gif/Snoopy/coucou-mon-c%C5%93ur.gif")}
        alt=""
        aria-hidden="true"
      />
      <div className="page-number">01</div>
    </div>
  );
}

function Page2GamingI({ onSelectPhoto }) {
  return (
    <div className="journal-page page-gaming-1">
      <div className="grid-paper" aria-hidden="true" />
      <Tape className="tape-top-right" />
      <div className="page-header-row">
        <span className="page-kicker">PAGE 2</span>
        <h2 className="gaming-title wiggly-text">GAMING MEMORIES I</h2>
      </div>
      <div className="collage-grid-2x2">
        {GAMING_PAGES.page2.map((photo, index) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            className={`tilt-a-${index}`}
            onSelect={onSelectPhoto}
          />
        ))}
      </div>
      <div className="page-number">02</div>
    </div>
  );
}

function Page3GamingII({ onSelectPhoto }) {
  return (
    <div className="journal-page page-gaming-2">
      <div className="dot-paper" aria-hidden="true" />
      <Tape className="tape-top-left" />
      <div className="page-header-row">
        <span className="page-kicker">PAGE 3</span>
        <h2 className="gaming-title wiggly-text">GAMING MEMORIES II</h2>
      </div>
      <div className="collage-staggered">
        {GAMING_PAGES.page3.map((photo, index) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            className={`stagger-${index}`}
            onSelect={onSelectPhoto}
          />
        ))}
      </div>
      <div className="page-number">03</div>
    </div>
  );
}

function Page4GamingIII({ onSelectPhoto }) {
  return (
    <div className="journal-page page-gaming-3">
      <div className="grid-paper soft" aria-hidden="true" />
      <Tape className="tape-center-top" />
      <div className="page-header-row">
        <span className="page-kicker">PAGE 4</span>
        <h2 className="gaming-title wiggly-text">GAMING MEMORIES III</h2>
      </div>
      <div className="collage-filmstrip">
        {GAMING_PAGES.page4.map((photo, index) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            className={`strip-${index}`}
            onSelect={onSelectPhoto}
          />
        ))}
      </div>
      <div className="page-number">04</div>
    </div>
  );
}

function Page5GamingIV({ onSelectPhoto }) {
  return (
    <div className="journal-page page-gaming-4">
      <div className="dot-paper warm" aria-hidden="true" />
      <Tape className="tape-top-right" />
      <span className="corner-sparkle s-one" aria-hidden="true">✦</span>
      <span className="corner-sparkle s-two" aria-hidden="true">♥</span>
      <div className="page-header-row">
        <span className="page-kicker">PAGE 5</span>
        <h2 className="gaming-title wiggly-text">GAMING MEMORIES IV</h2>
      </div>
      <div className="collage-highlights">
        {GAMING_PAGES.page5.map((photo, index) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            className={`highlight-${index}`}
            onSelect={onSelectPhoto}
          />
        ))}
      </div>
      <div className="mini-caption-pill">Cute & funny arts</div>
      <div className="page-number">05</div>
    </div>
  );
}

function Page6GamingV({ onSelectPhoto }) {
  const [first, second, featured] = GAMING_PAGES.page6;
  return (
    <div className="journal-page page-gaming-5">
      <div className="paper-lines subtle" aria-hidden="true" />
      <Tape className="tape-top-left" />
      <Tape className="tape-bottom-right" />
      <div className="page-header-row">
        <span className="page-kicker">PAGE 6</span>
        <h2 className="gaming-title wiggly-text">GAMING MEMORIES V</h2>
      </div>
      <img
        className="gif-sticker gif-page6"
        src={publicAsset("/gif/stitch/lilo-and-stitch-animation.gif")}
        alt=""
        aria-hidden="true"
      />
      <div className="collage-finale">
        <div className="finale-top-row">
          <PhotoCard photo={first} className="finale-small-left" onSelect={onSelectPhoto} />
          <PhotoCard photo={second} className="finale-small-right" onSelect={onSelectPhoto} />
        </div>
        <PhotoCard photo={featured} className="finale-hero" onSelect={onSelectPhoto} />
      </div>
      <div className="finale-signoff">The first game we ever played ✦</div>
      <div className="page-number">06</div>
    </div>
  );
}

function EnvelopeCard({ letter, onOpenLetter }) {
  if (letter.locked) {
    return (
      <button
        type="button"
        className="letter-card letter-locked"
        disabled
        aria-disabled="true"
        tabIndex={-1}
      >
        <span className="env-flap" aria-hidden="true" />
        <span className="env-seal locked-seal" aria-hidden="true">
          <Lock size={11} />
        </span>
        <strong className="env-label">{letter.label}</strong>
        <small className="env-status">sealed</small>
      </button>
    );
  }

  return (
    <button
      type="button"
      className={cx("letter-card letter-unlocked", letter.accent === "gold" ? "accent-gold" : "accent-pastel")}
      onClick={(event) => {
        event.stopPropagation();
        onOpenLetter(letter);
      }}
      aria-label={`Open ${letter.label}`}
    >
      <span className="env-flap" aria-hidden="true" />
      <span className="env-seal open-seal" aria-hidden="true">{letter.seal}</span>
      <strong className="env-label">{letter.label}</strong>
      <small className="env-status">tap to open</small>
    </button>
  );
}

function Page7FiveLetters({ onOpenLetter }) {
  const lockedLetters = FIVE_LETTERS.slice(0, 3);
  const openLetters = FIVE_LETTERS.slice(3, 5);

  return (
    <div className="journal-page page-letters">
      <div className="dot-paper warm" aria-hidden="true" />
      <Tape className="tape-center-top" />
      <div className="page-header-row">
        <span className="page-kicker">PAGE 7</span>
        <h2 className="letters-title wiggly-text">FIVE LETTERS</h2>
      </div>
      <p className="letters-subtitle">Letters I have written for you</p>
      <div className="letters-3-over-2">
        <div className="letters-row row-three">
          {lockedLetters.map((letter) => (
            <EnvelopeCard key={letter.id} letter={letter} onOpenLetter={onOpenLetter} />
          ))}
        </div>
        <div className="letters-row row-two">
          {openLetters.map((letter) => (
            <EnvelopeCard key={letter.id} letter={letter} onOpenLetter={onOpenLetter} />
          ))}
        </div>
      </div>
      <img
        className="gif-sticker gif-letters"
        src={publicAsset("/gif/stitch/stitch.gif")}
        alt=""
        aria-hidden="true"
      />
      <div className="page-number">07</div>
    </div>
  );
}

function Page8FinalNote({ onOpenFinalNote }) {
  return (
    <div className="journal-page page-final-note">
      <div className="final-stars" aria-hidden="true">✦ · ✧ · ✦</div>
      <div className="page-kicker light">Letter</div>
      <h2 className="final-heading wiggly-text">Last Page</h2>
      <button
        type="button"
        className="final-note-trigger"
        onClick={(event) => {
          event.stopPropagation();
          onOpenFinalNote();
        }}
        aria-label="Open full Final Note"
      >
        <Heart className="final-trigger-heart" aria-hidden="true" />
        <p className="final-preview-line">“{FINAL_NOTE.highlight}”</p>
        <span className="final-cta">tap to open</span>
      </button>
      <div className="final-footer-note">A reminder</div>
      <img
        className="gif-sticker gif-final-page"
        src={publicAsset("/gif/Snoopy/snoopy.gif")}
        alt=""
        aria-hidden="true"
      />
      <div className="page-number light">08</div>
    </div>
  );
}

function BackInsideCover() {
  return (
    <div className="journal-page page-back-cover">
      <div className="back-cover-border" aria-hidden="true" />
      <span className="back-cover-stars" aria-hidden="true">✦ ✧ ✦</span>
      <h2>Thank you for reading</h2>
      <div className="back-cover-heart" aria-hidden="true">♥</div>
      <p>2026 Memories</p>
    </div>
  );
}

function LetterModal({ letter, onClose, playOpen }) {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!letter) return;
    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setTyped(letter.body.slice(0, index));
      if (index >= letter.body.length) window.clearInterval(interval);
    }, 10);
    return () => window.clearInterval(interval);
  }, [letter]);

  useEffect(() => {
    if (letter) playOpen();
  }, [letter, playOpen]);

  if (!letter) return null;

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.article
        className={cx("letter-paper", letter.isFinal && "letter-paper-final")}
        initial={{ opacity: 0, y: 64, rotate: -3, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, rotate: 0.5, scale: 1 }}
        exit={{ opacity: 0, y: 36, rotate: 2, scale: 0.92 }}
        transition={{ type: "spring", damping: 18, stiffness: 150 }}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>
        <div className="letter-fold" aria-hidden="true" />
        <div className="letter-kicker">{letter.isFinal ? "<3" : `${letter.label} • FOR YOU`}</div>
        <h2>{letter.title}</h2>
        <p>
          {typed}
          <span className="typing-caret" />
        </p>
        <strong>{letter.signature}</strong>
        <div className="letter-pressed-heart" aria-hidden="true">♥</div>
      </motion.article>
    </motion.div>
  );
}

function PhotoModal({ photo, onClose }) {
  if (!photo) return null;

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="photo-modal-card"
        initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        exit={{ opacity: 0, scale: 0.92, rotate: 2 }}
        transition={{ type: "spring", damping: 20, stiffness: 180 }}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close photo">
          <X size={20} />
        </button>
        <div className="photo-modal-frame">
          {photo.placeholder ? (
            <div className="photo-placeholder large">
              <Sparkles className="placeholder-icon" aria-hidden="true" />
              <span>{photo.label}</span>
              <small>Place image at {photo.src}</small>
            </div>
          ) : (
            <img src={photo.src} alt={photo.caption} />
          )}
        </div>
        <p className="photo-modal-caption">{photo.caption}</p>
      </motion.div>
    </motion.div>
  );
}

function ConfettiBurst({ active }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 24 }, (_, index) => ({
        id: index,
        left: `${(index * 37) % 100}%`,
        delay: `${(index % 8) * 0.06}s`,
        color: ["#e66f79", "#f5c6a5", "#fff0d6", "#d9b974"][index % 4],
      })),
    [],
  );

  if (!active) return null;

  return (
    <div className="confetti-burst" aria-hidden="true">
      {pieces.map((piece) => (
        <i key={piece.id} style={{ left: piece.left, animationDelay: piece.delay, background: piece.color }} />
      ))}
      <span>♥</span>
      <span>♥</span>
      <span>♥</span>
    </div>
  );
}

function Book({
  flippedCount,
  turningIndex,
  onLeft,
  onRight,
  onSelectPhoto,
  onOpenLetter,
  onOpenFinalNote,
  onCoverPointerDown,
  onCoverPointerUp,
  onCoverPointerCancel,
}) {
  const leaves = useMemo(
    () => [
      {
        id: "leaf-0-cover",
        isCover: true,
        front: (
          <CoverFront
            onOpenCover={onRight}
            onCoverPointerDown={onCoverPointerDown}
            onCoverPointerUp={onCoverPointerUp}
            onCoverPointerCancel={onCoverPointerCancel}
          />
        ),
        back: <Page1OpeningNote />,
      },
      {
        id: "leaf-1-gaming-1-2",
        front: <Page2GamingI onSelectPhoto={onSelectPhoto} />,
        back: <Page3GamingII onSelectPhoto={onSelectPhoto} />,
      },
      {
        id: "leaf-2-gaming-3-4",
        front: <Page4GamingIII onSelectPhoto={onSelectPhoto} />,
        back: <Page5GamingIV onSelectPhoto={onSelectPhoto} />,
      },
      {
        id: "leaf-3-gaming-5-letters",
        front: <Page6GamingV onSelectPhoto={onSelectPhoto} />,
        back: <Page7FiveLetters onOpenLetter={onOpenLetter} />,
      },
      {
        id: "leaf-4-final-end",
        front: <Page8FinalNote onOpenFinalNote={onOpenFinalNote} />,
        back: <BackInsideCover />,
      },
    ],
    [onRight, onCoverPointerDown, onCoverPointerUp, onCoverPointerCancel, onSelectPhoto, onOpenLetter, onOpenFinalNote],
  );

  const handleStageClick = (event) => {
    if (flippedCount === 0) return;
    if (event.target.closest("button,a,input,[role='button'],.photo-card,.letter-card,.final-note-trigger")) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX < rect.left + rect.width / 2) onLeft();
    else onRight();
  };

  return (
    <div className={cx("book", flippedCount === 0 ? "closed" : "open")} onClick={handleStageClick}>
      <div className="book-shadow" aria-hidden="true" />
      {leaves.map((leaf, i) => {
        const isFlipped = i < flippedCount;
        const isTurning = i === turningIndex;
        const isTopLeft = i === flippedCount - 1;
        const isTopRight = i === flippedCount;
        const zIndex = isTurning ? 60 : isFlipped ? 10 + i : 50 - i;

        return (
          <div
            key={leaf.id}
            className={cx(
              "book-leaf",
              leaf.isCover && "cover-leaf",
              isFlipped && "is-flipped",
              isTopLeft && "is-top-left",
              isTopRight && "is-top-right",
            )}
            style={{
              zIndex,
              transform: isFlipped ? "rotateY(-180deg)" : "rotateY(0deg)",
            }}
          >
            <div className="leaf-face leaf-front">{leaf.front}</div>
            <div className="leaf-face leaf-back">{leaf.back}</div>
          </div>
        );
      })}
      <div className="book-spine" aria-hidden="true" />
    </div>
  );
}

function RevealDock({ audio }) {
  const [open, setOpen] = useState(false);
  const dragStartRef = useRef(null);
  const revealY = useMotionValue(92);
  const springY = useSpring(revealY, { stiffness: 190, damping: 22 });

  const setRevealed = (value) => {
    setOpen(value);
    revealY.set(value ? 0 : 92);
  };

  const onPointerDown = (event) => {
    dragStartRef.current = event.clientY;
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event) => {
    if (dragStartRef.current === null) return;
    const delta = dragStartRef.current - event.clientY;
    if (open) {
      revealY.set(Math.max(0, Math.min(92, (-delta / 120) * 92)));
    } else {
      revealY.set(92 - Math.max(0, Math.min(1, delta / 120)) * 92);
    }
  };

  const onPointerUp = (event) => {
    if (dragStartRef.current === null) return;
    const delta = dragStartRef.current - event.clientY;
    dragStartRef.current = null;
    if (open && delta < -50) setRevealed(false);
    else if (!open && delta > 50) setRevealed(true);
    else setRevealed(open);
  };

  const onPointerCancel = () => {
    dragStartRef.current = null;
    setRevealed(open);
  };

  useEffect(() => {
    const outside = (event) => {
      if (!open) return;
      if (!event.target.closest(".reveal-dock,.reveal-hotspot")) {
        setOpen(false);
        revealY.set(92);
      }
    };
    window.addEventListener("pointerdown", outside);
    return () => window.removeEventListener("pointerdown", outside);
  }, [open, revealY]);

  const volumePercent = Math.round(audio.volume * 100);

  return (
    <>
      <div
        className="reveal-hotspot"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        aria-label="Drag up to reveal audio controls"
      >
        <span className="grip-line" />
      </div>
      <motion.div className={cx("reveal-dock", open ? "open" : "closed")} style={{ y: springY }}>
        <div className="music-btn-wrap">
          <img
            className={cx("dock-snoopy-gif", !audio.musicOn && "is-paused")}
            src={publicAsset("/gif/Snoopy/snoopy-music.gif")}
            alt=""
            aria-hidden="true"
          />
          <button type="button" onClick={audio.toggleMusic} aria-label={audio.musicOn ? "Pause music" : "Play music"}>
            {audio.musicOn ? <Music /> : <VolumeX />}
          </button>
        </div>
        <button type="button" onClick={audio.toggleSound} aria-label={audio.soundOn ? "Mute audio" : "Unmute audio"}>
          {audio.soundOn && audio.volume > 0 ? <Volume2 /> : <VolumeX />}
        </button>
        <label className="volume-control" aria-label="Adjust volume">
          <input
            type="range"
            className="volume-slider"
            min="0"
            max="1"
            step="0.01"
            value={audio.volume}
            onChange={(event) => audio.setVolume(event.target.value)}
            aria-label="Volume"
          />
          <span className="volume-value">{volumePercent}%</span>
        </label>
      </motion.div>
    </>
  );
}

function App() {
  const [flippedCount, setFlippedCount] = useState(0);
  const [turningIndex, setTurningIndex] = useState(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [activeLetter, setActiveLetter] = useState(null);
  const [activePhoto, setActivePhoto] = useState(null);
  const [burst, setBurst] = useState(false);
  const coverTimerRef = useRef(null);
  const flipTimerRef = useRef(null);
  const suppressCoverClickRef = useRef(false);
  const audio = useAudioSystem();
  const startMusic = audio.startMusic;

  useEffect(() => {
    startMusic();

    const unlockMusic = () => {
      startMusic();
      window.removeEventListener("pointerdown", unlockMusic);
      window.removeEventListener("keydown", unlockMusic);
    };

    window.addEventListener("pointerdown", unlockMusic, { once: true });
    window.addEventListener("keydown", unlockMusic, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlockMusic);
      window.removeEventListener("keydown", unlockMusic);
    };
  }, [startMusic]);

  useEffect(
    () => () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
      if (coverTimerRef.current) window.clearTimeout(coverTimerRef.current);
    },
    [],
  );

  const scheduleUnlock = () => {
    if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    flipTimerRef.current = window.setTimeout(() => {
      setIsFlipping(false);
      setTurningIndex(null);
      flipTimerRef.current = null;
    }, FLIP_LOCK_MS);
  };

  const flipRight = () => {
    if (isFlipping || flippedCount >= MAX_LEAVES) return;
    if (suppressCoverClickRef.current) {
      suppressCoverClickRef.current = false;
      return;
    }
    setIsFlipping(true);
    setTurningIndex(flippedCount);
    if (flippedCount === 0) {
      audio.startMusic();
      audio.playOpen();
    } else {
      audio.playPage();
    }
    setFlippedCount((c) => Math.min(MAX_LEAVES, c + 1));
    scheduleUnlock();
  };

  const flipLeft = () => {
    if (isFlipping || flippedCount <= 0) return;
    setIsFlipping(true);
    setTurningIndex(flippedCount - 1);
    audio.playPage();
    setFlippedCount((c) => Math.max(0, c - 1));
    scheduleUnlock();
  };

  const navigate = (step) => (step > 0 ? flipRight() : flipLeft());

  const reset = () => {
    if (isFlipping || flippedCount === 0) return;
    setIsFlipping(true);
    setTurningIndex(null);
    setFlippedCount(0);
    audio.playSticker();
    scheduleUnlock();
  };

  const openLetter = (letter) => {
    if (!letter || letter.locked) return;
    if (letter.url) {
      audio.playOpen();
      window.open(letter.url, "_blank", "noopener,noreferrer");
      return;
    }
    setActiveLetter(letter);
    if (letter.confetti) {
      setBurst(true);
      window.setTimeout(() => setBurst(false), 2200);
    }
  };

  const openFinalNote = () => {
    setActiveLetter({
      id: "final-note",
      label: "Final Note",
      title: FINAL_NOTE.title,
      body: FINAL_NOTE.body,
      signature: FINAL_NOTE.signature,
      isFinal: true,
    });
    setBurst(true);
    window.setTimeout(() => setBurst(false), 2200);
  };

  const selectPhoto = (photo) => {
    audio.playSticker();
    setActivePhoto(photo);
  };

  useEffect(() => {
    const handleKey = (event) => {
      if (event.target.closest("input,textarea,[contenteditable='true']")) return;
      if (event.key === "ArrowLeft") navigate(-1);
      if (event.key === "ArrowRight") navigate(1);
      if (event.key.toLowerCase() === "m") audio.toggleSound();
      if (event.key.toLowerCase() === "r") reset();
      if (event.key === "Escape") {
        setActiveLetter(null);
        setActivePhoto(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  const onCoverPointerDown = () => {
    suppressCoverClickRef.current = false;
    coverTimerRef.current = window.setTimeout(() => {
      suppressCoverClickRef.current = true;
      audio.toggleSound();
    }, 650);
  };

  const clearCoverTimer = () => {
    if (coverTimerRef.current) {
      window.clearTimeout(coverTimerRef.current);
      coverTimerRef.current = null;
    }
  };

  return (
    <main className="journal-shell">
      <SVGFilters />
      <audio
        ref={audio.audioRef}
        loop
        preload="auto"
        src={publicAsset("/music/Harry%20Styles%20-%20Coming%20Up%20Roses%20.mp3")}
      />
      <section className="stage">
        <Book
          flippedCount={flippedCount}
          turningIndex={turningIndex}
          onLeft={flipLeft}
          onRight={flipRight}
          onSelectPhoto={selectPhoto}
          onOpenLetter={openLetter}
          onOpenFinalNote={openFinalNote}
          onCoverPointerDown={onCoverPointerDown}
          onCoverPointerUp={clearCoverTimer}
          onCoverPointerCancel={clearCoverTimer}
        />
      </section>

      <AnimatePresence>
        {activeLetter && (
          <LetterModal
            key={activeLetter.id}
            letter={activeLetter}
            onClose={() => setActiveLetter(null)}
            playOpen={audio.playOpen}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activePhoto && (
          <PhotoModal key={activePhoto.id} photo={activePhoto} onClose={() => setActivePhoto(null)} />
        )}
      </AnimatePresence>

      <RevealDock audio={audio} />
      <ConfettiBurst active={burst} />
    </main>
  );
}

export default App;
