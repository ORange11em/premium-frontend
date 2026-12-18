<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/cover-dark.png">
  <img width="100%" alt="Premium Frontend — Agent Skill for web, mobile and desktop" src="assets/cover.png">
</picture>

[ไทย](README.md) · **English**　 / 　[SKILL.md](SKILL.md) · [Reference guide](references/router.md) · [Motion Lab](#motion-lab) · [Evaluations](evaluations/README.md)

**Premium Frontend** helps an AI agent design, build and review interfaces for web, mobile and desktop. It supports Thai and English. The entry point is about 910 tokens with the `o200k_base` tokenizer. The agent opens additional references as each task requires.

## Start with Codex

1. [Download the ZIP](https://github.com/ORange11em/premium-frontend/archive/refs/heads/main.zip). Extract the whole folder and rename it `premium-frontend`. Place it in your project's `.agents/skills/` directory. Check for existing edits before replacing a previous version.
2. Make sure the entry point is `.agents/skills/premium-frontend/SKILL.md`. For personal use across projects, a supported installation can live at `~/.agents/skills/premium-frontend/`. Start a fresh session if needed.
3. Invoke `$premium-frontend` with the audience, task, platform and constraints. For another [Agent Skills](https://agentskills.io/specification) host, use its skill directory or point the agent to [SKILL.md](SKILL.md).

> Use $premium-frontend to build a Thai mobile appointment form for older adults. Show the doctor, date, time and location before confirmation. Test a dropped connection and a double tap. Preserve the entered information and report which checks still need a physical device.

The guidance works on its own. Optional Python helpers use Python 3.10+ and the standard library. Browser checks need Node.js 18+, Playwright 1.48+ and Chromium.

## Motion Lab

![Linear, ease-out and spring motion over the same duration](assets/motion.svg)

Follow the orange sliders. Linear motion holds a constant speed. Ease-out slows as it approaches the target. The spring moves past the target and settles. This illustration stops automatically and respects reduced motion.

Open `examples/motion-lab/index.html` from the downloaded folder or serve it from the skill directory.

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory examples/motion-lab
```

At [localhost](http://127.0.0.1:4173/), search for `Optimistic UI`, choose failure (`ล้มเหลว`) and watch the count roll back. The [lab](examples/motion-lab/README.md) offers 48 adjustable examples with English terms and Thai explanations. Server responses are simulated. The [catalog](references/interactions.json) contains 102 entries including physics, audio and haptics.

<details>
<summary><strong>Preview the interactive lab</strong></summary>

![Motion Lab showing adjustable controls and interaction demos](examples/motion-lab/preview.png)

</details>

## How the agent chooses

The task determines what users should see first. A hotel guest compares rooms, dates and total cost. A patient checks the doctor, time and location. A traveler needs to spot transfers and waiting times.

The planner covers 25 product types, 13 goals, 12 visual directions and six platform choices. It ranks up to three directions by explicit rules. Review the result against real content and user needs. Keep a project's chosen direction consistent across its screens.

<details>
<summary><strong>Choose a direction and inspect tokens</strong></summary>

Run these commands from the skill directory. Keep any generated project records in your project. See [decision rules](references/decisions.md) for custom palettes and opt-in local history.

```sh
python3 scripts/design.py plan hotel --platform ios --goal reserve --locale th --explain
python3 scripts/guide.py components/forms --chars 1400
python3 scripts/motion.py "spring" --limit 1
python3 scripts/tokens.py contrast '#FFFFFF' '#14634F'
```

</details>

## Verify the result

Follow the [quality guide](references/quality.md). On a local page containing synthetic data, run the optional probe below. Keep its screenshots and report private.

```sh
node scripts/audit.mjs http://127.0.0.1:4173/ --out .qa --widths 320,390,768,1280,1440,1920
```

Check focus, keyboard, copy, motion and real devices separately. Use the [paired evaluation kit](evaluations/README.md) to compare the same model with and without the skill across 16 briefs. Results can vary by model and project.

## Assets and attribution

Keep [Lucide and Feather acknowledgments](examples/motion-lab/icons-license.txt), the [DM Sans license](examples/motion-lab/fonts/dmsans-license.txt) and the [Noto Sans Thai license](examples/motion-lab/fonts/notosansthai-license.txt) with the bundled examples. The skill does not install packages or contact a model service automatically.
