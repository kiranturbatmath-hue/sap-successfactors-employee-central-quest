// Exercise the visible lesson controls, including the generated workbook for every topic.
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import assert from "node:assert/strict";
import { course } from "../src/course.ts";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(readFileSync("dist/index.html"));
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const p = await browser.newPage({ reducedMotion: "reduce" });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.setDefaultTimeout(2500);
try {
  await p.goto("http://127.0.0.1:" + server.address().port);
  for (const [i, chapter] of course.entries()) {
    await p.locator(".pin").nth(i).click();
    await p.locator(".cta").click();
    await p.evaluate(async (ls) => {
      const settle = () => new Promise((resolve) => setTimeout(resolve, 12));
      const click = async (q) => {
        const btn = typeof q === "string" ? document.querySelector(q) : q;
        if (!btn || btn.disabled)
          throw new Error(
            "Missing control " +
              q +
              " on " +
              document.body.innerText.slice(0, 550),
          );
        btn.click();
        await settle();
      };
      const fill = async (select, value) => {
        select.value = value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        await settle();
      };
      for (const [index, l] of ls.entries()) {
        if (document.querySelector("h1")?.innerText !== l.title)
          throw new Error("Wrong lesson " + l.id);
        await click(".mainlesson .primary");
        await click(".flow button");
        await click(".mainlesson .primary");
        await fill(document.querySelector(".mainlesson select"), l.good);
        await click(".mainlesson .primary");
        const opt = Array.from(
          document.querySelectorAll(".choices button"),
        ).find((b) => b.textContent.slice(1) === l.good);
        await click(opt);
        await click(".mainlesson .primary");
        const selects = document.querySelectorAll(".mainlesson select");
        for (const [j, select] of selects.entries())
          await fill(select, ls[index + j - selects.length + 1].good);
        await click(".mainlesson .primary");
        if (
          !document
            .querySelector(".mainlesson h2")
            ?.innerText.includes("Build verified")
        )
          throw new Error("Failed " + l.title);
        if (index < ls.length - 1) await click(".mainlesson .primary");
      }
    }, chapter);
    console.log("PASS level", i + 1, chapter.length, "lesson journeys");
    await p.locator("nav button").first().click();
  }
  assert.equal(
    await p.evaluate(
      () => JSON.parse(localStorage.getItem("ec-quest-v1")).done.length,
    ),
    94,
  );
  assert.deepEqual(errors, []);
} finally {
  server.close();
  await browser.close();
}
