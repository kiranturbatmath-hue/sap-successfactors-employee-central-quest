import { byId, course, levels, lessons, ids } from "./course.ts";
export type Values = Record<string, string>;
export const tabs = [
  "Foundation Objects",
  "MDF objects",
  "Permissions",
  "Business rules",
  "Workflows",
  "Positions",
  "Hire Priya",
  "Job timeline",
  "Data import",
  "Workbook",
];
export const tabKeys = [
  ids(2),
  ["mdf", "generic", "definition", "data"],
  ids(6),
  ["base", "trigger", "defaulting", "logic", "validate", "derive"],
  ids(8),
  ids(9),
  ["hire", "event", "vacancy"],
  ["insert", "dated", "promotion"],
  ["template", "sequence", "load", "csv"],
  [],
];
export const tabFor = (id: string) => {
  const i = tabKeys.findIndex((t) => t.includes(id));
  return i < 0 ? 9 : i;
};
export const options: Record<string, string[]> = {
  hireEntity: ["NovaCorp India", "NovaCorp UK"],
  hireDept: ["Human Resources", "Engineering"],
  hireSite: ["Bengaluru", "Mumbai"],
  hireJob: ["HR Executive", "Software Engineer"],
  hireType: ["Permanent", "Temporary"],
  direction: ["Hiring manager", "HR manager", "Finance director"],
  route: ["Hiring manager", "HR manager", "Finance director"],
  approver: ["HR manager", "Hiring manager", "No second step"],
  field: ["View only", "Hidden", "Edit"],
  target: ["Direct reports", "All employees", "Self"],
  action: ["Approve", "Reject", "Escalate"],
  emp: ["HR Executive", "HR Lead", "HR Associate"],
  operation: [
    "Promotion",
    "Transfer",
    "Salary change",
    "Termination",
    "Rehire",
  ],
  state: ["Employed", "Inactive"],
  grade: ["G4", "G5", "G6"],
  site: ["Bengaluru", "Mumbai"],
  reason: ["Promotion", "Transfer", "Salary change", "Termination", "Rehire"],
  ruleElse: ["Block negative", "Allow negative"],
  reviewer: ["HR operator", "Line manager", "Employee"],
  subject: ["Direct report", "Peer", "Self"],
  viewField: ["Job details", "Salary", "Hire action"],
};
export const labels: Values = {
  hireEntity: "Employer",
  hireDept: "Assigned department",
  hireSite: "Work location",
  hireJob: "Job code",
  hireType: "Employment type",
  hireDate: "Start date",
  hours: "Weekly hours",
  limit: "Limit",
  badge: "Badge code",
  expiry: "Expiry date",
  operation: "Employee action",
  reason: "Action reason",
  emp: "New job",
  state: "Initial status",
  site: "New site",
  amount: "Monthly base (INR)",
  ruleElse: "ELSE IF hours < 0",
  name: "Employee name",
  code: "Employee ID",
  reviewer: "Test as",
  subject: "Target worker",
  viewField: "Requested access",
  approvals: "Approval log",
  asof: "View as of",
  changeDate: "Effective date",
};
export const csvHeader = "id,name,department,start";
export const sample =
  csvHeader + "\nN201,Ari Patel,HR,2027-03-01\nN202,Lila Rao,ENG,2027-04-01";
