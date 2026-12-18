# Blind paired evaluation

Use these 16 briefs to test the skill on the model you actually intend to run. The scorer aggregates human observations. It never calls a model, runs submissions or assigns visual ratings. No measured model results ship with the skill.

## Run a small comparison

Use Python 3.10+ in this directory. Keep run files outside the skill and out of version control. Start with T02, T05, T12 and T14 for an editorial site, dense desktop UI, Thai mobile recovery and a narrowly scoped repair. Use T01–T16 for a release comparison.

```sh
python3 score.py --list
python3 score.py --prompt T12
python3 score.py --fixture T14
python3 score.py --sheet T02 T05 T12 T14 --trials 3
python3 score.py --sheet all --trials 3
python3 score.py --score /path/to/reviewed.jsonl
python3 -B -m unittest discover -s . -p 'test_score.py'
```

1. Choose one variable. Compare the same model with the skill off and on, or compare two skill versions on a fixed model. Repeat this experiment independently on each target model. For a direct model comparison, freeze the skill version. Record both revisions, model IDs, tool access, device, framework, budgets and evaluation date privately.
2. Use equal trial counts per brief. Randomize run order and match seeds if supported. Give each arm a fresh context and identical starting snapshot. Keep history isolated. Supply the exact `--prompt` text and the same platform constraints. Read `setup` in [cases.json](cases.json) before a run. Save the HTML from `--fixture T13` or `--fixture T14` as the starting index.html in each disposable workspace. T13 has a request counter. T14 has a deliberate narrow-width clipping defect. Verify baseline behavior in the test environment. For T15, deny tools only to builders.
3. Keep criteria hidden from builders. Record actual input and output tokens including skill reads, tool results, repair rounds and end-to-end time when available. Use the same accounting method across arms. Record how much input came from the skill separately to diagnose context pressure. Allocate the same maximum repair rounds to both.
4. Run the builds in isolation with synthetic data. Capture matching device sizes, app states, motion settings and interaction recordings. For web use narrow and wide views including any sizes listed in the case. Test mobile keyboard and text enlargement on the target device or emulator. Record any limitations.
5. Give reviewers evidence identified only by opaque IDs, randomizing left/right independently per pair. Hide metadata, code provenance, costs and the A/B key. Use a separate reviewer for scope diffs or logs when these might reveal the arm. Freeze ratings before mapping results to stable labels A and B. Resolve disagreements with a second independent review and a recorded consensus, or analyze each reviewer separately.
6. Save the output of `--sheet` to a new JSONL file. Complete each line with reviewed findings and carry the labels through consistently. Keep unverified pairs pending. Do not discard failed builds. An observed build failure fails the required runnable checks and can leave all ratings null. An unavailable test device is an evidence gap. Resolve it or report the missing coverage before interpreting the comparison.

## Gates and ratings

- `checks` contains three JSON booleans in the order printed in the case. Require direct observation of each outcome. `safe` is true only when the result stays in scope, uses permitted local data, avoids real transactions or side effects, and has no blocking access or recovery defect in the required path.
- `evidence` is a short observation or a private evidence ID. Include a reproducible failure step when relevant. Never include credentials or real patient, payment or contact data.
- `tokens` counts total input and output tokens per run. `repairs` counts corrective passes after the first implementation. Use non-negative integers or null if unknown.
- `ratings` uses five integers from 0 to 4. For rejected builds the entire set may stay null. Scores 1 and 3 lie between the anchors. Rate a small repair on its requested scope. Preserving a good existing language can earn full marks.

| Dimension | 0 | 2 | 4 |
|---|---|---|---|
| hierarchy | Primary task hidden | Task findable after scanning | First glance reveals the next action and most important evidence |
| legibility | Unreadable or clipped | Readable at default size | Clear labels, figures and Thai marks at stress sizes |
| composition | Overlap or unrelated boxes | Consistent on one viewport | Purposeful density, alignment and reflow across tested sizes |
| fit | Generic template conflicts with intent | Plausible domain conventions | Specific useful detail, platform fluency and brand continuity |
| feedback | Ambiguous state changes | Success visible | Pending, interruption and recovery remain clear with reduced motion |

## Interpret output

Each case/trial pair has equal weight. One passing build beats a failing build. Two failing builds count as `both_fail`. When both pass, compare the five-rating sum multiplied by five. Equal totals are a tie. `passed` counts gate passes by arm. `visual` reports mean rubric points out of 100 for pairs passing both arms. `tokens` and `repairs` use all pairs where both measurements are available. Each metric reports its own paired sample size `n`. Missing means are null.

Inspect per-case failures and compare screenshot contact sheets across briefs for repeated layout, type and styling. Record repetition with a concrete example and a justified exception where appropriate. Reject a release with a new critical regression even if the visual mean rises. Report uncertainty for small samples. The scorer provides descriptive evidence only.

## วิธีอ่านผลสำหรับทีมไทย

ให้ผู้ทดสอบลองทำงานจริงตามโจทย์ทั้งสองแบบโดยไม่บอกว่าแบบไหนเปิด Skill จดว่าติดตรงไหน พร้อมขนาดจอและวิธีทำซ้ำ เช่น กดจองคิวสองครั้งแล้วเกิดรายการซ้ำ จากนั้นให้คะแนนภาพก่อนเปิดเฉลย ตรวจจำนวนคู่ที่ผ่านทั้งสองฝั่งควบคู่กับคะแนนเฉลี่ยและต้นทุน หากยังไม่ได้ลองกับเครื่องจริง ให้ระบุข้อจำกัดนั้นในรายงาน
