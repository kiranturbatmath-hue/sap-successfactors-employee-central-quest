import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(readFileSync("dist/index.html"));
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const p = await browser.newPage({
  viewport: { width: 1440, height: 940 },
  reducedMotion: "reduce",
});
const errors = [],
  violations = [];
p.on("pageerror", (e) => errors.push(e.toString()));
p.setDefaultTimeout(3500);
const click = async (name) =>
  p.getByRole("button", { name, exact: true, disabled: false }).first().click();
const nav = async (name) =>
  p.locator("nav").getByText(name, { exact: true }).click();
const tool = async (name) =>
  p.locator(".tooltabs").getByText(name, { exact: false }).click();
const field = (name) =>
  p
    .locator("label.field")
    .filter({ hasText: name })
    .locator("select,input")
    .first();
const sel = async (k, v) => field(k).selectOption({ label: v });
const state = () =>
  p.evaluate(() => JSON.parse(localStorage.getItem("ec-quest-v1")));
const check = async (name, axe = true) => {
  await p.waitForTimeout(280);
  const width = await p.evaluate(() => [document.body.scrollWidth, innerWidth]);
  assert.ok(width[0] <= width[1], name + " horizontal overflow " + width);
  if (process.env.CAP)
    await p.screenshot({
      path: process.env.CAP + "/" + name + ".png",
      fullPage: true,
    });
  if (!axe) return;
  if (!(await p.evaluate(() => !!window.axe)))
    await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const v = await p.evaluate(async () =>
    (
      await window.axe.run({
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
      })
    ).violations.map((v) => [
      v.id,
      v.nodes.slice(0, 3).map((n) => n.target + " " + n.failureSummary),
    ]),
  );
  if (v.length) {
    console.log(name, JSON.stringify(v));
    violations.push(name);
  }
};
try {
  await p.goto(
    process.env.GAME_URL || "http://127.0.0.1:" + server.address().port,
  );
  await check("map");
  await click("Share EC Quest");
  const liveLink = "https://ec-quest.kiran-turbatmath.chatgpt.site/";
  assert.equal(await p.getByLabel("Public game link").inputValue(), liveLink);
  const qr = p.getByRole("link", { name: "Download QR code" });
  assert.equal(await qr.getAttribute("download"), "EC-Quest-QR.png");
  const png = readFileSync("src/assets/ec-quest-qr.png").toString("base64");
  assert.equal(await qr.getAttribute("href"), "data:image/png;base64," + png);
  await check("share");
  await p.keyboard.press("Escape");
  console.log("PASS public link, QR download and share dialog");
  await click("Zoom in");
  await click("Zoom out");
  await click("Expand map");
  await p.keyboard.press("Escape");
  await p.keyboard.press("/");
  await p
    .getByPlaceholder("Search levels and lessons")
    .fill("Metadata Framework");
  assert.ok(await p.locator(".resultentry").count());
  await p.keyboard.press("Escape");
  await click("Start level");
  await check("lesson");
  await click("Visualize");
  await click("Next step");
  await click("Experiment");
  await sel("Finance backbone", "Integrated ERP");
  await click("Take challenge");
  await p
    .locator(".choices button")
    .filter({ hasText: "HR directory" })
    .click();
  assert.equal((await state()).miss[0], "erp");
  await p.reload();
  await click("Continue level");
  await p
    .locator(".choices button")
    .filter({ hasText: "Integrated ERP" })
    .click();
  await click("Build");
  await sel("Finance backbone", "HR directory");
  await click("Test build");
  assert.equal((await state()).done.length, 0);
  await sel("Finance backbone", "Integrated ERP");
  await click("Test build");
  assert.deepEqual((await state()).done, ["erp"]);
  await click("Next lesson");
  await nav("Challenges");
  await click("Open revision");
  await p
    .locator(".choices button")
    .filter({ hasText: "Integrated ERP" })
    .click();
  await click("View results");
  assert.deepEqual((await state()).reviewed, ["erp"]);
  console.log("PASS map, search, five stages, revision & resume");
  await nav("Studio");
  await check("studio");
  await click("Enter sandbox");
  await p.locator(".dragrow strong").dragTo(p.locator(".drop").first());
  assert.equal((await state()).config.assoc, "Product Design");
  await click("Exit sandbox");
  await click("People Operations");
  assert.equal((await state()).config.assoc, "People Operations");
  await tool("Permissions");
  await sel("Manager target", "Direct reports");
  await sel("HR salary field", "View only");
  await check("roles");
  await tool("Business rules");
  await sel("Validation trigger", "onSave");
  await check("rules");
  await tool("Workflows");
  await sel("First approver", "Hiring manager");
  await click("Reject");
  await p.getByText(/Rejected. The worker/).waitFor();
  await tool("Data import");
  await click("Load valid sample");
  await click("Import validated rows");
  assert.ok((await state()).config.imported);
  await tool("Job timeline");
  await sel("History operation", "Insert");
  await click("2027-06-30");
  await p
    .locator("[aria-live=polite]")
    .getByText(/HR Executive/)
    .waitFor();
  await click("2027-07-01");
  await p
    .locator("[aria-live=polite]")
    .getByText(/HR Lead/)
    .waitFor();
  await nav("Challenges");
  await check("cases");
  console.log(
    "PASS sandbox, drag and drop, permissions, rules, routing, import & promotion",
  );
  await p.getByText("Priya’s first day", { exact: true }).click();
  await click("Test mission");
  await click("Close dialog");
  await field("Employee name").fill("Priya Sharma");
  await field("Employee ID").fill("NC104");
  await field("Start date").fill("2027-01-01");
  for (const [k, v] of [
    ["Employment type", "Permanent"],
    ["Event Reason", "New Hire"],
    ["Employer", "NovaCorp India"],
    ["Assigned department", "Human Resources"],
    ["Work location", "Bengaluru"],
    ["Job code", "HR Executive"],
    ["Hire position", "P-104"],
  ])
    await sel(k, v);
  await check("hire");
  await click("Submit for approval");
  await click("Reject");
  await click("Submit for approval");
  await click("Approve as Dev · Hiring manager");
  await click("Approve as Maya · HR manager");
  await click("Test mission");
  await p.getByText("Mission complete").waitFor();
  await p.reload();
  assert.ok((await state()).won.includes(5));
  assert.ok((await state()).config.incumbent.includes("Priya"));
  console.log("PASS failed mission, completed hire and saved record");
  const mission = async (title) => {
    await nav("Challenges");
    await p.getByText(title, { exact: true }).click();
  };
  const sign = async () => {
    await tool("Hire Priya");
    await click("Submit for approval");
    await click("Approve as Dev · Hiring manager");
    await click("Approve as Maya · HR manager");
  };
  const verify = async () => {
    await click("Test mission");
    await p.getByText("Mission complete").waitFor();
    await click("All challenges");
  };
  await mission("NovaCorp goes live");
  await click("People Operations");
  await tool("Permissions");
  await sel("HR salary field", "View only");
  await tool("Business rules");
  await sel("Validation trigger", "onSave");
  await sign();
  await verify();
  assert.ok((await state()).won.includes(13));
  await mission("The regional rollout");
  await tool("Permissions");
  await sel("Additional broad grant", "Remove after review");
  await tool("Business rules");
  await sel("Hours comparison", "Greater than");
  await tool("Workflows");
  await sel("First approver", "Hiring manager");
  await tool("Job timeline");
  await sel("History operation", "Insert");
  await field("Effective date").fill("2027-07-01");
  await tool("Data import");
  await click("Load valid sample");
  await tool("Workbook");
  await sel("Go-live decision", "Escalate for go or no-go review");
  await sign();
  await verify();
  assert.ok((await state()).won.includes(14));
  console.log("PASS both capstones");
  await mission("The system blueprint");
  await sel("Finance backbone", "Integrated ERP");
  await sel("Workforce master", "Employee Central");
  await verify();
  await mission("Access audit");
  await sel("Restricted change", "Authorized implementation partner");
  await sel("Trial environment", "Test instance");
  await verify();
  await mission("The missing department");
  await sel("Division", "People Operations");
  await click("People Operations");
  await verify();
  await mission("The badge registry");
  await sel("Expiry field type", "Date");
  await sel("Badge key", "Unique badge code");
  await verify();
  await mission("Preserve the past");
  await sel("History operation", "Insert");
  await field("Effective date").fill("2027-07-01");
  await verify();
  await mission("The salary leak");
  await sel("Manager target", "Direct reports");
  await sel("HR salary field", "View only");
  await verify();
  await mission("The silent rule");
  await sel("Validation trigger", "onSave");
  await sel("Over-limit action", "Block save");
  await verify();
  await mission("The lost approval");
  await sel("First approver", "Hiring manager");
  await sel("HR resolution", "By work site");
  await verify();
  await mission("A seat at NovaCorp");
  await sel("Parent position", "P-100 · HR manager");
  await sel("Position status", "Active");
  await verify();
  await mission("Rescue the import");
  await sel("First load", "Department records");
  await click("Load valid sample");
  await verify();
  await mission("Launch day");
  await sel("SIT evidence", "Reconcile payroll output");
  await sel("Incident action", "Contain and escalate access incident");
  await verify();
  await mission("The panel interview");
  await click("Start 3 min timer");
  for (const answer of [
    "MDF object definition",
    "Role assignment and hierarchy",
    "39, 40 and 41",
    "Association fix and retest",
    "Rebuild the approval route",
  ]) {
    await click("Compare with an example");
    await p.locator(".choices button").filter({ hasText: answer }).click();
    await click(
      answer === "Rebuild the approval route" ? "View results" : "Next case",
    );
  }
  assert.equal((await state()).won.length, 15);
  assert.equal((await state()).timed, true);
  console.log("PASS all 13 bosses and timed cases");
  await click("Use dark theme");
  await check("dark");
  await nav("Glossary");
  await p.getByPlaceholder("Search terms and definitions").fill("MDF");
  await check("glossary");
  await click("Player menu");
  await click("My progress");
  await check("progress");
  await click("Reset all progress");
  await click("Reset everything");
  await p.waitForTimeout(120);
  assert.equal((await state()).won.length, 0);
  for (const w of [320, 390, 768, 1024, 1280]) {
    await p.setViewportSize({ width: w, height: 780 });
    await nav("Quest map");
    await check("map" + w, false);
    await nav("Studio");
    for (const t of [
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
    ]) {
      await tool(t);
      const dimensions = await p.evaluate(() => [
        innerWidth,
        document.body.scrollWidth,
      ]);
      assert.ok(dimensions[0] >= dimensions[1], t + " " + dimensions);
    }
    await tool("Business rules");
    await check("business" + w, w === 390);
    await nav("Quest map");
    await p.locator(".cta").click();
    await check("lesson" + w, false);
  }
  console.log("PASS theme, reset, mobile and tablet sweeps");
  assert.deepEqual(errors, []);
  assert.deepEqual(violations, []);
  console.log(
    "PASS no browser errors or axe WCAG 2.1 A/AA violations in samples",
  );
} catch (e) {
  console.log(errors);
  console.log((await p.locator("body").innerText()).slice(-1600));
  throw e;
} finally {
  server.close();
  await browser.close();
}
