# Muse Video shot notes

This repository contains a shot log and a worked example for comparing short text-to-video drafts. [Muse Video](https://muse-video.ai/) is a browser-based text-to-video tool with generated sound. You can use the log with any generator or with clips you already have.

## Estimate credits for the two-shot example

With Node.js 20 or later, run these commands in a local copy of [this repository](https://github.com/musevideoai/muse-video-shot-notes). The CLI reads your CSV locally.

```sh
npm install --ignore-scripts
node cli.js shot-log.csv
```

The example compares two five-second takes of a paper bag landing on a counter. The second take adds a locked-camera instruction. Each planned take counts once, including revisions.

```text
A01  16:9  5s  20 credits
B01  16:9  5s  20 credits
Planned: 2 | Skipped: 0
Estimated: 10s at 4 credits/s = 40 credits
```

If you already generated A01, change its status to done. The remaining estimate drops to 20 credits. Check the skipped count for misspelled statuses.

## Plan your own takes

Use one row per take. Keep a unique clip_id and a nonempty status on every row. Only planned rows (case insensitive) enter the estimate.

- aspect_ratio accepts 16:9, 9:16, 1:1, 4:3, 3:4 and 21:9.
- requested_duration_s accepts whole seconds from 4 through 30.
- Extra columns such as prompt_reference and observed_duration_s are ignored.

A malformed CSV, missing required column, duplicate ID or invalid planned setting stops the calculation with a nonzero exit code.

The estimate uses the Muse Video 2.0 rate of four credits per second with sound. Check the generator for current pricing before running a batch. The tool does not submit prompts or access your balance.

## Start with one question

A clip can look better overall even when it misses the change you asked for. Suppose you want the camera to hold still while a paper bag settles on a counter. One revision adds an instruction to lock the camera, changes the lighting, and swaps room tone for music. If the new clip feels calmer, you have several plausible explanations and no easy way to choose between them.

Give each revision one question. Here, it might be **does a clearer camera instruction keep the counter in the same position while the bag moves?** Decide how you'll judge that before generating. Look for the horizontal edge of the counter on either side of the bag. Its height in the frame should stay roughly constant while the bag comes to rest. If you want the sound of paper meeting the counter, keep that cue in both prompts and measure it separately.

![Two shot cards share the subject, duration, frame and sound. One card changes only the camera instruction. A checklist below marks where to inspect start, contact and hold.](https://raw.githubusercontent.com/musevideoai/muse-video-shot-notes/main/shot-comparison.png)

## Set up the log

Copy [shot-log.csv](https://github.com/musevideoai/muse-video-shot-notes/blob/main/shot-log.csv) into your own project or open it in your spreadsheet app. The two example rows are planning records. They have no output measurements because the example clips were not generated. Add separate rows for any attempts you run.

| Column | What to record |
| --- | --- |
| Clip ID and parent | Give each run a short ID. Use the parent field to specify which earlier clip you're comparing it with. |
| Prompt and single change | Keep the full prompt or a reproducible reference to it. Record the exact phrase or setting that changed. |
| Aspect ratio and requested duration | Record what the generator was asked to produce. If the exported file differs, write the observed duration in its own field. |
| Model and seed | Note the version and seed when the interface exposes them. Leave values blank if you can't confirm them. |
| Checks and decision | Describe what you can see or hear and what you'll do next. Use a frame or approximate timestamp when practical. |

If you use private footage or client work, keep the clip files and prompt notes in your own project. Clip IDs in this template are labels for your local runs.

## Build a baseline and a revision

Here is a prompt you can adapt for the baseline:

> Wide shot of a small paper bag setting down on a kitchen counter. A hand places the bag and leaves the frame. Hold on the bag after it stops moving. One soft paper rustle as the bag settles, then quiet room tone.

Ask for five seconds in the same aspect ratio for both runs. For the revision, append one sentence:

> Keep the camera locked and the horizontal edge of the counter in the same position throughout the shot.

The bag settling is the subject motion, so it should still happen. If the revision removes all motion, it may hold the counter steady while missing the scene's purpose. Keep the observed result and the decision in different columns. “Counter stayed in place; bag never settled” is an observation. “Keep the original and test a shorter camera instruction” is a decision.

Try to keep the model version, requested format and duration consistent while making this comparison. A repeated prompt can still produce a different take. If your answer matters for a whole sequence, repeat the comparison before you make a general decision about the prompt.

## Review the same three moments

1. **Start.** Establish the position of the horizontal counter edge and check where the bag enters. If the objects start in very different places, jot that down before trying to compare motion.
2. **Contact.** Scrub to where the bag meets the surface. Watch first with the sound muted, then listen to the paper cue. Check whether a sound belongs to contact or to another movement.
3. **Hold.** Compare the last stable frame with the first usable frame. Is the counter edge in a similar place? Did the generator add a push-in or move the bag after the hand left?

If you record a timestamp, state what you measured. “Around 2.8 s, the paper rustles after the bag lands” is useful for editorial review. A precise offset in milliseconds is most useful when you can consistently identify a visible contact frame and an audible onset on the timeline. For a sustained sound like a rustle, a qualitative note is often easier to reproduce.

## Choose the next edit

The better take depends on the sequence it has to serve. If the counter must line up with the next shot, steady framing can matter more than the more natural rustle. If the camera shift is harmless and the bag movement is clearer in the baseline, keep the baseline. Record the reason while both clips are open. That note becomes the brief for the next pass.

When neither take works, add a row for the next candidate and point it at the version you want to revise. Keep useful prompts and observations from discarded clips. A short record of why a take was dropped can save you from spending time on the same change a week later.

The example describes a proposed test and does not report generation results.