export function defaults(): Values {
  return {
    ...Object.fromEntries(lessons.map((l) => [l.id, l.good])),
    hours: "40",
    limit: "40",
    badge: "BADGE-01",
    expiry: "2028-01-01",
    ruleElse: "Block negative",
    name: "Priya Sharma",
    code: "NC104",
    hireDate: "2027-01-01",
    hireType: "Permanent",
    hireEntity: "NovaCorp India",
    hireDept: "Human Resources",
    hireSite: "Bengaluru",
    hireJob: "HR Executive",
    approvals: "",
    reviewer: "Line manager",
    subject: "Peer",
    viewField: "Job details",
    operation: "Promotion",
    reason: "Promotion",
    state: "Employed",
    emp: "HR Lead",
    amount: "65000",
    site: "Mumbai",
    asof: "2027-07-01",
    changeDate: "2027-07-01",
    csvText: sample,
    positionCode: "P-104",
    incumbent: "",
    registry: "",
    imported: "",
    historyLog: "",
  };
}
export function initial(): Values {
  return {
    ...defaults(),
    assoc: "Product Design",
    field: "Hidden",
    target: "All employees",
    trigger: "Unassigned",
    route: "Finance director",
    insert: "Correct",
    name: "",
    code: "",
    hireDate: "",
    hireEntity: "",
    hireDept: "",
    hireSite: "",
    hireJob: "",
    hireType: "",
    vacancy: "",
    event: "",
    csvText: sample.replace(",HR,", ",HRS,").replace("N202", "N201"),
  };
}
export const validDate = (s: string) =>
  /^\d{4}-\d\d-\d\d$/.test(s) &&
  Number.isFinite(Date.parse(s)) &&
  new Date(s).toISOString().slice(0, 10) === s;
