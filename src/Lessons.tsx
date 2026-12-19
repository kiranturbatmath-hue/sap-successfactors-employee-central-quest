import { helpFor } from "./references";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Crown,
  RotateCcw,
  FlaskConical,
  GitFork,
  Hammer,
  Swords,
  Timer,
  Trophy,
  ExternalLink,
  Mic,
  ClipboardCheck,
} from "lucide-react";
import { Experiment } from "./Experiment";
import { alternative } from "./cases";
import { motion } from "framer-motion";
import { course, byId, levels, pad, lessons, ref, type Lesson } from "./course";
import {
  updateDraft,
  missions,
  objectives,
  fields,
  tabFor,
  unique,
  type Values,
} from "./engine";
import {
  Bar,
  Feedback,
  Field,
  Flow,
  Mentor,
  Next,
  type Api,
  disclaimer,
} from "./ui";
const stages = ["Understand", "Visualize", "Experiment", "Challenge", "Build"];
const StageIcons = [BookOpen, GitFork, FlaskConical, Swords, Hammer];
const character = [0, 2, 3, 2, 1, 3, 2, 0, 3, 4, 2, 5, 0];
const scenarios = [
  "NovaCorp’s HR team uses several spreadsheets. Help me plan a shared system from the ground up.",
  "Before you change anything, find the right tool and check who can use it.",
  "We’re opening a Bengaluru office. I need clean reporting lines before we hire.",
  "Our new registry needs a reliable structure. Separate templates from the data people enter.",
  "Can you check my records? I want my job history to stay accurate when something changes.",
  "Help me document each employee action so our reports tell the right story.",
  "We found unexpected access. Check the user, permitted action and affected records together.",
  "Our work schedule needs a reliable rule. Try inputs on both sides of the limit.",
  "I need new hires to reach the correct decision makers. Trace the route with me.",
  "Let’s plan our seats before we assign employees. The new HR position reports to P-100.",
  "Check our data before payroll receives it. Even one unknown code can break a handoff.",
  "Our launch depends on evidence. Show me how the team can verify your decision.",
  "Explain your approach out loud, then compare it with the case evidence.",
];
function Question({
  l,
  answer,
  choose,
  locked = false,
}: {
  l: Lesson;
  answer: string;
  choose: (s: string) => void;
  locked?: boolean;
}) {
  const order = (l.index * 7 + l.title.length) % 3;
  const choices = [l.bad, alternative[l.id]];
  choices.splice(order, 0, l.good);
  return (
    <div className="stack">
      <h3>{l.goal}</h3>
      <div className="choices">
        {choices.map((v, i) => (
          <button
            key={v}
            disabled={locked && !!answer && answer !== v}
            className={
              v === answer ? (answer === l.good ? "positive" : "negative") : ""
            }
            onClick={() => choose(v)}
          >
            <span>{String.fromCharCode(65 + i)}</span>
            {v}
            {v === answer && v === l.good && <Check />}
          </button>
        ))}
      </div>
      {answer && (
        <Feedback ok={answer === l.good}>
          {answer === l.good
            ? l.pass
            : (answer === l.bad
                ? l.fail
                : "That choice leaves the client request unresolved.") +
              " Try “" +
              l.good +
              "”. " +
              l.pass}
        </Feedback>
      )}
    </div>
  );
}
function Diagram({ l }: { l: Lesson }) {
  const [step, set] = useState(0);
  const cards = [
    ["Requirement", l.label, l.goal],
    ["Decision", l.good, l.idea],
    ["Outcome", "Expected result", l.pass],
  ];
  return (
    <div className="stack">
      <h2>Follow the decision</h2>
      <p>Select each step to see how one choice affects NovaCorp.</p>
      <Flow
        nodes={cards.map(([label, title], i) => (
          <button
            key={i}
            className={step === i ? "selected" : ""}
            onClick={() => set(i)}
            aria-pressed={step === i}
          >
            <small>
              {i + 1} · {label}
            </small>
            <b>{title}</b>
          </button>
        ))}
      />
      <div className="inset">
        <b>{cards[step][0]}</b>
        <p>{cards[step][2]}</p>
      </div>
      <button
        className="textbtn justify-self-start"
        onClick={() => set((step + 1) % 3)}
      >
        {step === 2 ? "Trace again" : "Next step"} <ArrowRight size={16} />
      </button>
    </div>
  );
}
export function LessonPlayer({ api }: { api: Api }) {
  const { g, go, save, start, play } = api,
    l = byId[g.last],
    s = g.stage,
    ls = course[l.n],
    index = ls.indexOf(l);
  const [epoch, reset] = useState(0);
  const [answer, setAnswer] = useState(""),
    [tested, test] = useState(false),
    [passed, pass] = useState(false),
    [exp, setExp] = useState<Values>({ ...g.config, [l.id]: l.bad }),
    [build, setBuild] = useState<Values>({ ...g.config, [l.id]: "" });
  const context = ls[Math.max(0, index - 1)],
    keys = context === l ? [l.id] : [context.id, l.id];
  const correct = exp[l.id] === l.good,
    checks = fields(build, keys);
  function change(stage: number) {
    save({ stage });
    window.scrollTo(0, 0);
  }
  function handle() {
    test(true);
    if (checks.every((r) => r.ok)) {
      const patch = Object.fromEntries(keys.map((k) => [k, build[k]]));
      save({
        done: unique(g.done, l.id),
        config: updateDraft(g.config, {
          ...patch,
          ...(keys.includes("dated") ? { changeDate: build.dated } : {}),
        }),
      });
      pass(true);
      window.scrollTo(0, 0);
    }
  }
  const next = ls[index + 1];
  return (
    <>
      <div className="lessonhead">
        <button className="textbtn" onClick={() => go("Quest map")}>
          <ArrowLeft size={17} />
          Quest map
        </button>
        <span>
          Level {pad(l.n + 1)} · {levels[l.n][0]}
        </span>
      </div>
      <div className="spread lessonname">
        <h1>{l.title}</h1>
        <b>
          {index + 1} / {ls.length} lessons
        </b>
      </div>
      <div className="steps">
        {stages.map((name, i) => {
          const Icon = StageIcons[i];
          return (
            <button
              key={name}
              disabled={
                (i > s + 1 && !g.done.includes(l.id)) ||
                (i === 4 &&
                  s === 3 &&
                  answer !== l.good &&
                  !g.done.includes(l.id))
              }
              onClick={() => {
                pass(false);
                change(i);
              }}
              className={s === i ? "current" : ""}
              aria-current={s === i ? "step" : undefined}
            >
              {s > i ? <Check /> : <Icon />}
              {name}
            </button>
          );
        })}
      </div>
      <div className="lessonlayout">
        <article className="panel box mainlesson">
          {passed ? (
            <div className="stack">
              <Trophy className="gold" size={52} />
              <h2>Build verified</h2>
              <p>{l.pass} Your settings are saved in the Studio.</p>
              <Feedback ok>
                {g.done.includes(l.id)
                  ? "Lesson complete · 50 XP earned for this lesson"
                  : "Build verified"}
              </Feedback>
              <div className="actions">
                <button
                  className="secondary"
                  onClick={() => play(-1, tabFor(l.id))}
                >
                  Open Studio
                </button>
                <Next onClick={() => (next ? start(next.id, 0) : play(l.n))}>
                  {next ? "Next lesson" : "Boss mission"}
                </Next>
              </div>
            </div>
          ) : (
            <motion.div
              key={s}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="eyebrow">
                Stage {s + 1} · {stages[s]}
              </span>
              {s === 0 && (
                <div className="stack">
                  <h2>{l.idea.split(". ")[0]}.</h2>
                  <p className="large">
                    {l.idea.split(". ").slice(1).join(". ")}
                  </p>
                  <Mentor id={character[l.n]}>{scenarios[l.n]}</Mentor>
                  <div className="inset">
                    <b>Client request</b>
                    <p>{l.goal}</p>
                  </div>
                </div>
              )}
              {s === 1 && <Diagram l={l} />}
              {s === 2 && (
                <div className="stack">
                  <h2>Try a different setup</h2>
                  <p>{l.goal}</p>
                  <div className="fields">
                    <Field
                      id={l.id}
                      c={exp}
                      set={(k, v) => setExp({ ...exp, [k]: v })}
                    />
                  </div>
                  <Experiment
                    key={epoch}
                    c={exp}
                    l={l}
                    set={(k, v) => setExp({ ...exp, [k]: v })}
                  />
                  <Feedback ok={correct}>
                    <b>
                      {correct ? "This choice fits. " : "Check the impact. "}
                    </b>
                    {correct ? l.pass : l.fail}
                  </Feedback>
                  <button
                    className="textbtn justify-self-start"
                    onClick={() => {
                      setExp({ ...g.config, [l.id]: l.bad });
                      reset(epoch + 1);
                    }}
                  >
                    <RotateCcw size={16} />
                    Reset experiment
                  </button>
                  <small>
                    This preview uses a copy of your Studio. Other saved
                    settings may still need repair.
                  </small>
                </div>
              )}
              {s === 3 && (
                <Question
                  l={l}
                  answer={answer}
                  choose={(v) => {
                    setAnswer(v);
                    if (v !== l.good) save({ miss: unique(g.miss, l.id) });
                  }}
                />
              )}
              {s === 4 && (
                <div className="stack">
                  <h2>Configure and test</h2>
                  <p>
                    Set the NovaCorp workbook values below. A passing test saves
                    these decisions in your Studio.
                  </p>
                  {keys.map((k) => (
                    <div key={k} className="inset">
                      <p className="mb-3">{byId[k].goal}</p>
                      <Field
                        id={k}
                        c={build}
                        set={(key, v) => {
                          setBuild({ ...build, [key]: v });
                          test(false);
                        }}
                      />
                    </div>
                  ))}
                  {tested &&
                    checks
                      .filter((r) => !r.ok)
                      .map((r) => (
                        <Feedback key={r.name} ok={false}>
                          {r.hint}
                        </Feedback>
                      ))}
                </div>
              )}
              <div className="spread mt-8 gap-3">
                {s ? (
                  <button className="secondary" onClick={() => change(s - 1)}>
                    Back
                  </button>
                ) : (
                  <span />
                )}
                {s === 4 ? (
                  <Next onClick={handle}>Test build</Next>
                ) : (
                  <Next
                    disabled={s === 3 && answer !== l.good}
                    onClick={() => change(s + 1)}
                  >
                    {s === 0
                      ? "Visualize"
                      : s === 1
                        ? "Experiment"
                        : s === 2
                          ? "Take challenge"
                          : "Build"}
                  </Next>
                )}
              </div>
            </motion.div>
          )}
        </article>
        <aside className="stack">
          <section className="panel box">
            <div className="flex items-center gap-2">
              <Mic color="var(--green)" size={20} />
              <h3>Interview practice</h3>
            </div>
            <p>{l.interview}</p>
            <details>
              <summary>Talking points</summary>
              <p>
                {l.idea} {l.pass}
              </p>
            </details>
          </section>
          <section className="panel box">
            <h3>Field guide</h3>
            <p>{disclaimer}</p>
            <a href={ref(l.n, l.id)} target="_blank" rel="noreferrer">
              SAP Learning <ExternalLink size={15} />
            </a>
            <a href={helpFor(l.n)} target="_blank" rel="noreferrer">
              SAP Help Portal <ExternalLink size={15} />
            </a>
          </section>
        </aside>
      </div>
    </>
  );
}
export function Challenges({ api }: { api: Api }) {
  const { g, play, go } = api;
  return (
    <>
      <div className="heading">
        <h1>Challenges</h1>
        <p>
          Practice with NovaCorp cases, correct past mistakes and complete your
          implementation.
        </p>
      </div>
      <div className="gridcards">
        {["Assessment", "Interview", "Revision"].map((key, i) => {
          const Icon = [ClipboardCheck, Mic, RotateCcw][i];
          return (
            <article className="panel box" key={key}>
              <Icon size={26} color="var(--green)" className="mb-3" />
              <h3>
                {["Practice assessment", "Mock interview", "Revision mode"][i]}
              </h3>
              <p>
                {
                  [
                    "Six original cases with an optional clock.",
                    "Rehearse and assess five spoken or written responses.",
                    g.miss.length + " missed cases to revisit.",
                  ][i]
                }
              </p>
              <button className="textbtn" onClick={() => go(key)}>
                Open {key.toLowerCase()}
                <ChevronRight size={17} />
              </button>
            </article>
          );
        })}
      </div>
      {[true, false].map((cap) => (
        <section key={String(cap)}>
          <h2 className="my-6">{cap ? "Capstone projects" : "Level bosses"}</h2>
          <div className={cap ? "caps" : "gridcards"}>
            {missions.map(
              (name, i) =>
                (cap ? i >= 13 : i < 13) && (
                  <button
                    className={"panel box challengecard " + (cap ? "cap" : "")}
                    key={i}
                    onClick={() => play(i)}
                  >
                    <div className="spread mb-3">
                      <span className="flex items-center gap-2">
                        {g.won.includes(i) ? (
                          <Check />
                        ) : cap ? (
                          <Trophy />
                        ) : (
                          <Crown />
                        )}
                        {g.won.includes(i)
                          ? "Completed"
                          : cap
                            ? "Project " + (i - 12)
                            : "Level " + pad(i + 1)}
                      </span>
                      <b>{cap ? 500 : 150} XP</b>
                    </div>
                    <h3>{name}</h3>
                    <p>{objectives[i]}</p>
                    <div className="flex gap-2 mt-4 items-center font-bold">
                      {g.won.includes(i) ? "Replay" : "Start mission"}
                      <ArrowRight size={17} />
                    </div>
                  </button>
                ),
            )}
          </div>
        </section>
      ))}
    </>
  );
}
export function Practice({ api, mode }: { api: Api; mode: string }) {
  const { g, go, save, start } = api,
    revision = mode === "Revision",
    interview = mode === "Interview" || mode === "Panel";
  const [items] = useState(() =>
    revision
      ? g.miss.map((k) => byId[k])
      : mode === "Panel"
        ? course[12]
        : [...lessons]
            .sort(() => Math.random() - 0.5)
            .slice(0, interview ? 5 : 6),
  );
  const [idx, advance] = useState(0),
    [answer, choose] = useState(""),
    [misses, miss] = useState<Lesson[]>([]),
    [seconds, tick] = useState(-1),
    [attempt, write] = useState(""),
    [reveal, flip] = useState(false);
  const l = items[idx];
  useEffect(() => {
    if (seconds > 0 && l) {
      const t = setTimeout(() => tick(seconds - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [seconds, l]);
  const finish = (ok: boolean) => {
    if (!ok) {
      miss([...misses, l]);
      save({ miss: unique(g.miss, l.id) });
    } else if (revision)
      save({
        miss: g.miss.filter((k) => k !== l.id),
        reviewed: unique(g.reviewed, l.id),
      });
    if (idx === items.length - 1) {
      if (seconds > 0 && !misses.length && ok) save({ timed: true });
      if (mode === "Panel" && !misses.length && ok)
        save({ won: unique(g.won, 12) });
    }
    advance(idx + 1);
    choose("");
    write("");
    flip(false);
  };
  return (
    <div className="narrow">
      <div className="heading">
        <button className="textbtn mb-4" onClick={() => go("Challenges")}>
          <ArrowLeft size={17} />
          Challenges
        </button>
        <h1>
          {mode === "Panel"
            ? "The panel interview"
            : interview
              ? "Mock interview"
              : revision
                ? "Revision"
                : "Practice assessment"}
        </h1>
        <p>
          Original training cases. These are independent of SAP certification
          exams.
        </p>
      </div>
      <article className="panel box stack">
        {!items.length ? (
          <>
            <h2>All caught up</h2>
            <p>Cases you miss in lessons and assessments will appear here.</p>
            <Next onClick={() => go("Assessment")}>Try an assessment</Next>
          </>
        ) : l ? (
          <>
            <div className="spread">
              <b>
                Case {idx + 1} / {items.length}
              </b>
              {!revision &&
                (seconds === -1 && idx === 0 && !answer && !reveal ? (
                  <button className="secondary" onClick={() => tick(180)}>
                    <Timer size={16} />
                    Start 3 min timer
                  </button>
                ) : seconds >= 0 ? (
                  <b>
                    {seconds ? seconds + "s left" : "Time up · keep practicing"}
                  </b>
                ) : null)}
            </div>
            <Bar pct={((idx + 1) * 100) / items.length} />
            {interview ? (
              <>
                <h2>{l.interview}</h2>
                <textarea
                  placeholder="Say your answer aloud or write it here…"
                  aria-label="Your interview answer"
                  value={attempt}
                  onChange={(e) => write(e.target.value)}
                />
                {!reveal ? (
                  <button className="secondary" onClick={() => flip(true)}>
                    Compare with an example
                  </button>
                ) : (
                  <>
                    <Feedback>
                      {l.idea} {l.pass}
                    </Feedback>
                    <small>
                      Self-assessment · Did you explain the concept and its
                      impact?
                    </small>
                  </>
                )}
              </>
            ) : null}
            {(!interview || reveal) && (
              <Question
                l={l}
                answer={answer}
                locked={!revision && mode !== "Panel"}
                choose={(a) => {
                  if (revision || mode === "Panel") {
                    if (a !== l.good) {
                      save({ miss: unique(g.miss, l.id) });
                    }
                    choose(a);
                  } else if (!answer) {
                    choose(a);
                    if (a !== l.good) save({ miss: unique(g.miss, l.id) });
                  }
                }}
              />
            )}
            {interview && reveal && mode !== "Panel" ? (
              <div className="actions">
                <button className="secondary" onClick={() => finish(false)}>
                  Needs practice
                </button>
                <Next disabled={answer !== l.good} onClick={() => finish(true)}>
                  I covered it
                </Next>
              </div>
            ) : (
              <Next
                disabled={
                  !answer ||
                  ((mode === "Panel" || revision) && answer !== l.good)
                }
                onClick={() => finish(answer === l.good)}
              >
                {idx === items.length - 1 ? "View results" : "Next case"}
              </Next>
            )}
          </>
        ) : (
          <>
            <Trophy size={40} className="gold" />
            <h2>
              {items.length - misses.length} of {items.length} resolved
            </h2>
            {mode === "Panel" && (
              <p>Panel complete. This boss is worth 150 XP once.</p>
            )}
            <p>
              {misses.length
                ? "Review these lessons, then retry the cases in revision mode."
                : "Great work. Keep practicing in the Studio."}
            </p>
            {misses.map((m) => (
              <button
                key={m.id}
                className="resulthead"
                onClick={() => start(m.id, 0)}
              >
                {m.title}
                <ChevronRight size={16} />
              </button>
            ))}
            <Next onClick={() => go(misses.length ? "Revision" : "Challenges")}>
              {misses.length ? "Start revision" : "All challenges"}
            </Next>
          </>
        )}
      </article>
    </div>
  );
}
