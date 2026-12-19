import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Download,
  Map as MapIcon,
  FlaskConical,
  Swords,
  BookOpen,
  ChevronDown,
  Moon,
  Sun,
  Zap,
  RotateCcw,
  Medal,
  Check,
  Lightbulb,
  ExternalLink,
  Trophy,
} from "lucide-react";
import { MotionConfig, motion } from "framer-motion";
import "./style.css";
import { Journey } from "./Journey";
import { Avatar, Modal, SearchBox, disclaimer, type Api } from "./ui";
import { byId, lessons, ranks, glossary, help, journey } from "./course";
import { badges, fresh, rankAt, restore, xp, type Game } from "./engine";
import { Studio } from "./Studio";
import { Share } from "./Share";
import { Challenges, LessonPlayer, Practice } from "./Lessons";

const download = document.querySelector("meta[name=ec-package]") ? (
  <a className="download" href="./EC-Quest.zip" download>
    <Download size={16} />
    Download game &amp; source
  </a>
) : null;
const storage = "ec-quest-v1";
const pages = ["Quest map", "Studio", "Challenges", "Glossary"];
const icons = [MapIcon, FlaskConical, Swords, BookOpen];
function Logo() {
  return (
    <svg viewBox="0 0 48 50" width="44" height="46" aria-hidden>
      <path fill="#0d6b4e" d="M24 1 45 9v15Q44 40 24 49 4 40 3 24V9Z" />
      <path fill="#199065" d="M24 5 7 12v12q0 12 17 21Z" />
      <path
        fill="#fcf6cd"
        d="M24 9 28 22 40 25 28 29 24 41 20 29 8 25 20 22Z"
      />
      <path fill="#ffd459" d="m12 37 7-17 17-7-7 17Z" />
      <path fill="#fff" d="m12 37 7-17 5 5Z" />
      <path fill="#ed9728" d="m36 13-7 17-5-5Z" />
      <circle cx="24" cy="25" r="3" fill="#155743" />
    </svg>
  );
}
function Library({ api }: { api: Api }) {
  const [q, set] = useState(""),
    items = [
      ...glossary.map(([title, idea]) => ({ title, idea, id: "" })),
      ...lessons,
    ]
      .filter((l) =>
        (l.title + " " + l.idea).toLowerCase().includes(q.toLowerCase().trim()),
      )
      .sort((a, b) => a.title.localeCompare(b.title));
  return (
    <>
      <div className="heading">
        <h1>Glossary</h1>
        <p>Find SAP terms, acronyms and examples from the course.</p>
      </div>
      <SearchBox
        value={q}
        set={set}
        placeholder="Search terms and definitions"
      />
      <p className="my-4">{items.length} matches</p>
      <section className="gridcards">
        {items.map((l) => (
          <article key={l.title} className="panel box">
            <h3>{l.title}</h3>
            <p>{l.idea}</p>
            {l.id && (
              <button className="textbtn" onClick={() => api.start(l.id, 0)}>
                Open lesson <BookOpen size={16} />
              </button>
            )}
          </article>
        ))}
      </section>
    </>
  );
}
function Progress({ api }: { api: Api }) {
  const { g, save, go } = api,
    [reset, setReset] = useState(false);
  return (
    <>
      <div className="heading">
        <h1>My progress</h1>
        <p>
          Saved in this browser. Ranks and awards are in-game achievements only.
        </p>
      </div>
      <div className="split">
        <section className="stack">
          <div className="panel box">
            <div className="flex items-center gap-4">
              <Avatar id={g.avatar} size={72} />
              <div>
                <small>Career rank {rankAt(g) + 1} / 6</small>
                <h2>{ranks[rankAt(g)]}</h2>
                <b>
                  {xp(g)} XP · {g.done.length} lessons · {g.won.length} missions
                </b>
              </div>
            </div>
            <div className="flex gap-2 items-center mt-5 flex-wrap">
              <b>Avatar</b>
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  className={"avatarbtn " + (g.avatar === i ? "chosen" : "")}
                  onClick={() => save({ avatar: i })}
                  aria-label={"Use avatar " + (i + 1)}
                  aria-pressed={g.avatar === i}
                >
                  <Avatar id={i} />
                </button>
              ))}
            </div>
          </div>
          <article className="panel box">
            <h2>Badges</h2>
            {badges(g).map(([name, goal, done]) => (
              <div className="award flex items-center gap-4" key={name}>
                <Medal className={done ? "gold" : ""} />
                <div>
                  <b>{name}</b>
                  <p>{goal}</p>
                </div>
                {done && <Check className="ml-auto" />}
              </div>
            ))}
          </article>
        </section>
        <div className="stack">
          <article className="panel box">
            <h2>Career path</h2>
            {ranks.map((r, i) => (
              <div className="spread award" key={r}>
                <b>{r}</b>
                <span>
                  {rankAt(g) >= i ? "Earned · " : ""}
                  {[0, 150, 750, 2000, 4000, 6500][i]} XP
                </span>
              </div>
            ))}
          </article>
          <article className="panel box">
            <h2>Recommended revision</h2>
            <p>
              {g.miss.length
                ? g.miss.length +
                  " cases to revisit. Retry them in revision mode."
                : "No missed cases waiting. Try a practice assessment."}
            </p>
            <button
              className="secondary mt-4"
              onClick={() => go(g.miss.length ? "Revision" : "Assessment")}
            >
              {g.miss.length ? "Start revision" : "Practice assessment"}
            </button>
          </article>
          <button className="secondary" onClick={() => setReset(true)}>
            <RotateCcw size={16} />
            Reset all progress
          </button>
        </div>
      </div>
      {reset && (
        <Modal title="Reset this game?" close={() => setReset(false)}>
          <p>
            All lessons, XP, badges, revisions and Studio records in this
            browser will be cleared.
          </p>
          <div className="actions">
            <button className="secondary" onClick={() => setReset(false)}>
              Cancel
            </button>
            <button
              className="primary"
              onClick={() => {
                save(fresh());
                go("Quest map");
              }}
            >
              Reset everything
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
function App() {
  const [g, setG] = useState<Game>(() => {
    try {
      return restore(localStorage.getItem(storage));
    } catch {
      return fresh();
    }
  });
  const [page, setPage] = useState("Quest map"),
    [menu, setMenu] = useState(false),
    [instance, reload] = useState(0),
    [launch, setLaunch] = useState({ m: -1, t: 0 }),
    [notice, toast] = useState(""),
    [error, err] = useState(false),
    [about, show] = useState(false);
  function save(p: Partial<Game>) {
    setG((v) => ({ ...v, ...p }));
  }
  function go(p: string) {
    setMenu(false);
    if (p === "Studio") setLaunch({ m: -1, t: 0 });
    setPage(p);
    reload((i) => i + 1);
    window.scrollTo(0, 0);
  }
  function start(id: string, s?: number) {
    save({
      level: byId[id].n,
      last: id,
      stage: s ?? (id === g.last && !g.done.includes(id) ? g.stage : 0),
    });
    go("Lesson");
  }
  function play(m: number, t = -1) {
    go("Studio");
    setLaunch({ m, t });
  }
  const api = { g, go, start, play, save, toast };
  useEffect(() => {
    try {
      localStorage.setItem(storage, JSON.stringify(g));
    } catch {
      err(true);
    }
    document.documentElement.classList.toggle("dark", g.dark);
  }, [g]);
  useEffect(() => {
    const t = setTimeout(() => toast(""), 3600);
    return () => clearTimeout(t);
  }, [notice]);
  useEffect(() => {
    function dismiss(e: KeyboardEvent) {
      if (e.key === "Escape") setMenu(false);
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, []);
  const active =
    page === "Lesson"
      ? "Quest map"
      : ["Interview", "Revision", "Assessment"].includes(page) ||
          (page === "Studio" && launch.m >= 0)
        ? "Challenges"
        : page;
  return (
    <MotionConfig reducedMotion="user">
      <header>
        <div className="wrap top">
          <button className="brand" onClick={() => go("Quest map")}>
            <Logo />
            EC Quest
          </button>
          <nav>
            {pages.map((p, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={p}
                  aria-current={active === p ? "page" : undefined}
                  onClick={() => go(p)}
                >
                  <Icon />
                  {p}
                </button>
              );
            })}
          </nav>
          <div className="userbar">
            <Share />
            <button
              className="theme"
              aria-label={g.dark ? "Use light theme" : "Use dark theme"}
              onClick={() => save({ dark: !g.dark })}
            >
              {g.dark ? <Sun /> : <Moon />}
            </button>
            <i />
            <button className="xp" onClick={() => go("Progress")}>
              <Zap className="bolt" />
              {xp(g).toLocaleString()} XP
            </button>
            <button
              className="me"
              onClick={() => setMenu(!menu)}
              aria-expanded={menu}
              aria-label="Player menu"
            >
              <Avatar id={g.avatar} size={41} />
              <ChevronDown size={16} />
            </button>
            {menu && (
              <>
                <button
                  aria-label="Dismiss menu"
                  className="dismiss"
                  onClick={() => setMenu(false)}
                />
                <div className="panel pop">
                  <div className="flex gap-3 items-center mb-3">
                    <Avatar id={g.avatar} />
                    <div>
                      <b>{ranks[rankAt(g)]}</b>
                      <p>{xp(g)} XP</p>
                    </div>
                  </div>
                  <button onClick={() => go("Progress")}>
                    <Trophy />
                    My progress
                  </button>
                  <button onClick={() => go("Revision")}>
                    <RotateCcw />
                    Revision ({g.miss.length})
                  </button>
                  <button
                    onClick={() => {
                      show(true);
                      setMenu(false);
                    }}
                  >
                    <Lightbulb />
                    How to play
                  </button>
                  {download}
                </div>
              </>
            )}
          </div>
        </div>
      </header>
      {error && (
        <div role="alert">
          Storage unavailable. Progress will last for this session only.
        </div>
      )}
      <motion.main
        key={instance}
        className="wrap"
        initial={{ opacity: 0.6 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {page === "Quest map" ? (
          <Journey api={api} />
        ) : page === "Glossary" ? (
          <Library api={api} />
        ) : page === "Progress" ? (
          <Progress api={api} />
        ) : page === "Studio" ? (
          <Studio api={api} mission={launch.m} tab={launch.t} />
        ) : page === "Lesson" ? (
          <LessonPlayer api={api} />
        ) : page === "Challenges" ? (
          <Challenges api={api} />
        ) : (
          <Practice api={api} mode={page} />
        )}
      </motion.main>
      <footer className="wrap spread">
        <span>EC Quest · Independent training simulation</span>
        {download}
        <button onClick={() => show(true)}>How to play & sources</button>
      </footer>
      {notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
      {about && (
        <Modal title="Welcome to EC Quest" close={() => show(false)}>
          <div className="stack">
            <p>
              You’re NovaCorp’s trainee consultant. Help Asha replace
              disconnected spreadsheets with a working HR system.
            </p>
            <p>
              <b>Explore.</b> Select any level, or press / on the map to find a
              topic. Work through five stages and test your build for 50 XP. A
              boss earns 150 XP. Complete the lessons and boss to clear a level.
            </p>
            <p>
              <b>Experiment.</b> Studio saves your edits here. Sandbox and
              mission drafts are temporary. Passing a mission applies its
              settings. Revisit missed questions in Challenges for 10 XP per
              resolved topic. Each reward counts once.
            </p>
            <p>
              {disclaimer} SAP is a trademark of SAP SE. This independent game
              does not confer certification or replace implementation
              experience.
            </p>
            {download}
            <a href={journey} target="_blank" rel="noreferrer">
              SAP Learning journey <ExternalLink size={16} />
            </a>
            <a href={help} target="_blank" rel="noreferrer">
              SAP Help Portal <ExternalLink size={16} />
            </a>
          </div>
        </Modal>
      )}
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
