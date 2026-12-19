import { useState } from "react";
import { Bar, Flow, Field } from "./ui";
import { byId, type Lesson } from "./course";
import {
  access,
  route,
  rule,
  timeline,
  importErrors,
  type Values,
} from "./engine";
import { CheckCircle2, TriangleAlert } from "lucide-react";

export function Experiment({
  l,
  c,
  set,
}: {
  l: Lesson;
  c: Values;
  set: (k: string, v: string) => void;
}) {
  const good = c[l.id] === l.good;
  const [num, slide] = useState(3);
  const [pick, choose] = useState(0);
  const selector = (label: string, choices: string[]) => (
    <label className="field">
      {label}
      <select value={pick} onChange={(e) => choose(Number(e.target.value))}>
        {choices.map((v, i) => (
          <option key={i} value={i}>
            {v}
          </option>
        ))}
      </select>
    </label>
  );
  const slider = (title: string) => (
    <label className="field">
      {title} · {num}
      <input
        type="range"
        min="1"
        max="10"
        value={num}
        onChange={(e) => slide(+e.target.value)}
      />
    </label>
  );
  const field = (id: string, type?: string) => (
    <Field {...{ id, c, set, type }} />
  );
  const answer = (value: string | number, title: string) => (
    <div className="output">
      <small>{title}</small>
      <b>{value}</b>
    </div>
  );
  const trace = (nodes: string[]) => <Flow nodes={nodes} />;
  const check = (v: boolean, title: string) => (
    <p className="flex items-center gap-2">
      {v ? (
        <CheckCircle2 size={18} color="var(--green)" />
      ) : (
        <TriangleAlert size={18} color="#c47c09" />
      )}
      {title}
    </p>
  );
  const related: Record<string, string[]> = {
    erp: ["Purchase orders", "Payments matched", "Unmatched payments"],
    hris: ["Staff profiles", "Development plans available", "Missing plans"],
    cloud: [
      "Subscribed applications",
      "Hosted by provider",
      "Incorrectly assigned to HR",
    ],
    suite: [
      "Job applicants",
      "Tracked in candidate pipeline",
      "Missing applications",
    ],
    ec: [
      "Changed employees",
      "Shared department records",
      "Conflicting records",
    ],
    life: ["Team moves", "Transfers on file", "Duplicate hires"],
    consult: [
      "Requests received",
      "Scoped requirements",
      "Unclear requirements",
    ],
  };
  if (l.n === 0) {
    const [label, ok, bad] = related[l.id];
    return (
      <div className="inset stack">
        {slider(label)}
        <div className="metrics">
          {answer(good ? num : 0, ok)}
          {answer(good ? 0 : num, bad)}
        </div>
        <div>
          <small>
            {good ? "All cases handled" : "Cases unresolved"} ·{" "}
            {good ? "100%" : "0%"}
          </small>
          <Bar pct={good ? 100 : 0} />
        </div>
        <small>
          Illustrative batch · Each item follows the same policy. Change the
          setting above and compare the counts.
        </small>
      </div>
    );
  }
  if (l.n === 1) {
    const usable = good && pick === 0;
    return (
      <div className="inset stack">
        {selector("Access check", [
          "Authorized specialist",
          "Missing role grant",
        ])}
        {trace([
          c[l.id],
          pick ? "Access denied" : "Authorized",
          usable ? "Setup ready" : "Action needed",
        ])}
        {pick === 1 && (
          <p>
            The required role is missing. Even a correct tool choice needs
            authorized access.
          </p>
        )}
      </div>
    );
  }
  if (l.n === 2) {
    return (
      <div className="inset stack">
        {slider("New positions using this structure")}
        {trace([
          c.entity,
          c.unit,
          c.division,
          c.assoc === c.division ? c.dept : "Filtered out",
        ])}
        <div className="metrics">
          {answer(c.location, "Location")}
          {answer(c.cost, "Cost Center")}
          {answer(c.job + " · " + c.grade, "Job and grade")}
        </div>
        {check(
          good && c.assoc === c.division,
          good && c.assoc === c.division
            ? num + " assignments pass the link and lesson checks."
            : num +
                " assignments need review. Check the field and division link.",
        )}
        {l.id !== "assoc" && c.division !== c.assoc && field("assoc")}
      </div>
    );
  }
  if (l.n === 3) {
    const badge = ["mdf", "generic", "definition", "data"].includes(l.id);
    return (
      <div className="inset stack">
        {selector(
          "Test input",
          badge
            ? ["2028-10-01", "Expiry entered as “soon”"]
            : ["Supported field", "Field unsupported in this model"],
        )}
        {trace([
          c[l.id],
          badge ? "Badge expiry" : "Field definition",
          !good ? "Wrong design" : pick ? "Input rejected" : "Input accepted",
        ])}
        <p>
          {pick
            ? badge
              ? "Free-form wording cannot be parsed as a date by this test."
              : "Confirm support in the current release before changing a field."
            : "Try the second input to check an exception."}
        </p>
      </div>
    );
  }
  if (l.n === 4 || l.n === 5) {
    if (
      [
        "history",
        "dated",
        "insert",
        "promotion",
        "transfer",
        "salary",
        "termination",
        "rehire",
      ].includes(l.id)
    ) {
      const operation =
        (
          {
            transfer: "Transfer",
            salary: "Salary change",
            termination: "Termination",
            rehire: "Rehire",
          } as Values
        )[l.id] || "Promotion";
      const asof =
        l.id === "history"
          ? c.history
          : pick === 0
            ? "2027-06-30"
            : "2027-07-01";
      const model = timeline({
        ...c,
        operation,
        reason: operation,
        state: l.id === "rehire" ? "Inactive" : "Employed",
        insert: l.id === "insert" ? c.insert : "Insert",
        emp: "HR Lead",
        site: "Mumbai",
        amount: "65000",
        changeDate: l.id === "dated" ? c.dated : "2027-07-01",
        asof,
      });
      const current = model.current!;
      return (
        <div className="inset stack">
          {l.id !== "history" &&
            selector("Preview as of", ["30 June 2027", "1 July 2027"])}
          {trace(
            model.rows.map(
              (r) =>
                r.date +
                " · " +
                r.job +
                " · " +
                r.site +
                " · ₹" +
                r.amount +
                " · " +
                r.status,
            ),
          )}
          {answer(
            current.job +
              " · " +
              current.site +
              " · ₹" +
              current.amount +
              " · " +
              current.status,
            "Sam’s " + operation.toLowerCase() + " timeline · " + asof,
          )}
          <small>
            Reference timeline for comparison. Your policy choice is checked
            separately.
          </small>
        </div>
      );
    }
    return (
      <div className="inset stack">
        {selector("Test employee", ["Sam Roy · NC102", "Priya Sharma · NC104"])}
        {trace([
          pick ? "Priya Sharma" : "Sam Roy",
          c[l.id],
          good ? "Record linked" : "Needs correction",
        ])}
      </div>
    );
  }
  if (l.n === 6)
    return (
      <div className="inset stack">
        <div className="fields">
          {field("subject")}
          {field("viewField")}
        </div>
        <div className="metrics">
          {["HR operator", "Line manager", "Employee"].map((actor) => (
            <div key={actor}>{answer(access(c, actor), actor)}</div>
          ))}
        </div>
        <small>
          Effective access combines the active role and target grants. Try a
          peer and a direct report.
        </small>
      </div>
    );
  if (l.n === 7) {
    const run = rule(c);
    return (
      <div className="inset stack">
        <div className="fields">
          {field("hours", "number")}
          {l.id !== "trigger" && field("trigger")}
        </div>
        {trace([run.value + " hours", run.branch, run.result])}
        {l.id === "derive" &&
          answer(
            good
              ? c.location === "Bengaluru"
                ? "BLR"
                : "BOM"
              : "No reliable match",
            "Site lookup",
          )}
        <small>
          Blank hours default to 40 in this case. Test 39, 40 and 41 with onSave
          assigned.
        </small>
      </div>
    );
  }
  if (l.n === 8) {
    const reviewers = route(c, pick ? "Promotion" : "Hire");
    return (
      <div className="inset stack">
        {selector("Transaction", ["Hire", "Promotion"])}
        {trace([
          pick ? "Promotion" : "Hire",
          ...(reviewers.length ? reviewers : ["No approval triggered"]),
        ])}
        {answer(
          l.id === "decision"
            ? c.decision
            : l.id === "escalation"
              ? c.escalation
              : reviewers.length,
          l.id === "decision"
            ? "Invalid submission"
            : l.id === "escalation"
              ? "Overdue request"
              : "Approval steps",
        )}
      </div>
    );
  }
  if (l.n === 9)
    return (
      <div className="inset stack">
        {selector("Staffing forecast", [
          "No incumbent",
          "Assign one incumbent",
        ])}
        {trace([
          c.parent,
          c.positionCode,
          c.seat === "Active" ? (pick ? "Filled" : "Vacant") : "Unavailable",
        ])}
        {answer(
          c.sync === byId.sync.good ? c.dept : "No mapping",
          "Department propagated to job",
        )}
      </div>
    );
  if (l.n === 10 && ["csv", "template", "load", "sequence"].includes(l.id)) {
    const errors = importErrors(c);
    return (
      <div className="inset stack">
        <label className="field">
          Mini import · use HR or ENG and unique N123-style IDs
          <textarea
            value={c.csvText}
            onChange={(e) => set("csvText", e.target.value)}
          />
        </label>
        {errors.map((e, i) => (
          <p key={i}>{e}</p>
        ))}
        {check(
          !errors.length && good,
          errors.length || !good
            ? "Resolve all row and setup checks."
            : "Ready for a trial load.",
        )}
        <small>
          If HR is unavailable, repair the division link in Studio first.
        </small>
      </div>
    );
  }
  return (
    <div className="inset stack">
      {selector("Review stage", ["Draft decision", "Submit for review"])}
      {trace([
        l.label,
        c[l.id],
        pick ? (good ? "Review passed" : "Returned for repair") : "Draft",
      ])}
      {pick === 1 && <p>{good ? l.pass : l.fail}</p>}
    </div>
  );
}
