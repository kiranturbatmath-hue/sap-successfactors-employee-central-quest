import { useState, useRef, useEffect } from "react";
import {
  Map as MapIcon,
  List,
  Search,
  Plus,
  Minus,
  Maximize2,
  Minimize2,
  BookOpen,
  Zap,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Flag,
  Check,
  Crown,
  Focus,
  GraduationCap,
} from "lucide-react";
import { motion } from "framer-motion";
import { course, levels, pad, lessons } from "./course";
import { complete, type Game } from "./engine";
import { type Api, Bar, Modal, SearchBox } from "./ui";
import academy from "./assets/academy.webp";
import valley from "./assets/valley.webp";
const points = [
  [137, 492],
  [301, 515],
  [462, 455],
  [658, 425],
  [772, 335],
  [599, 316],
  [411, 352],
  [253, 300],
  [311, 191],
  [453, 235],
  [604, 236],
  [655, 140],
  [814, 125],
];
const path =
  "M137 492 C184 474 211 545 301 515 S370 426 462 455 S554 410 658 425 C762 439 839 354 772 335 S683 287 599 316 S497 362 411 352 S301 366 253 300 C211 254 250 204 311 191 S367 233 453 235 S527 279 604 236 S579 152 655 140 S747 173 814 125";
const count = (g: Game, n: number) =>
  course[n].filter((l) => g.done.includes(l.id)).length;