export function access(
  c: Values,
  actor = c.reviewer,
  who = c.subject,
  field = c.viewField,
) {
  if (field === "Hire action")
    return (actor === "HR operator" || c.granted === "All employees") &&
      c.rbp === "Allow hire"
      ? "Create"
      : "Denied";
  if (actor === "HR operator")
    return field === "Salary"
      ? c.field === "Hidden"
        ? "Denied"
        : c.field
      : "Edit";
  if (actor === "Employee")
    return who === "Self" && field === "Job details" ? "View only" : "Denied";
  return c.audit === "Leave active" ||
    (field === "Job details" &&
      (c.target === "All employees" ||
        (c.target === "Direct reports"
          ? who === "Direct report"
          : who === "Self")))
    ? "View only"
    : "Denied";
}
export function rule(c: Values, raw = c.hours) {
  const value =
    raw === "" || c.defaulting === "Always overwrite" ? 40 : Number(raw);
  if (!Number.isFinite(value) || c.limit === "" || !Number.isFinite(+c.limit))
    return { value, branch: "Invalid input", result: "Blocked" };
  if (c.trigger !== "onSave" || c.base !== "Job Information")
    return {
      value,
      branch: "No matching trigger or context",
      result: "Skipped",
    };
  if (c.logic === "Greater than" ? value > +c.limit : value >= +c.limit)
    return {
      value,
      branch: "IF over limit",
      result: c.validate === "Block save" ? "Blocked" : "Warning",
    };
  if (value < 0)
    return {
      value,
      branch: "ELSE IF negative",
      result: c.ruleElse === "Block negative" ? "Blocked" : "Allowed",
    };
  return { value, branch: "ELSE within range", result: "Allowed" };
}
export function route(c: Values, event = "Hire") {
  if (c.workflow !== event) return [];
  return [
    c.route,
    ...(c.approver === "No second step" ? [] : [c.approver]),
  ].map((v) =>
    v === "HR manager"
      ? c.dynamic === "By work site"
        ? (c.hireSite || c.location) === "Bengaluru"
          ? "Maya · HR manager"
          : "Nita · HR manager"
        : "Former manager"
      : v === "Hiring manager"
        ? "Dev · Hiring manager"
        : "Omar · Finance director",
  );
}
export function importErrors(c: Values) {
  const rows = c.csvText.trim().split(/\r?\n/),
    errors: string[] = [],
    seen = new Set();
  if (rows.shift()?.trim() !== csvHeader)
    errors.push("Use the header " + csvHeader + ".");
  if (!rows.length) errors.push("Add a data row below the header.");
  rows.forEach((line, i) => {
    const cols = line.split(",").map((s) => s.trim()),
      [id, name, dept, date] = cols;
    const err = (s: string) => errors.push("Row " + (i + 2) + " · " + s);
    if (cols.length !== 4)
      err("Use four comma-separated values without embedded commas.");
    if (!/^N\d{3}$/.test(id)) err("ID must be N followed by three digits.");
    if (seen.has(id)) err("Duplicate ID " + id + ". Assign a unique ID.");
    seen.add(id);
    if (!name) err("Enter a fictional name.");
    if (!["HR", "ENG"].includes(dept))
      err("Unknown department. Use HR or ENG.");
    if (
      dept === "HR" &&
      (c.assoc !== c.division || c.dept !== "Human Resources")
    )
      err(
        "HR is unavailable. Restore the HR department and division link in Foundation Objects.",
      );
    if (!validDate(date) || date < "2027-01-01")
      err("Use a real YYYY-MM-DD date on or after 2027-01-01.");
  });
  return errors;
}
export function timeline(c: Values) {
  const original = {
    date: "2027-01-01",
    job: "HR Executive",
    site: "Bengaluru",
    amount: 50000,
    status: c.state,
  };
  const changed = {
    ...original,
    date: c.insert === "Correct" ? original.date : c.changeDate,
  };
  if (c.operation === "Promotion") changed.job = c.emp;
  if (c.operation === "Transfer") changed.site = c.site;
  if (c.operation === "Salary change") changed.amount = +c.amount;
  if (c.operation === "Termination") changed.status = "Inactive";
  if (c.operation === "Rehire") changed.status = "Employed";
  const errors = [];
  if (!validDate(c.changeDate) || c.changeDate <= original.date)
    errors.push("Use a proposed change date after 1 January 2027.");
  if (c.operation !== c.reason)
    errors.push("The action reason must match the employee action.");
  if ((c.operation === "Rehire") !== (c.state === "Inactive"))
    errors.push(
      "Rehire requires an inactive worker. Other actions require an employed worker.",
    );
  if (c.operation === "Promotion" && c.emp !== "HR Lead")
    errors.push("The approved promotion is to HR Lead.");
  if (c.operation === "Transfer" && c.site === original.site)
    errors.push("Choose a different site.");
  if (
    c.operation === "Salary change" &&
    (!(changed.amount > 0) || changed.amount === original.amount)
  )
    errors.push("Set a positive, changed salary.");
  const rows = errors.length
    ? [original]
    : c.insert === "Correct"
      ? [changed]
      : [original, changed];
  return { rows, errors, current: rows.filter((r) => r.date <= c.asof).at(-1) };
}
export type Check = { name: string; ok: boolean; hint: string; tab: number };
export const check = (
  name: string,
  ok: boolean,
  hint: string,
  tab: number,
): Check => ({ name, ok, hint, tab });
export function fields(c: Values, keys: string[]): Check[] {
  return keys.map((id) => {
    const l = byId[id];
    return check(
      l.label,
      c[id] === l.good,
      l.fail + " Choose “" + l.good + "”.",
      tabFor(id),
    );
  });
}
export const hireKeys = [
  "entity",
  "dept",
  "location",
  "job",
  "assoc",
  "division",
  "cost",
  "grade",
  "unit",
  "seat",
  "parent",
  "vacancy",
  "sync",
  "granted",
  "rbp",
  "target",
  "audit",
  "field",
  "hire",
  "event",
  "base",
  "trigger",
  "validate",
  "defaulting",
  "logic",
  "route",
  "approver",
  "workflow",
  "dynamic",
];
export function run(c: Values, t: number): Check[] {
  const test = (name: string, ok: boolean, hint: string) =>
    check(name, ok, hint, t);
  const group = (extra: Check[] = []) => [...fields(c, tabKeys[t]), ...extra];
  switch (t) {
    case 0:
      return group([
        test(
          "Department offered",
          c.assoc === c.division,
          "Connect HR to the selected division.",
        ),
      ]);
    case 1:
      return group([
        test(
          "Badge record",
          /^BADGE-\d{2}$/.test(c.badge) &&
            validDate(c.expiry) &&
            c.expiry > "2027-01-01",
          "Use BADGE-01 format and a valid expiry after 1 January 2027.",
        ),
      ]);
    case 2:
      return group([
        test(
          "Direct report visible",
          access(c, "Line manager", "Direct report", "Job details") ===
            "View only",
          "Grant managers access to direct reports.",
        ),
        test(
          "Peer hidden",
          access(c, "Line manager", "Peer", "Job details") === "Denied",
          "Remove additional grants and narrow the target.",
        ),
        test(
          "Hiring restricted",
          access(c, "Employee", "Self", "Hire action") === "Denied" &&
            access(c, "HR operator", "Peer", "Hire action") === "Create",
          "Only HR operators may hire.",
        ),
      ]);
    case 3:
      return group(
        [-1, 0, 24, 39, 40, 41]
          .map((hours) => {
            const r = rule(c, String(hours)),
              expected = hours < 0 || hours > 40 ? "Blocked" : "Allowed";
            return test(
              hours + " h → " + expected,
              r.result === expected && r.value === hours,
              "Observed " +
                r.result +
                " at " +
                r.value +
                " h. Keep supplied values, use > 40 and block negative hours.",
            );
          })
          .concat(
            test("Threshold", c.limit === "40", "Use the 40 hour limit."),
          ),
      );
    case 4:
      return group([
        test(
          "Resolved hire route",
          route(c).join("|") === "Dev · Hiring manager|Maya · HR manager",
          "Route hires to the hiring manager, then site HR. Verify the Bengaluru location in Hire Priya or Foundation Objects.",
        ),
      ]);
    case 5:
      return group([
        test(
          "Position code",
          c.positionCode === "P-104",
          "The approved vacancy code is P-104.",
        ),
        test(
          "Assignment valid",
          c.assoc === c.division &&
            c.job === "HR Executive" &&
            c.dept === "Human Resources",
          "Fix the department, reporting division or job in Foundation Objects.",
        ),
      ]);
    case 6:
      return [
        ...fields(c, hireKeys),
        test(
          "Worker and ID",
          c.name.trim() === "Priya Sharma" && c.code === "NC104",
          "Enter Priya Sharma and ID NC104.",
        ),
        test(
          "Employment terms",
          c.hireDate === "2027-01-01" && c.hireType === "Permanent",
          "Choose permanent employment starting 1 January 2027.",
        ),
        test(
          "Job matches seat",
          c.hireEntity === c.entity &&
            c.hireDept === c.dept &&
            c.hireSite === c.location &&
            c.hireJob === c.job &&
            c.positionCode === c.vacancy,
          "Match employer, department, location, job code and position to the configured vacancy P-104.",
        ),
        test(
          "Hours validated",
          rule(c).result === "Allowed" &&
            rule(c).value === 40 &&
            c.limit === "40" &&
            c.ruleElse === "Block negative",
          "Test the rule with 40 hours and a 40 hour limit. Block negative hours in Business rules.",
        ),
        test(
          "Approval path",
          route(c).at(-1) === "Maya · HR manager",
          "Check hire routing and work location.",
        ),
      ];
    case 7:
      return [
        ...fields(c, ["insert"]),
        test(
          "Future promotion",
          !timeline(c).errors.length &&
            c.operation === "Promotion" &&
            c.changeDate === "2027-07-01" &&
            timeline(c).rows.length === 2,
          "Insert the HR Lead promotion for employed Sam on 1 July 2027. " +
            timeline(c).errors.join(" "),
        ),
      ];
    case 8:
      return group(
        importErrors(c)
          .map((e) => test("CSV validation", false, e))
          .concat(
            test(
              "Source rows",
              c.csvText.trim().split("\n").length >= 3,
              "Provide two or more valid data rows.",
            ),
          ),
      );
    default:
      return fields(
        c,
        lessons.map((l) => l.id).filter((id) => tabFor(id) === 9),
      );
  }
}
export const missions = [
  ...levels.map((l) => l[2]),
  "NovaCorp goes live",
  "The regional rollout",
];
export const objectives = [
  "Replace the spreadsheet process with a connected cloud HR design. Review all seven decisions.",
  "Keep restricted setup with an authorized partner, test safely and restore the administrator’s tools.",
  "Connect Corporate Services to People Operations and Human Resources. Use NovaCorp India, Bengaluru, CC-410, HR Executive and G4.",
  "Build an MDF badge registry with a unique key and date field. Create BADGE-01 with a future expiry.",
  "Promote Sam to HR Lead from 1 July 2027 without changing the January record.",
  "Hire Priya Sharma as HR Executive in Bengaluru. Verify the linked position, hours, access and approvals.",
  "HR operators can hire and read salary without editing. Managers see direct reports only. Remove extra grants.",
  "On saving Job Information, block hours outside 0–40 inclusive. Default only blank values and derive the site from location.",
  "For hires, route to the hiring manager and then site HR in Bengaluru. Return errors and escalate overdue requests.",
  "Create active single seat P-104 under P-100 for HR. Synchronize its department to the employee and show vacancies.",
  "Use a current template, load reference data first, keep history and validate at least two distinct employees.",
  "Investigate the incident, capture requirements, compare standard features and verify release readiness.",
  "Answer the panel’s five cases and compare your reasoning with the model responses.",
  "Prepare the structure, badge, position, permissions, rules and approvals. Complete Priya’s hire and validate the import.",
  "Reopen the implementation for a regional rollout. Fix the broken dependencies, preserve Sam’s history, verify the hire and pass the launch review.",
];
export const missionTabs = [
  [9],
  [9],
  [0],
  [1],
  [7],
  [6, 0, 5, 2, 3, 4],
  [2],
  [3],
  [4],
  [5],
  [8],
  [9],
  [9],
  [0, 1, 2, 3, 4, 5, 6, 8],
  [0, 2, 3, 4, 5, 6, 7, 8, 9],
];
export function workbookKeys(m: number) {
  return m === 14
    ? ids(11)
    : m >= 0
      ? ids(m).filter((id) => tabFor(id) === 9)
      : lessons.map((l) => l.id).filter((id) => tabFor(id) === 9);
}
export function validate(c: Values, m: number, t: number): Check[] {
  const all = (m < 0 ? [t] : missionTabs[m]).flatMap((i) =>
    i === 9 ? fields(c, workbookKeys(m)) : run(c, i),
  );
  if (m === 3)
    all.push(
      check(
        "Requested badge",
        c.badge === "BADGE-01",
        "Use code BADGE-01 for this assignment.",
        1,
      ),
    );
  if (m === 5 || m >= 13)
    all.push(
      check(
        "Hiring decisions",
        c.approvals === "Approved",
        "In Hire Priya, submit the validated record and approve both steps.",
        6,
      ),
    );
  return all.filter(
    (r, i) =>
      all.findIndex((a) => a.name === r.name && a.hint === r.hint) === i,
  );
}
// A new draft needs fresh sign-off. Keep the last approved simulation snapshot
// visible until a replacement is approved or the hire workbench is reset.
export function updateDraft(c: Values, p: Values) {
  const linked = [
    "name",
    "code",
    "hireDate",
    "hireEntity",
    "hireDept",
    "hireJob",
    "hireSite",
    "hireType",
    "hours",
    "positionCode",
    "limit",
    "ruleElse",
    ...tabKeys[6],
    ...tabKeys[0],
    ...tabKeys[2],
    ...tabKeys[3],
    ...tabKeys[4],
    ...tabKeys[5],
  ];
  const next = { ...c, ...p };
  if (linked.some((k) => k in p && p[k] !== c[k])) next.approvals = "";
  return next;
}
export function seed(c: Values, m: number): Values {
  const copy = { ...c };
  const faults = [
    "erp ec",
    "prov instance",
    "assoc division",
    "definition generic",
    "insert",
    "event",
    "target field",
    "trigger validate",
    "route dynamic",
    "parent seat",
    "sequence",
    "sit ticket",
    "scenario",
    "assoc field trigger",
    "audit logic route insert launch",
  ];
  for (const id of faults[m].split(" ")) copy[id] = byId[id].bad;
  if (m === 10 || m === 14) copy.csvText = initial().csvText;
  if ([5, 13, 14].includes(m))
    Object.assign(copy, { approvals: "", incumbent: "" });
  if (m === 4 || m === 14)
    Object.assign(copy, {
      operation: "Promotion",
      changeDate: "2027-06-01",
      dated: "2027-06-01",
    });
  return copy;
}
export type Game = {
  config: Values;
  done: string[];
  won: number[];
  miss: string[];
  reviewed: string[];
  last: string;
  stage: number;
  level: number;
  dark: boolean;
  timed: boolean;
  avatar: number;
  answers: Values;
};
export function fresh(): Game {
  return {
    config: initial(),
    done: [],
    won: [],
    miss: [],
    reviewed: [],
    last: "",
    stage: 0,
    level: 0,
    dark: false,
    timed: false,
    avatar: 0,
    answers: {},
  };
}
export function restore(raw: string | null): Game {
  try {
    if (!raw) return fresh();
    const v = JSON.parse(raw),
      g = fresh();
    if (
      !Array.isArray(v.done) ||
      !Array.isArray(v.won) ||
      !Array.isArray(v.miss) ||
      !Array.isArray(v.reviewed) ||
      !v.config ||
      !course[v.level] ||
      !Number.isInteger(v.level) ||
      (v.last && !byId[v.last])
    )
      return g;
    if (
      !Array.isArray(v.done) ||
      typeof v.config !== "object" ||
      Object.values(v.config).some((x) => typeof x !== "string") ||
      !Number.isInteger(v.stage) ||
      !Number.isInteger(v.avatar) ||
      v.avatar < 0 ||
      v.avatar > 3
    )
      return g;
    const valid = (arr: string[]) => [
      ...new Set(arr.filter((id) => Object.hasOwn(byId, id))),
    ];
    if (v.last && !Object.hasOwn(byId, v.last)) return g;
    return {
      ...g,
      ...v,
      miss: valid(v.miss),
      reviewed: valid(v.reviewed),
      config: { ...g.config, ...v.config },
      stage: Math.min(4, Math.max(0, v.stage || 0)),
      done: valid(v.done),
      won: [
        ...new Set<number>(
          v.won.filter((i: number) => Number.isInteger(i) && missions[i]),
        ),
      ],
    };
  } catch {
    return fresh();
  }
}
export const unique = <T>(a: T[], v: T) => [...new Set([...a, v])];
export const xp = (g: Game) =>
  g.done.length * 50 +
  g.won.reduce((a, m) => a + (m >= 13 ? 500 : 150), 0) +
  g.reviewed.length * 10;
export const complete = (g: Game, i: number) =>
  g.won.includes(i) && course[i].every((l) => g.done.includes(l.id));
export const rankAt = (g: Game) =>
  [0, 150, 750, 2000, 4000, 6500].filter((x) => xp(g) >= x).length - 1;
export const badges = (g: Game): [string, string, boolean][] => [
  ["First steps", "Finish a lesson", !!g.done.length],
  ["Problem solver", "Pass a boss mission", g.won.some((i) => i < 13)],
  ["Second wind", "Resolve a revision case", !!g.reviewed.length],
  ["People partner", "Complete Priya’s first day", g.won.includes(5)],
  ["Rule maker", "Fix the silent rule", g.won.includes(7)],
  [
    "Trailblazer",
    "Finish all thirteen levels",
    levels.every((_, i) => complete(g, i)),
  ],
  [
    "Architect",
    "Complete both capstones",
    g.won.includes(13) && g.won.includes(14),
  ],
  ["Against the clock", "Pass a timed case", g.timed],
];
