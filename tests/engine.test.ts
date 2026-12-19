import test from "node:test";
import assert from "node:assert/strict";
import { alternative } from "../src/cases.ts";
import { levels, course, lessons, byId, ref } from "../src/course.ts";
import {
  updateDraft,
  defaults,
  initial,
  fresh,
  access,
  rule,
  route,
  validate,
  run,
  timeline,
  validDate,
  importErrors,
  seed,
  xp,
  rankAt,
  complete,
  unique,
  restore,
  missions,
  badges,
  fields,
} from "../src/engine.ts";
const c = defaults();
test("13 complete chapters and unique lesson IDs, valid official links and working case checks", () => {
  assert.equal(levels.length, 13);
  assert.equal(Object.keys(byId).length, 94);
  for (const chapter of course) {
    assert.ok(chapter.length >= 5);
    for (const l of chapter) {
      assert.ok(
        l.idea.length > 65 &&
          l.interview.includes("?") &&
          l.pass &&
          l.fail &&
          l.good !== l.bad,
        l.id,
      );
      assert.ok(
        alternative[l.id] && ![l.good, l.bad].includes(alternative[l.id]),
      );
      assert.match(ref(l.n, l.id), /^https:\/\/learning.sap.com/);
      assert.equal(fields(c, [l.id])[0].ok, true);
      assert.equal(fields({ ...c, [l.id]: l.bad }, [l.id])[0].ok, false);
    }
  }
});
test("all workbenches and all mission configurations have a passing solution", () => {
  for (let i = 0; i < 10; i++)
    assert.deepEqual(
      run(c, i).filter((x) => !x.ok),
      [],
    );
  for (let i = 0; i < missions.length; i++) {
    const results = validate({ ...c, approvals: "Approved" }, i, 0);
    assert.deepEqual(
      results.filter((x) => !x.ok),
      [],
    );
    if (i !== 12) {
      assert.ok(results.length >= 2);
      assert.ok(
        validate(seed(c, i), i, 0).some((x) => !x.ok),
        missions[i],
      );
    }
  }
});
test("foundation mismatches prevent both hire and import", () => {
  const broken = { ...c, assoc: "Product Design" };
  assert.ok(run(broken, 6).some((x) => !x.ok));
  assert.match(importErrors(broken).join(" "), /HR is unavailable/);
  assert.equal(importErrors(c).length, 0);
});
test("role grants do not leak salary or let managers view peers", () => {
  assert.equal(access(c, "HR operator", "Peer", "Salary"), "View only");
  assert.equal(access(c, "Employee", "Self", "Hire action"), "Denied");
  assert.equal(
    access(c, "Line manager", "Direct report", "Job details"),
    "View only",
  );
  assert.equal(access(c, "Line manager", "Peer", "Job details"), "Denied");
  assert.equal(
    access({ ...c, audit: "Leave active" }, "Line manager", "Peer", "Salary"),
    "View only",
  );
  assert.equal(
    access({ ...c, field: "Hidden" }, "HR operator", "Peer", "Salary"),
    "Denied",
  );
});
test("rule engine tests boundary, branching, defaults, trigger, scenario and warnings", () => {
  assert.equal(rule(c, "").value, 40);
  assert.equal(rule(c, "24").value, 24);
  assert.equal(rule(c, "-1").result, "Blocked");
  assert.equal(rule(c, "40").result, "Allowed");
  assert.equal(rule(c, "41").result, "Blocked");
  assert.equal(rule({ ...c, trigger: "Unassigned" }).result, "Skipped");
  assert.equal(rule({ ...c, base: "Personal Information" }).result, "Skipped");
  assert.equal(rule({ ...c, logic: "At least" }).result, "Blocked");
  assert.equal(rule({ ...c, validate: "Warn only" }, "41").result, "Warning");
});
test("routing depends on event, site, sequence and approvers", () => {
  assert.deepEqual(route(c), ["Dev · Hiring manager", "Maya · HR manager"]);
  assert.deepEqual(route(c, "Promotion"), []);
  assert.equal(route({ ...c, hireSite: "Mumbai" })[1], "Nita · HR manager");
  assert.equal(route({ ...c, approver: "No second step" }).length, 1);
  assert.ok(run({ ...c, route: "Finance director" }, 4).some((r) => !r.ok));
});
test("preserves original job at date boundary and models correction separately", () => {
  assert.equal(
    timeline({ ...c, asof: "2027-06-30" }).current?.job,
    "HR Executive",
  );
  assert.equal(timeline(c).current?.job, "HR Lead");
  assert.equal(timeline({ ...c, insert: "Correct" }).rows.length, 1);
  assert.equal(
    timeline({ ...c, insert: "Correct", asof: "2027-01-01" }).current?.job,
    "HR Lead",
  );
  assert.equal(timeline({ ...c, asof: "2026-01-01" }).current, undefined);
  assert.equal(validDate("2027-02-29"), false);
  assert.equal(validDate("2028-02-29"), true);
});
test("other lifecycle actions enforce status and reason", () => {
  for (const op of ["Transfer", "Salary change", "Termination", "Rehire"]) {
    const next = timeline({
      ...c,
      operation: op,
      reason: op,
      state: op === "Rehire" ? "Inactive" : "Employed",
    });
    assert.equal(next.errors.length, 0);
    assert.equal(next.rows.length, 2);
  }
  assert.ok(
    timeline({ ...c, operation: "Rehire", reason: "Rehire" }).errors.length,
  );
  assert.ok(timeline({ ...c, operation: "Transfer" }).errors.length);
});
test("invalid imports give per-row feedback", () => {
  const errors = importErrors({
    ...c,
    csvText: "wrong\nN101,,BOGUS,2027-02-29\nN101,Anu,HR,2026-01-01",
  }).join(" ");
  for (const fault of [
    "header",
    "Row 2",
    "Unknown department",
    "Duplicate ID",
    "Row 3",
    "real YYYY",
    "fictional name",
  ])
    assert.ok(errors.includes(fault));
});
test("hiring needs identity, vacancy, rule and approvals", () => {
  for (const id of [
    "name",
    "code",
    "hireSite",
    "vacancy",
    "rbp",
    "ruleElse",
    "limit",
    "parent",
    "trigger",
    "event",
    "entity",
    "hireType",
    "hours",
    "positionCode",
  ]) {
    const bad = { ...c, [id]: id === "hours" ? "42" : "" };
    assert.ok(
      run(bad, 6).some((x) => !x.ok),
      id,
    );
  }
  assert.ok(validate(c, 5, 6).some((x) => !x.ok));
  assert.ok(validate({ ...c, approvals: "Approved" }, 5, 6).every((x) => x.ok));
});
test("persisted progress resumes, deduplicates XP, levels, badges and ranks", () => {
  const g = fresh();
  g.stage = 3;
  g.last = "erp";
  g.done = unique(["erp"], "erp");
  assert.equal(xp(g), 50);
  assert.deepEqual(restore(JSON.stringify(g)), g);
  g.done = lessons.map((l) => l.id);
  assert.equal(complete(g, 0), false);
  g.won = missions.map((_, i) => i);
  assert.ok(complete(g, 0));
  assert.equal(rankAt(g), 5);
  assert.ok(badges(g)[5][2]);
  assert.equal(xp(g), 7650);
});
test("broken saves fail safely", () => {
  for (const raw of [
    "{",
    "null",
    "{}",
    JSON.stringify({ ...fresh(), level: 93 }),
  ])
    assert.deepEqual(restore(raw), fresh());
});
test("editing an approved hire requires a fresh decision and retains the saved snapshot", () => {
  const approved = { ...c, approvals: "Approved", incumbent: "NC104" };
  assert.equal(
    updateDraft(approved, { role: approved.role }).approvals,
    "Approved",
  );
  assert.equal(
    updateDraft(approved, { asof: "2027-03-01" }).approvals,
    "Approved",
  );
  const updated = updateDraft(approved, { hireSite: "Mumbai" });
  assert.equal(updated.approvals, "");
  assert.equal(updated.incumbent, "NC104");
});
