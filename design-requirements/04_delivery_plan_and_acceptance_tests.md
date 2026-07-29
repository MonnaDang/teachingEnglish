# Delivery Plan and Acceptance Tests

## 1. Delivery Strategy

Build the smallest useful learning experience, test it with the learner, and add
features only when they solve an observed problem.

## 2. Phase 0 — Learner Alignment

Before or during prototype development:

- Confirm the learner's primary phone and browser.
- Ask where she wants to use English.
- Agree on correction style.
- Agree on comfortable and excluded topics.
- Confirm whether homework is welcome.
- Explain local browser storage.
- Ask whether voice recording may be considered later.

Deliverable:

- A short, non-sensitive list of product decisions
- No personal answers committed to Git

## 3. Version 0.1 — First Usable Prototype

Build in this order:

1. Static Vietnamese-first shell
2. Responsive layout and navigation
3. “Buổi bắt đầu” flow
4. “Bài 1 — Giới thiệu bản thân”
5. Phrase cards and hint levels
6. Preparation and speaking timers
7. Reflection and summary
8. Versioned browser storage
9. Backup export and restore
10. Privacy checks and device testing

Release criteria:

- All required v0.1 product scope is complete.
- No private learner information is deployed.
- The full primary flow works at 320px width.
- The learner can finish the flow without English-only instructions.
- Refreshing the page does not lose saved progress.
- Backup export and restore have been tested.

## 4. Version 0.2 — Learning Loop

Add only after observing version 0.1 use:

- Two additional lessons
- Short lesson-specific homework
- Phrase review queue
- Better progress summary
- Optional installable PWA behavior
- Content validation tooling

Do not add cloud synchronization automatically.

## 5. Version 0.3 — Teacher Exchange

First try a manual exchange:

```text
Learner exports a reviewed backup
→ Learner intentionally shares it
→ Teacher reviews it locally
→ Teacher returns a small feedback file
→ Learner previews and imports feedback
```

Requirements:

- Sharing is always explicit.
- The learner can inspect exported content.
- Imported feedback is validated.
- Private teacher notes are never included.

If this workflow is too difficult in real use, evaluate a secure backend.

## 6. Functional Acceptance Tests

### Navigation

- [ ] Every primary destination opens.
- [ ] The current destination is identified.
- [ ] Browser Back works predictably.
- [ ] Refresh restores the current route or a safe fallback.
- [ ] Bottom navigation does not cover content.
- [ ] All routes work under a GitHub project subdirectory.

### Onboarding and Lesson

- [ ] Vietnamese instructions appear before or alongside English practice.
- [ ] The learner can reveal and hide Vietnamese hints.
- [ ] Back navigation preserves answers.
- [ ] Optional activities can be skipped.
- [ ] Timers can be paused or skipped.
- [ ] Reaching zero does not show a failure state.
- [ ] Completion produces an encouraging summary.

### Storage

- [ ] Progress saves after each meaningful action.
- [ ] Progress survives refresh in the same browser.
- [ ] Corrupt stored data produces a recoverable message.
- [ ] Reset requires confirmation.
- [ ] The device-specific storage notice is visible.

### Backup

- [ ] Export produces valid UTF-8 JSON.
- [ ] The export contains a schema version and timestamp.
- [ ] The export filename does not contain a real name.
- [ ] The learner sees which data categories are exported.
- [ ] Valid restore data is previewed before replacement.
- [ ] Invalid restore data is rejected without changing current progress.

## 7. Responsive Acceptance Tests

- [ ] No horizontal scrolling at 320px width.
- [ ] All controls remain usable with the on-screen keyboard open.
- [ ] Tap targets are approximately 44px × 44px or larger.
- [ ] Body text is at least 16px.
- [ ] Portrait phone layout uses one primary column.
- [ ] Desktop content has a readable maximum width.
- [ ] No essential interaction depends on hover.
- [ ] Bottom controls respect mobile safe areas.

## 8. Accessibility Acceptance Tests

- [ ] The document language is Vietnamese.
- [ ] English passages use `lang="en"`.
- [ ] Headings have a logical order.
- [ ] Every form control has a visible label.
- [ ] The full flow works with a keyboard.
- [ ] Focus is always visible.
- [ ] Normal text meets WCAG AA contrast.
- [ ] State is not communicated by color alone.
- [ ] Reduced-motion preference is respected.
- [ ] Meaningful images have alternative text.
- [ ] Save and validation messages are announced appropriately.

## 9. Privacy and Security Acceptance Tests

- [ ] Only `site/` is included in the deployment artifact.
- [ ] No real name or identifying information is deployed.
- [ ] No voice or backup files are deployed.
- [ ] No teacher-private notes are present in source or sample data.
- [ ] No analytics or tracking requests occur.
- [ ] No frontend password is described as secure.
- [ ] Stored and imported user text is escaped before rendering.
- [ ] External resources are reviewed and minimized.
- [ ] HTTPS is enabled.

## 10. Content Acceptance Tests

- [ ] Vietnamese copy uses correct diacritics.
- [ ] Terminology matches `README.md`.
- [ ] Every lesson has one clear communication goal.
- [ ] Every target phrase has an example.
- [ ] Difficult prompts offer progressive support.
- [ ] Feedback begins with a genuine strength.
- [ ] Numerical assessment remains hidden from the learner by default.
- [ ] No message pressures the learner emotionally.

## 11. Definition of Done

A release is done only when:

- Its required scope is implemented.
- Relevant acceptance tests pass.
- It has been tested on a real phone.
- No private data is present in the deployment.
- The learner has tried the main flow.
- Her feedback has been recorded as product changes, without committing private
  personal details.

Visual polish alone does not make a release complete.
