# SAP SuccessFactors Employee Central Quest

**[Play EC Quest](https://ec-quest.kiran-turbatmath.chatgpt.site/) · [GitHub repository](https://github.com/kiranturbatmath-hue/sap-successfactors-employee-central-quest) · [Player guide](docs/player-guide.md) · [Developer guide](docs/development.md)**

In EC Quest, you help a fictional company, NovaCorp, replace its HR spreadsheets. Build an organization chart, hire an employee and find out why an approval went to the wrong manager.

Play **94 lessons across 13 levels** in your browser. No sign-in, SAP tenant or paid service is required.

[![EC Quest’s illustrated journey map with 13 stops, the first level selected and a list of introductory lessons](docs/images/quest-map.jpg)](https://ec-quest.kiran-turbatmath.chatgpt.site/)

## Try a configuration problem

A new hire belongs in Human Resources, but the department is missing from the list. Can you find out why?

1. Open [EC Quest](https://ec-quest.kiran-turbatmath.chatgpt.site/), choose **Studio**, then **Enter sandbox**.
2. In **Foundation Objects**, compare the selected division with the division connected to Human Resources.
3. Drag Human Resources onto **People Operations**, or select the destination with your keyboard.
4. Choose **Run tests**. Change the association back and check which dependent records fail.

The sandbox discards your experiments when you leave. Regular progress stays in the current browser.

| Getting a department to appear | Testing a 40-hour limit |
| --- | --- |
| [![Studio showing the HR department filtered out by an incorrect association](docs/images/configuration-studio.png)](docs/images/configuration-studio.png) | [![Visual rule builder showing 41 hours blocked while 40 hours is allowed](docs/images/business-rules.png)](docs/images/business-rules.png) |

## What you can practice

Each lesson has five stages. Understand the concept, visualize the decision, experiment with settings, solve a challenge and test your build.

| Levels | Topics | Example assignment |
| --- | --- | --- |
| 1–2 | SAP, HR and platform basics | Decide who can change a restricted setting |
| 3–4 | Foundation Objects, data models and MDF | Connect departments and build an access badge registry |
| 5–6 | Employee data and lifecycle | Schedule a promotion without rewriting job history |
| 7–9 | Permissions, business rules and workflows | Restrict access to direct reports and repair an approval route |
| 10–11 | Positions, migration and integrations | Fill a vacant seat and diagnose invalid import rows |
| 12–13 | Implementation, support and interview practice | Triage a production incident and explain the fix |

Ten Studio workbenches share configuration data. The 13 boss missions test individual topics. Two capstone projects combine them in a company launch and a regional rollout. Review missed cases, try a mock interview or add a timer for another round.

## Run locally

Use **Node.js 24** and npm.

```sh
git clone https://github.com/kiranturbatmath-hue/sap-successfactors-employee-central-quest.git
cd sap-successfactors-employee-central-quest
npm ci
npm run dev
```

Open the local address printed by Vite. The app uses React, TypeScript, Tailwind CSS, Framer Motion and Lucide.

| Command | Purpose |
| --- | --- |
| `npm test` | Test the simulation engine, saved progress and scoring |
| `npm run build` | Type-check and generate a self-contained `dist/index.html` |
| `npm run test:browser` | Exercise gameplay, responsive layouts and sampled accessibility checks |
| `npm run test:curriculum` | Complete every stage of all 94 lessons in Chromium |
| `npm run bundle` | Package the standalone game, source and guides with the system `zip` command |

Run the build before the browser suites. Set `CHROMIUM` to your browser executable if it is outside `/usr/bin/chromium`. See the [development guide](docs/development.md) for architecture, testing and deployment.

## Share the game

Use **Share** in the header or scan this code. It opens the public game without sharing your saved progress.

[<img src="src/assets/ec-quest-qr.png" alt="QR code for the live EC Quest game" width="150">](https://ec-quest.kiran-turbatmath.chatgpt.site/)

## Creator

**Kiran Turbatmath** created EC Quest so learners can practice configuring SAP SuccessFactors Employee Central without needing an SAP tenant.

[GitHub profile](https://github.com/kiranturbatmath-hue) · [Play EC Quest](https://ec-quest.kiran-turbatmath.chatgpt.site/)

**AI-assisted development** included writing and testing the game code, drafting lesson scenarios and generating illustrations.

## Scope and attribution

EC Quest is an independent educational simulation. It is unaffiliated with SAP SE and has no SAP endorsement. The fictional scenarios simplify configuration and approval behavior. In-game ranks do not confer SAP certification. Use fictional records only.

For current product guidance, see the [SAP Learning journey](https://learning.sap.com/learning-journeys/configuring-sap-successfactors-employee-central-core-and-position-management) and [SAP Help Portal](https://help.sap.com/docs/SAP_SUCCESSFACTORS_EMPLOYEE_CENTRAL).

[Project rights and credits](NOTICE.md) · [Third-party licenses](THIRD-PARTY-NOTICES.txt)
