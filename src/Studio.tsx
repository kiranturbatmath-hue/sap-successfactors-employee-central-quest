import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  CheckCircle2,
  ChevronRight,
  TriangleAlert,
  GripVertical,
  UserPlus,
  RotateCcw,
  Network,
  Database,
  ShieldCheck,
  GitFork,
  Workflow,
  Armchair,
  CalendarDays,
  Table2,
  BookOpen,
  FlaskConical,
  Play,
  Check,
  Timer,
  RefreshCw,
  Trophy,
} from "lucide-react";
import {
  updateDraft,
  access,
  importErrors,
  initial,
  missionTabs,
  missions,
  objectives,
  route,
  rule,
  run,
  sample,
  seed,
  tabs,
  tabKeys,
  timeline,
  unique,
  validate,
  workbookKeys,
  type Values,
} from "./engine";
import { byId, levels, pad } from "./course";
import {
  Avatar,
  Field,
  Flow,
  Feedback,
  Modal,
  Next,
  type Api,
  disclaimer,
} from "./ui";
import { Practice } from "./Lessons";
const icons = [
  Network,
  Database,
  ShieldCheck,
  GitFork,
  Workflow,
  Armchair,
  UserPlus,
  CalendarDays,
  Table2,
  BookOpen,
];
const briefs = [
  "Create NovaCorp India’s HR branch in Bengaluru. Connect Corporate Services → People Operations → Human Resources. Assign HR Executive, G4 and CC-410.",
  "Define a badge object, then create a record. Use a unique code like BADGE-01 and an expiry after 1 January 2027.",
  "Restrict hiring and pay review to HR operators. Managers may read job details for direct reports only.",
  "At save, validate Job Information hours from 0 to 40 inclusive. Default blanks to 40, preserve other entries and derive the site from location.",
  "For a hire, send the request to the hiring manager and then the site HR manager. Test rejection and overdue cases too.",
  "Plan P-104 for one HR Executive under P-100. Link the position and the employee department.",
  "Hire Priya Sharma, ID NC104. Permanent from 1 January 2027, 40 hours a week. Assign NovaCorp India, Bengaluru, Human Resources, HR Executive and vacant seat P-104. Use New Hire.",
  "Try a change for Sam Roy. For the mission, schedule a promotion to HR Lead on 1 July 2027 while keeping the original January record.",
  "Validate two or more employee rows for a limited incremental import. This lab uses a simplified CSV schema.",
  "Review NovaCorp’s requirements and choose an implementation decision for each field.",
];
const resetKeys = [
  [],
  ["expiry", "badge", "registry"],
  ["reviewer", "subject", "viewField"],
  ["hours", "limit", "ruleElse"],
  ["approvals"],
  ["positionCode"],
  [
    "name",
    "code",
    "hireDate",
    "hireEntity",
    "hireDept",
    "hireSite",
    "hireJob",
    "hireType",
    "hours",
    "approvals",
    "incumbent",
  ],
  [
    "state",
    "operation",
    "reason",
    "changeDate",
    "emp",
    "amount",
    "site",
    "asof",
    "historyLog",
  ],
  ["csvText", "imported"],
  [],
];