function Terrain({
  api,
  full,
  toggle,
  showList,
  search,
}: {
  api: Api;
  full: boolean;
  toggle: () => void;
  showList: () => void;
  search: () => void;
}) {
  const { g, save } = api;
  const [zoom, setZoom] = useState(1),
    [over, setOver] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<number[]>([]);
  useEffect(() => {
    const e = ref.current!,
      [x, y] = points[g.level];
    e.scrollTo({
      left: (e.scrollWidth * x) / 900 - e.clientWidth / 2,
      top: (e.scrollHeight * y) / 600 - e.clientHeight / 2,
      behavior: "instant",
    });
  }, [zoom, g.level]);
  const select = (i: number) => {
    save({ level: i });
    if (full) toggle();
    else if (innerWidth < 960)
      document
        .getElementById("level")
        ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
  return (
    <section
      aria-label="World map"
      className={"terrain " + (full ? "fullscreen" : "")}
    >
      <div className="viewbar">
        <button
          className="selected"
          aria-pressed="true"
          onClick={() => {
            setZoom(1);
            const e = ref.current!,
              [x, y] = points[g.level];
            e.scrollTo({
              left: (e.scrollWidth * x) / 900 - e.clientWidth / 2,
              top: (e.scrollHeight * y) / 600 - e.clientHeight / 2,
            });
          }}
        >
          <MapIcon />
          Map
        </button>
        <button onClick={showList}>
          <List />
          List
        </button>
      </div>
      <div className="maptools flex gap-2">
        <button aria-label="Search lessons" onClick={search}>
          <Search />
        </button>
        <button
          aria-label={full ? "Exit full map" : "Expand map"}
          onClick={toggle}
        >
          {full ? <Minimize2 /> : <Maximize2 />}
        </button>
      </div>
      <div className="mapzoom">
        <button
          onClick={() => setZoom((z) => Math.min(2.5, z + 0.5))}
          disabled={zoom >= 2.5}
          aria-label="Zoom in"
        >
          <Plus />
        </button>
        <button
          onClick={() => setZoom((z) => Math.max(1, z - 0.5))}
          disabled={zoom <= 1}
          aria-label="Zoom out"
        >
          <Minus />
        </button>
        {zoom > 1 && (
          <button aria-label="Reset zoom" onClick={() => setZoom(1)}>
            <Focus />
          </button>
        )}
      </div>
      <div
        className="viewport"
        ref={ref}
        style={{ cursor: zoom > 1 ? "grab" : "auto" }}
        onPointerDown={(e) => {
          if (
            zoom > 1 &&
            e.pointerType === "mouse" &&
            !(e.target as Element).closest("button")
          ) {
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = [
              e.clientX,
              e.clientY,
              e.currentTarget.scrollLeft,
              e.currentTarget.scrollTop,
            ];
          }
        }}
        onPointerMove={(e) => {
          if (
            !e.currentTarget.hasPointerCapture(e.pointerId) ||
            !drag.current.length
          )
            return;
          const [x, y, l, t] = drag.current;
          e.currentTarget.scrollTo(l + x - e.clientX, t + y - e.clientY);
        }}
        onPointerUp={() => (drag.current = [])}
      >
        <div
          className="world"
          style={{
            width: zoom * 100 + "%",
            height: zoom * 100 + "%",
            backgroundImage: "url(" + valley + ")",
          }}
        >
          <svg
            viewBox="0 0 900 600"
            preserveAspectRatio="none"
            className="trail"
            aria-hidden
          >
            <path
              d={path}
              stroke="#6f451b"
              strokeOpacity=".3"
              strokeWidth="10"
            />
            <path
              d={path}
              stroke="#fffbed"
              strokeWidth="6"
              strokeDasharray="9 12"
            />
          </svg>
          {points.map(([x, y], i) => {
            const active = i === g.level,
              finished = complete(g, i),
              tooltip = over === i;
            return (
              <button
                key={i}
                style={{
                  left: x / 9 + "%",
                  top: y / 6 + "%",
                  zIndex: tooltip ? 6 : active ? 4 : 2,
                }}
                className={
                  "pin " +
                  (active ? "active " : "") +
                  (finished ? "finished " : "") +
                  (i === 12 ? "summit" : "")
                }
                aria-label={"Level " + (i + 1) + " · " + levels[i][0]}
                aria-pressed={active}
                onClick={() => select(i)}
                onMouseEnter={() => setOver(i)}
                onMouseLeave={() => setOver(-1)}
                onFocus={() => setOver(i)}
                onBlur={() => setOver(-1)}
              >
                {(tooltip || active) && (
                  <span
                    className={
                      "pintip " +
                      (tooltip ? "detail" : "") +
                      (x > 750 ? " last" : "")
                    }
                  >
                    {tooltip
                      ? levels[i][0]
                      : finished
                        ? "Complete"
                        : !g.done.length && i === 0
                          ? "Start here"
                          : "Level " + pad(i + 1)}
                  </span>
                )}
                {finished ? (
                  <Check />
                ) : i === 12 ? (
                  <Crown fill="currentColor" />
                ) : (
                  i + 1
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function Results({
  api,
  close,
  auto = true,
}: {
  api: Api;
  close: () => void;
  auto?: boolean;
}) {
  const [q, set] = useState("");
  const { g, start, save } = api;
  const visible = lessons.filter((l) =>
    [l.title, l.idea, levels[l.n][0], l.label, l.goal]
      .join(" ")
      .toLowerCase()
      .includes(q.toLowerCase().trim()),
  );
  return (
    <div className="results">
      <SearchBox
        value={q}
        set={set}
        placeholder="Search levels and lessons"
        auto={auto}
      />
      <div className="scroll">
        {levels.map(([title], i) => {
          const items = visible.filter((l) => l.n === i);
          if (!items.length) return null;
          return (
            <div key={i}>
              <button
                className="resulthead"
                onClick={() => {
                  save({ level: i });
                  close();
                }}
              >
                <span>{pad(i + 1)}</span>
                {title}
                <ChevronRight size={16} className="ml-auto" />
              </button>
              {items.map((l) => (
                <button
                  key={l.id}
                  className="resultentry"
                  onClick={() => {
                    close();
                    start(l.id);
                  }}
                >
                  {g.done.includes(l.id) ? <Check /> : <BookOpen />}
                  {l.title}
                  <ChevronRight className="ml-auto" />
                </button>
              ))}
            </div>
          );
        })}
        {!visible.length && (
          <p className="my-6">No lessons match. Try “workflow” or “hire”.</p>
        )}
      </div>
    </div>
  );
}
function LevelCard({ api }: { api: Api }) {
  const { g, start, play } = api,
    i = g.level,
    ls = course[i],
    done = count(g, i);
  const [all, setAll] = useState(false);
  const [title, desc] = levels[i],
    current =
      ls.find((l) => l.id === g.last && !g.done.includes(l.id)) ||
      ls.find((l) => !g.done.includes(l.id));
  const resume = current?.id === g.last || done > 0;
  const act = () =>
    current
      ? start(current.id)
      : !g.won.includes(i)
        ? play(i)
        : start(ls[0].id, 0);
  return (
    <motion.article
      className="panel level"
      initial={{ opacity: 0.5, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      id="level"
    >
      <div
        className="banner"
        style={{
          backgroundImage: "url(" + (i === 0 ? academy : valley) + ")",
          backgroundPosition:
            i === 0
              ? "50% 25%"
              : points[i][0] / 9 + "% " + points[i][1] / 6 + "%",
          backgroundSize: i === 0 ? "cover" : "175%",
        }}
      >
        <div className="leveltag">
          <Flag size={14} fill="currentColor" />
          Level {pad(i + 1)}
        </div>
      </div>
      <div className="levelbody">
        <h2>{title}</h2>
        <p>{desc}</p>
        <div className="stats">
          <span>
            <BookOpen />
            {ls.length} lessons
          </span>
          <i />
          <span>
            <Zap className="bolt" />
            {ls.length * 50 + 150} XP
          </span>
        </div>
        <button className="primary cta" onClick={act}>
          {!current
            ? g.won.includes(i)
              ? "Replay level"
              : "Boss mission"
            : resume
              ? "Continue level"
              : "Start level"}
          <ArrowRight size={20} />
        </button>
        <div className="spread lessonshead">
          <h3>Level lessons</h3>
          <span>
            {done}/{ls.length}
          </span>
        </div>
        <div className="rows">
          {ls.slice(0, all ? undefined : 3).map((l, j) => (
            <button
              className="lessonrow"
              key={l.id}
              onClick={() => start(l.id)}
            >
              <span
                className={
                  g.done.includes(l.id) ? "done" : l === current ? "next" : ""
                }
              >
                {g.done.includes(l.id) ? <Check /> : j + 1}
              </span>
              {l.title}
              <ChevronRight size={17} />
            </button>
          ))}
          {all && (
            <button className="lessonrow" onClick={() => play(i)}>
              <Crown size={18} />
              {levels[i][2]}
              <ChevronRight size={17} />
            </button>
          )}
        </div>
        <button
          className="textbtn showall"
          onClick={() => setAll(!all)}
          aria-expanded={all}
        >
          {all ? "Show fewer" : "View all " + ls.length + " lessons"}
          <ChevronDown size={16} className={all ? "rotate-180" : ""} />
        </button>
      </div>
    </motion.article>
  );
}
export function Journey({ api }: { api: Api }) {
  const { g, go } = api,
    [full, setFull] = useState(false),
    [list, setList] = useState(false),
    [search, setSearch] = useState(false);
  const pct = Math.floor((g.done.length / lessons.length) * 100);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") setFull(false);
      if (
        e.key === "/" &&
        !(e.target as HTMLElement).matches("input,textarea")
      ) {
        e.preventDefault();
        setSearch(true);
      }
    }
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <div className="heading spread">
        <div>
          <h1>Learning journey</h1>
          <p>
            Master SAP SuccessFactors Employee Central, one quest at a time.
          </p>
        </div>
        <button className="progressbox" onClick={() => go("Progress")}>
          <div className="spread">
            <b>Overall progress</b>
            <span>
              {g.done.length} / {lessons.length} lessons
            </span>
          </div>
          <Bar pct={pct} />
        </button>
      </div>
      <div className="journey">
        {list ? (
          <section className="panel listpanel">
            <div className="spread mb-4">
              <h2>Course map</h2>
              <button className="secondary" onClick={() => setList(false)}>
                <MapIcon size={17} />
                Map view
              </button>
            </div>
            <Results api={api} close={() => setList(false)} />
          </section>
        ) : (
          <Terrain
            api={api}
            full={full}
            toggle={() => setFull(!full)}
            showList={() => {
              setFull(false);
              setList(true);
            }}
            search={() => {
              setFull(false);
              setSearch(true);
            }}
          />
        )}
        <LevelCard api={api} key={g.level} />
      </div>
      <div className="mapfooter">
        <div>
          <i className="keycurrent" />
          Selected
        </div>
        <div>
          <i className="keyopen" />
          Available
        </div>
        <div>
          <i className="keydone">
            <Check />
          </i>
          Completed
        </div>
        <button onClick={() => go("Progress")}>
          <GraduationCap size={18} />
          My progress
          <ChevronRight size={14} />
        </button>
      </div>
      {search && (
        <Modal title="Find a lesson" close={() => setSearch(false)}>
          <Results api={api} close={() => setSearch(false)} />
        </Modal>
      )}
    </>
  );
}
