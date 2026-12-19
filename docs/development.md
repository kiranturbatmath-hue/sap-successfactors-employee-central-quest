# Development guide

[Back to the project](../README.md)

## Data flow

A lesson describes a business request, a setting and its consequences. The experiment uses a temporary copy of the settings. A passing build updates the local workbook. The Studio and boss missions evaluate the same values so a broken department association can block a hire and a CSV import.

| Component | Responsibility |
| --- | --- |
| [Course data](../src/course.ts) | Chapters, prompts, outcomes, glossary and ranks |
| [Simulation engine](../src/engine.ts) | Access grants, rule evaluation, approval routing, imports, dates and scoring |
| [Studio](../src/Studio.tsx) | Connected workbenches and mission repair steps |
| [Lesson player](../src/Lessons.tsx) | Five stages, assessments, mock interviews and revision |
| [Application](../src/main.tsx) | Navigation, preferences and browser storage |

## Run the tests

```sh
npm test
npm run build
npm run test:browser
npm run test:curriculum
```

The engine suite uses Node’s test runner. Run `npm ci` first. The browser suites launch a local HTTP server on an ephemeral loopback port and run Playwright against the built file. Install Chromium separately or set the CHROMIUM environment variable to the executable path. On Linux the default is /usr/bin/chromium. Run these tests as an unprivileged user in an isolated test environment. Set CAP to an existing folder for screenshots from test:browser.

The browser journey covers the sharing panel, search, keyboard shortcuts, saving, wrong answers, revision, sandbox isolation, dragging, access, rule execution, approvals, import, effective dating, all level bosses, both capstones, reset, responsive layouts and sampled axe WCAG 2.1 A/AA checks. The curriculum sweep completes each of the five stages across all 94 lessons. Automated checks cannot establish full accessibility or certify the accuracy of a customer configuration.

## Build and deploy

`npm run build` checks TypeScript and produces the self-contained dist/index.html. Serve dist from a static HTTPS host or run `npm run preview` for a local check. External SAP references need internet access. No backend or SAP credentials are required. A restrictive Content Security Policy must account for inlined script and style and embedded data URLs.

For a private preview with a source download, install the zip command and run `npm run bundle`. It creates dist/EC-Quest.zip and enables the download in the preview footer and player menu. Use the regular build if you do not want to distribute source. Only publish a folder you intend to share.

## Architecture and expansion

- src/course.ts has the 13 level definitions, lesson records, mentors, glossary and ranks. Each lesson row uses pipe-separated fields in this order — stable ID, title, analogy and concept, requirement, field label, correct value, incorrect value, consequence, expected result and interview prompt. Prefix each chapter with a number sign and its one-based level number. Keep IDs unique and stable across saves.
- src/cases.ts supplies a third original answer option for each case. src/references.ts maps lessons to official SAP Learning pages. Add a new case to both files when extending the content.
- src/engine.ts contains the scenario defaults, saved state, permissions, rule evaluation, workflow resolution, import validator, timeline and mission checks. Keep a known working configuration in defaults and introduce diagnostic faults in initial or seed. Add a check for each new failure and regression tests for both the passing and failing cases.
- src/Journey.tsx implements the map, overlays and search. src/Lessons.tsx and src/Experiment.tsx provide lesson stages and practice. src/Studio.tsx binds workbench controls to the same data. src/ui.tsx holds shared inputs, dialogs and visual components. src/main.tsx manages navigation and local persistence.
- For new levels, extend the map coordinates and route, mission objectives and tab mappings, level-specific examples and chapter tests. Update the coverage totals and migration logic if the save format changes. Preserve meaningful feedback and a keyboard equivalent for drag actions.

## Changing the share destination

The production URL in [Share.tsx](../src/Share.tsx) is also encoded in [the QR image](../src/assets/ec-quest-qr.png). If you change the URL, regenerate the QR image, update the browser assertion and verify the result with a second device.

## Reporting an issue

Include the level, lesson or Studio tab, your browser, the steps, what you expected and what happened. Use fictional records in all examples. Keep employee data, credentials and customer screenshots out of the repository and public reports.