type LabProps = {
  c: Values;
  update: (p: Values) => void;
  t: number;
  m: number;
  switchTo: (t: number) => void;
  toast: (s: string) => void;
};
function Lab({ c, update, t, m, switchTo, toast }: LabProps) {
  const [event, simulate] = useState("Hire"),
    [decision, decide] = useState(""),
    [drop, drag] = useState(""),
    [unit, selectUnit] = useState(0);
  const set = (k: string, v: string) =>
    update({
      [k]: v,
      ...(k === "reason" && v === "Promotion"
        ? { promotion: "Promotion" }
        : {}),
      ...(k === "changeDate" ? { dated: v } : {}),
      ...(k === "operation" ? { reason: v } : {}),
    });
  const f = (
    id: string,
    type?: string,
    label?: string,
    choices?: string[],
    guide = false,
  ) => <Field key={id} {...{ id, c, set, type, label, choices, guide }} />;
  const group = (keys: string[], guide = false) => (
    <div className="fields">
      {keys.map((id) => f(id, undefined, undefined, undefined, guide))}
    </div>
  );
  const result = (ok: boolean, yes: string, no: string) => (
    <Feedback ok={ok}>{ok ? yes : no}</Feedback>
  );
  const chart = (v: string, sub: string) => (
    <div>
      <small>{sub}</small>
      <strong>{v || "Unassigned"}</strong>
    </div>
  );
  const checks = run(c, t),
    ready = checks.every((x) => x.ok);
  const saveLog = (key: string, msg: string) => {
    update({ [key]: msg });
    toast("Simulation saved");
  };
  const goLink = (i: number) => (
    <button className="textbtn" onClick={() => switchTo(i)}>
      {tabs[i]} <ChevronRight size={16} />
    </button>
  );
  if (t === 0)
    return (
      <>
        <Flow
          nodes={[
            chart(c.entity, "Legal Entity"),
            chart(c.unit, "Unit"),
            chart(c.division, "Division"),
            chart(
              c.assoc === c.division ? c.dept : "Filtered out",
              "Department",
            ),
          ]}
        />
        <div className="inset stack">
          <h3>Connect the department</h3>
          <p>
            Drag the department onto its division, or select the destination
            below.
          </p>
          <div className="dragrow">
            <strong
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", "dept");
                drag("dept");
              }}
              onDragEnd={() => drag("")}
            >
              <GripVertical />
              {c.dept}
            </strong>
            <ArrowRight />
            {[byId.assoc.good, byId.assoc.bad].map((v) => (
              <button
                key={v}
                className={
                  "drop " + (c.assoc === v ? "on " : "") + (drop ? "over" : "")
                }
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (e.dataTransfer.getData("text/plain") === "dept")
                    set("assoc", v);
                  drag("");
                }}
                onClick={() => set("assoc", v)}
              >
                {v}
                {c.assoc === v && <Check size={16} />}
              </button>
            ))}
          </div>
          {result(
            c.division === c.assoc,
            c.dept + " is offered under " + c.division + ".",
            "The selected division filters out this department. Change the link or division.",
          )}
        </div>
        {group(tabKeys[0].filter((k) => k !== "assoc"))}
        <div className="inset spread">
          <div>
            <small>Linked vacancy · {c.positionCode}</small>
            <h3>
              {c.job} · {c.grade}
            </h3>
            <p>
              {c.location} / {c.cost}
            </p>
          </div>
          {goLink(5)}
        </div>
      </>
    );
  if (t === 1)
    return (
      <>
        <Flow
          nodes={[
            chart(c.mdf, "Framework"),
            chart(c.definition, "Expiry field"),
            chart(c.data, "Record editor"),
          ]}
        />
        {group(tabKeys[1])}
        <h3>Access badge record</h3>
        <div className="fields">
          {f("badge", undefined, "Badge code")}
          {f("expiry", "date")}
        </div>
        {result(
          ready,
          "Valid record · " + c.badge + " expires " + c.expiry + ".",
          checks.find((x) => !x.ok)?.hint || "",
        )}
        <button
          className="secondary"
          disabled={!ready}
          onClick={() =>
            saveLog("registry", c.badge + " · expires " + c.expiry)
          }
        >
          Save badge
        </button>
        {c.registry && <p>Saved badge · {c.registry}</p>}
      </>
    );
  if (t === 2)
    return (
      <>
        {group(tabKeys[2])}
        <div className="inset stack">
          <h3>Test effective access</h3>
          {group(["reviewer", "subject", "viewField"])}
          <Flow
            nodes={[
              c.reviewer,
              c.viewField === "Hire action"
                ? "Create worker"
                : c.subject + " · " + c.viewField,
              access(c),
            ]}
          />
          <p>
            These are the combined grants in this lab. For HR operators, salary
            and job grants cover all test workers.
          </p>
        </div>
        <div className="tablewrap">
          <table>
            <caption>Manager access by target</caption>
            <thead>
              <tr>
                <th>Worker</th>
                <th>Job details</th>
                <th>Salary</th>
              </tr>
            </thead>
            <tbody>
              {["Self", "Direct report", "Peer"].map((w) => (
                <tr key={w}>
                  <td>{w}</td>
                  <td>{access(c, "Line manager", w, "Job details")}</td>
                  <td>{access(c, "Line manager", w, "Salary")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {result(
          access(c, "Line manager", "Peer", "Salary") === "Denied" &&
            access(c, "Line manager", "Peer", "Job details") === "Denied",
          "No peer data exposed.",
          "Peer data exposed. Check the target and all additional role grants.",
        )}
      </>
    );
  if (t === 3) {
    const r = rule(c);
    return (
      <>
        {group(["base", "trigger", "defaulting", "derive"])}
        <div className="ruleboard">
          <div>
            <b>IF</b>
            {f("logic")}
            {f("limit", "number", "Weekly hours limit")}
          </div>
          <div>
            <b>THEN</b>
            {f("validate")}
          </div>
          <div>
            <b>ELSE IF</b>
            {f("ruleElse")}
          </div>
          <div>
            <b>ELSE</b>
            <span>Allow save</span>
          </div>
        </div>
        <div className="inset stack">
          <h3>Test weekly hours</h3>
          <div className="fields">
            {f("hours", "number", "Input · blank defaults to 40")}
            <div className="self-end">
              <b>{r.result}</b>
              <p>
                {r.branch} · {r.value} h
              </p>
            </div>
          </div>
          <div className="samples">
            {[-1, 0, 24, 39, 40, 41].map((v) => (
              <button key={v} onClick={() => set("hours", String(v))}>
                {v} h <b>{rule(c, String(v)).result}</b>
              </button>
            ))}
          </div>
          <p>
            Derived site code ·{" "}
            {c.derive === "Location"
              ? c.location === "Bengaluru"
                ? "BLR"
                : "BOM"
              : "Unresolved"}
          </p>
        </div>
      </>
    );
  }
  if (t === 4) {
    const current = route(c, event);
    return (
      <>
        <Flow
          nodes={[
            event,
            ...(current.length ? current : ["No matching route"]),
            current.length ? "Decision" : "No review",
          ]}
        />
        <div className="fields">
          {f("workflow")}
          {f("dynamic")}
        </div>
        <div className="stack inset">
          <h3>Approval steps</h3>
          <div className="fields">
            {f("route")}
            {f("approver")}
          </div>
          <button
            className="secondary"
            disabled={
              c.approver === "No second step" ||
              c.route === "Finance director" ||
              c.route === c.approver
            }
            onClick={() => update({ route: c.approver, approver: c.route })}
          >
            Swap approvers <RefreshCw size={16} />
          </button>
        </div>
        {group(["decision", "escalation"])}
        <div>
          <h3>Preview a request</h3>
          <div className="actions justify-start!">
            {["Hire", "Promotion"].map((x) => (
              <button
                key={x}
                className={event === x ? "primary" : "secondary"}
                onClick={() => {
                  simulate(x);
                  decide("");
                }}
              >
                {x}
              </button>
            ))}
          </div>
        </div>
        {current.length ? (
          <>
            <p>
              Current reviewer · {current[0]}. Simulate an outcome below. The
              actual hiring decisions are recorded in Hire Priya.
            </p>
            <div className="samples">
              {["Approve", "Reject", "Overdue", "Incorrect date"].map((x) => (
                <button key={x} onClick={() => decide(x)}>
                  {x}
                </button>
              ))}
            </div>
            {decision && (
              <Feedback>
                {decision === "Approve"
                  ? current[1]
                    ? "Next approver · " + current[1]
                    : "Route complete"
                  : decision === "Reject"
                    ? "Rejected. The worker record stays unchanged."
                    : decision === "Overdue"
                      ? c.escalation
                      : c.decision}
              </Feedback>
            )}
          </>
        ) : (
          <Feedback ok={false}>
            This event bypasses the review chain under the current trigger.
          </Feedback>
        )}
      </>
    );
  }
  if (t === 5)
    return (
      <>
        <div className="inset orgchart">
          {chart(c.parent, "Reports to")}
          <ArrowDown />
          <div className="flex gap-4 flex-wrap justify-center">
            {chart("P-102 · Sam", "Occupied")}
            {chart(
              (c.positionCode || "New") +
                " · " +
                (c.incumbent ? "Priya" : "Vacant"),
              c.job,
            )}
          </div>
        </div>
        <div className="fields">
          {f("positionCode", undefined, "Position code")}
          {tabKeys[5].map((k) => f(k))}
        </div>
        <Flow
          nodes={[
            chart(c.dept, "Position department"),
            chart(c.sync, "Mapping"),
            chart(
              c.sync === byId.sync.good ? c.dept : c.hireDept,
              "Employee preview",
            ),
          ]}
        />
        <p>
          NovaCorp uses one incumbent per seat. Synchronization is illustrated
          as a preview. Review mappings before applying them to a draft.
        </p>
        <button
          className="secondary"
          disabled={c.sync !== byId.sync.good}
          onClick={() => {
            update({ hireDept: c.dept });
            toast("Position department copied to hire draft");
          }}
        >
          Sync department to hire draft
        </button>
        {result(
          ready,
          c.incumbent
            ? "Position configured · occupied."
            : "Position configured · available for assignment.",
          checks.find((x) => !x.ok)?.hint || "",
        )}
        {goLink(6)}
      </>
    );
  if (t === 6) {
    const chain = route(c),
      approved = c.approvals === "Approved",
      submitted = ["First", "Second"].includes(c.approvals),
      current = c.approvals === "Second" ? 1 : 0;
    return (
      <>
        {c.incumbent && !approved && (
          <Feedback>
            Edits reopened this case. Reapprove to replace the last saved
            snapshot.
          </Feedback>
        )}
        <div className="inset flex items-center gap-4">
          <Avatar id={2} size={60} />
          <div>
            <h3>Priya Sharma</h3>
            <p>
              {c.incumbent
                ? "Last approval · " + c.incumbent
                : "New employee · NC104"}
            </p>
          </div>
        </div>
        <h3>Identity and employment</h3>
        <div className="fields">
          {f("name")}
          {f("code")}
          {f("hireDate", "date")}
          {f("hireType")}
          {f("hire")}
          {f("event")}
        </div>
        <h3>Job information</h3>
        <div className="fields">
          {f("hireEntity")}
          {f("hireDept")}
          {f("hireSite")}
          {f("hireJob")}
          {f("vacancy")}
          {f("hours", "number")}
        </div>
        <h3>Pre-hire checks</h3>
        <div className="linked">
          {[0, 5, 2, 3, 4].map((i) => {
            const fault = checks.find((x) => x.tab === i && !x.ok);
            return (
              <button key={i} onClick={() => switchTo(i)}>
                {fault ? <TriangleAlert /> : <CheckCircle2 />}
                <div>
                  <b>{tabs[i]}</b>
                  <p>
                    {fault
                      ? fault.hint
                      : [
                          "Employment references match",
                          "Validated vacancy",
                          "HR operator · " +
                            access(c, "HR operator", "Peer", "Hire action"),
                          "Hours · " + rule(c).result,
                          chain.join(" → "),
                        ][[0, 5, 2, 3, 4].indexOf(i)]}
                  </p>
                </div>
                <ChevronRight className="ml-auto" />
              </button>
            );
          })}
        </div>
        {checks
          .filter((x) => x.tab === 6 && !x.ok)
          .map((x) => (
            <Feedback key={x.name} ok={false}>
              {x.hint}
            </Feedback>
          ))}
        {approved ? (
          <Feedback ok>
            Both approvers signed off. Priya’s employee record is complete and
            P-104 is occupied.
          </Feedback>
        ) : submitted ? (
          <div className="inset stack">
            <b>Awaiting approval from {chain[current]}</b>
            <div className="flex gap-3">
              <button
                className="secondary"
                onClick={() => set("approvals", "Rejected")}
              >
                Reject
              </button>
              <button
                className="primary"
                disabled={!ready}
                onClick={() =>
                  current
                    ? update({
                        approvals: "Approved",
                        incumbent: c.code + " · " + c.name + " · " + c.hireDate,
                      })
                    : set("approvals", "Second")
                }
              >
                Approve as {chain[current]}
              </button>
            </div>
          </div>
        ) : (
          <>
            {c.approvals === "Rejected" && (
              <Feedback ok={false}>
                Request returned. Check your draft and submit again.
              </Feedback>
            )}
            <button
              className="primary"
              disabled={!ready}
              onClick={() => set("approvals", "First")}
            >
              Submit for approval <ArrowRight size={18} />
            </button>
          </>
        )}
      </>
    );
  }
  if (t === 7) {
    const { rows, current, errors } = timeline(c);
    const description = (r: typeof current) =>
      r
        ? r.job + " · " + r.site + " · ₹" + r.amount + " · " + r.status
        : "No active record for this date";
    return (
      <>
        <h3>Sam Roy · NC102</h3>
        <div className="fields">
          {f("state")}
          {f("operation")}
          {f("reason")}
          {f("insert")}
          {f("changeDate", "date")}
          {c.operation === "Promotion"
            ? f("emp")
            : c.operation === "Transfer"
              ? f("site")
              : c.operation === "Salary change"
                ? f("amount", "number")
                : null}
        </div>
        <div className="inset stack">
          <h3>Effective-dated preview</h3>
          <div className="timeline">
            {rows.map((r) => (
              <button
                key={r.date}
                className={r === current ? "selected" : ""}
                onClick={() => set("asof", r.date)}
              >
                <strong>{r.date}</strong>
                <span>{description(r)}</span>
              </button>
            ))}
          </div>
          {f("asof", "date")}
          <div className="samples">
            {["2027-06-30", "2027-07-01"].map((d) => (
              <button key={d} onClick={() => set("asof", d)}>
                {d}
              </button>
            ))}
          </div>
          <b aria-live="polite">{description(current)}</b>
        </div>
        {errors.map((e) => (
          <Feedback ok={false} key={e}>
            {e}
          </Feedback>
        ))}
        {c.insert === "Correct" && (
          <Feedback ok={false}>
            Correction changes the January row itself. Choose Insert to preserve
            Sam’s earlier history.
          </Feedback>
        )}
        <button
          className="secondary"
          disabled={!!errors.length}
          onClick={() =>
            saveLog(
              "historyLog",
              rows.map((r) => r.date + " · " + description(r)).join(" / "),
            )
          }
        >
          Save timeline snapshot
        </button>
        {c.historyLog && <p>Last saved · {c.historyLog}</p>}
      </>
    );
  }
  if (t === 8) {
    const errors = importErrors(c);
    return (
      <>
        {group(tabKeys[8])}
        <p>
          Use fictional records only. Enter four plain columns. ID is N plus
          three digits, department is HR or ENG, and the start must be
          2027-01-01 or later.
        </p>
        <label className="field">
          CSV editor
          <textarea
            value={c.csvText}
            wrap="off"
            spellCheck={false}
            onChange={(e) => set("csvText", e.target.value)}
            maxLength={5000}
          />
        </label>
        <div className="flex flex-wrap gap-4">
          <button className="textbtn" onClick={() => set("csvText", sample)}>
            Load valid sample
          </button>
          <button
            className="textbtn"
            onClick={() => set("csvText", initial().csvText)}
          >
            Introduce errors
          </button>
        </div>
        {errors.length ? (
          <Feedback ok={false}>
            {errors.map((e, i) => (
              <p key={i}>{e}</p>
            ))}
          </Feedback>
        ) : (
          <Feedback ok>
            {c.csvText.trim().split("\n").length - 1} valid rows found.
          </Feedback>
        )}
        {errors.some((e) => e.includes("Foundation")) && goLink(0)}
        <button
          className="secondary"
          disabled={!ready}
          onClick={() => saveLog("imported", c.csvText)}
        >
          Import validated rows
        </button>
        {c.imported && (
          <div className="tablewrap">
            <table>
              <caption>Last imported records</caption>
              <tbody>
                {c.imported.split("\n").map((line, i) => (
                  <tr key={i}>
                    {line.split(",").map((v, j) => (
                      <td key={j}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </>
    );
  }
  const all = workbookKeys(m),
    sections = levels
      .map((_, i) => i)
      .filter((i) => all.some((k) => byId[k].n === i));
  return (
    <>
      {m < 0 && (
        <label className="field">
          Workbook section
          <select value={unit} onChange={(e) => selectUnit(+e.target.value)}>
            {sections.map((i) => (
              <option key={i} value={i}>
                {levels[i][0]}
              </option>
            ))}
          </select>
        </label>
      )}
      {all
        .filter((k) => m >= 0 || byId[k].n === unit)
        .map((k) => (
          <div className="inset" key={k}>
            <p className="mb-3">{byId[k].goal}</p>
            {f(k)}
          </div>
        ))}
    </>
  );
}

export function Studio({
  api,
  mission: m,
  tab,
}: {
  api: Api;
  mission: number;
  tab: number;
}) {
  if (m === 12) return <Practice api={api} mode="Panel" />;
  return <Workbench api={api} m={m} tab={tab} />;
}
function Workbench({ api, m, tab }: { api: Api; m: number; tab: number }) {
  const { g, save, go, toast } = api;
  const mission = m >= 0;
  const [t, pick] = useState(tab < 0 ? (mission ? missionTabs[m][0] : 0) : tab),
    [free, sandbox] = useState(false),
    [draft, edit] = useState(() => (mission ? seed(g.config, m) : g.config));
  const [report, show] = useState(false),
    [won, win] = useState(false),
    [reset, ask] = useState(false),
    [seconds, tick] = useState(-1);
  const c = free || mission ? draft : g.config;
  const tests = validate(c, m, t),
    errors = tests.filter((r) => !r.ok);
  const update = (p: Values) => {
    const next = updateDraft(c, p);
    if (free || mission) edit(next);
    else save({ config: next });
  };
  function switchTo(i: number) {
    pick(i);
    show(false);
    requestAnimationFrame(() =>
      document.getElementById("workbench")?.scrollIntoView({ block: "start" }),
    );
  }
  useEffect(() => {
    if (seconds > 0 && !won) {
      const t = setTimeout(() => tick(seconds - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [seconds, won]);
  const verify = () => {
    if (!errors.length && mission) {
      const config = { ...c };
      if (m === 3 || m === 13)
        config.registry = c.badge + " · expires " + c.expiry;
      if ([10, 13, 14].includes(m)) config.imported = c.csvText;
      if ([4, 14].includes(m))
        config.historyLog = timeline(c)
          .rows.map((r) => r.date + " · " + r.job)
          .join(" / ");
      if (m !== 5 && m < 13)
        config.approvals = updateDraft(g.config, {
          ...config,
          approvals: g.config.approvals,
        }).approvals;
      save({
        config,
        won: unique(g.won, m),
        timed: g.timed || seconds > 0,
        level: m < 13 ? m : g.level,
      });
      win(true);
    } else show(true);
  };
  useEffect(() => {
    const active = document.querySelector(
      ".tooltabs .selected",
    ) as HTMLElement | null;
    if (active && active.parentElement)
      active.parentElement.scrollLeft = active.offsetLeft - 40;
  }, [t]);
  const Icon = icons[t];
  return (
    <>
      <div className="heading spread">
        <div>
          {mission && (
            <button className="textbtn mb-2" onClick={() => go("Challenges")}>
              <ArrowLeft size={17} />
              {m < 13 ? "Level " + pad(m + 1) + " boss" : "Capstone project"}
            </button>
          )}
          <h1>{mission ? missions[m] : "Configuration Studio"}</h1>
          <p>
            {mission
              ? objectives[m]
              : free
                ? "Sandbox edits are temporary. Your saved setup stays unchanged."
                : "Build and test NovaCorp’s HR system. Changes are saved in this browser."}
          </p>
        </div>
        {!mission ? (
          <button
            className={"shrink-0 " + (free ? "primary" : "secondary")}
            onClick={() => {
              edit({ ...g.config });
              sandbox(!free);
              show(false);
            }}
          >
            <FlaskConical size={18} />
            {free ? "Exit sandbox" : "Enter sandbox"}
          </button>
        ) : seconds < 0 ? (
          <button className="secondary shrink-0" onClick={() => tick(300)}>
            <Timer size={18} />
            Start 5 min timer
          </button>
        ) : (
          <b className="shrink-0">
            {seconds === 0
              ? "Time up · keep practicing"
              : seconds + "s remaining"}
          </b>
        )}
      </div>
      <div className="workbench" id="workbench">
        <aside className="panel tooltabs">
          <h3>Workbenches</h3>
          {tabs.map((title, i) => {
            const Tool = icons[i];
            return (
              <button
                key={title}
                className={i === t ? "selected" : ""}
                onClick={() => switchTo(i)}
                aria-current={i === t ? "page" : undefined}
              >
                <Tool />
                {title}
                {mission && missionTabs[m].includes(i) && (
                  <span aria-label="Mission workbench">•</span>
                )}
              </button>
            );
          })}
        </aside>
        <section className="panel box stack">
          <div className="spread">
            <h2 className="flex items-center gap-3">
              <Icon color="var(--green)" />
              {tabs[t]}
            </h2>
            <button
              className="iconbtn"
              aria-label="Reset workbench"
              onClick={() => ask(true)}
            >
              <RotateCcw size={17} />
            </button>
          </div>
          <p>{briefs[t]}</p>
          <div className="mobilecheck">
            <button className="primary" onClick={verify}>
              <Play size={16} />
              {mission ? "Test mission" : "Run tests"}
            </button>
          </div>
          <Lab
            key={t + String(free)}
            {...{ t, m, c, update, switchTo, toast }}
          />
          <div className="spread gap-3 flex-wrap">
            <button className="textbtn" onClick={() => ask(true)}>
              <RotateCcw size={16} />
              Reset workbench
            </button>
            <button className="primary" onClick={verify}>
              <Play size={16} />
              {mission ? "Test mission" : "Run tests"}
            </button>
          </div>
        </section>
        <aside className="stack inspector">
          <article className="panel box">
            <h3>{mission ? "Mission checks" : "Live checks"}</h3>
            <p>
              {tests.length - errors.length} of {tests.length} passing
            </p>
            <div className="bar">
              <div
                style={{
                  width:
                    ((tests.length - errors.length) / tests.length) * 100 + "%",
                }}
              />
            </div>
            <div className="checks">
              {[...errors, ...tests.filter((r) => r.ok)]
                .slice(0, 5)
                .map((r, i) => (
                  <button
                    onClick={() => (r.tab === t ? show(true) : switchTo(r.tab))}
                    key={i}
                  >
                    {r.ok ? <CheckCircle2 /> : <TriangleAlert />}
                    {r.name}
                  </button>
                ))}
            </div>
            <button className="primary w-full" onClick={verify}>
              <Play size={16} />
              {mission ? "Test mission" : "Run tests"}
            </button>
            <button className="textbtn mx-auto mt-2" onClick={() => show(true)}>
              See all checks
            </button>
          </article>
          <div className="panel box">
            <div className="flex items-center gap-3">
              <Avatar id={1} />
              <b>Asha’s tip</b>
            </div>
            <p>
              {mission
                ? "Tabs with a dot belong to this mission. Open a failed check for a repair hint. Your draft replaces the saved setup only after a successful test."
                : "Use the sandbox to break links and try repairs. Changes to a hire or its dependencies reopen the draft for approval."}
            </p>
          </div>
        </aside>
      </div>
      <p className="my-5 text-sm">{disclaimer}</p>
      {report && (
        <Modal
          title={
            errors.length
              ? errors.length + " checks need attention"
              : "All checks passed"
          }
          close={() => show(false)}
        >
          <div className="stack">
            <small>
              {tests.length - errors.length} of {tests.length} checks passed.{" "}
              {errors.length
                ? "Select a workbench to make a repair and test again."
                : "Your configuration meets the NovaCorp requirements."}
            </small>
            {errors.map((r, i) => (
              <Feedback key={i} ok={false}>
                <strong>{r.name}</strong>
                <p>{r.hint}</p>
                <button className="textbtn" onClick={() => switchTo(r.tab)}>
                  Open {tabs[r.tab]}
                  <ChevronRight size={16} />
                </button>
              </Feedback>
            ))}
            <details open={!errors.length}>
              <summary>Passing checks</summary>
              {tests
                .filter((x) => x.ok)
                .map((r, i) => (
                  <p key={i}>✓ {r.name}</p>
                ))}
            </details>
            {mission && !errors.length && (
              <Next
                onClick={() => {
                  show(false);
                  verify();
                }}
              >
                Complete mission
              </Next>
            )}
          </div>
        </Modal>
      )}
      {reset && (
        <Modal title={"Reset " + tabs[t] + "?"} close={() => ask(false)}>
          <p>
            Restore this workbench’s starting values. Related approvals may need
            to be repeated. Your XP is safe.
          </p>
          <div className="actions">
            <button className="secondary" onClick={() => ask(false)}>
              Cancel
            </button>
            <button
              className="primary"
              onClick={() => {
                const base = mission ? seed(g.config, m) : initial();
                const keys = [
                  ...(t === 9 ? workbookKeys(m) : tabKeys[t]),
                  ...resetKeys[t],
                ];
                update(Object.fromEntries(keys.map((k) => [k, base[k]])));
                ask(false);
              }}
            >
              Reset workbench
            </button>
          </div>
        </Modal>
      )}
      {won && (
        <Modal title="Mission complete" close={() => go("Challenges")}>
          <Trophy size={50} className="gold mb-4" />
          <h3>{missions[m]}</h3>
          <p className="mt-3">
            All {tests.length} checks passed. Your configuration is saved. This
            mission awards {m >= 13 ? 500 : 150} XP once.
          </p>
          <div className="actions">
            <button className="secondary" onClick={() => go("Challenges")}>
              All challenges
            </button>
            <Next
              onClick={() => {
                if (m < 12) save({ level: m + 1 });
                go("Quest map");
              }}
            >
              {m < 12 ? "Next level" : "Quest map"}
            </Next>
          </div>
        </Modal>
      )}
    </>
  );
}
