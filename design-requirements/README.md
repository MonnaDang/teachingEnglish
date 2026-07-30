# English Learning Website — Design Requirements

## Status

This folder is the canonical source of truth for the website.

The documents in [`../legacy/`](../legacy/) are retained for teaching ideas and
historical context. If a legacy document conflicts with a requirement in this
folder, follow this folder.

## Product Summary

Build a friendly, Vietnamese-first website that helps one beginner learner
practise spoken English with a supportive friend.

The first release will be:

- Designed for a phone first and a laptop second
- Hosted as a public static site on GitHub Pages
- Written with HTML, CSS, and vanilla JavaScript
- Free from accounts, servers, analytics, and automatic uploads
- Able to save non-sensitive progress in the learner's browser
- Focused on one onboarding session and one complete lesson

The website supports real conversation. It does not replace the teacher or turn
learning into an examination.

## Document Map

1. [`01_product_requirements.md`](01_product_requirements.md)  
   Audience, goals, scope, user journeys, and information architecture.
2. [`02_ux_and_content_requirements.md`](02_ux_and_content_requirements.md)  
   Vietnamese-first language rules, responsive behavior, visual design, and
   accessibility.
3. [`03_technical_and_privacy_requirements.md`](03_technical_and_privacy_requirements.md)  
   GitHub Pages architecture, data boundaries, local storage, and security.
4. [`04_delivery_plan_and_acceptance_tests.md`](04_delivery_plan_and_acceptance_tests.md)  
   Release sequence, definition of done, and test checklist.
5. [`05_onboarding_and_lesson_1_content.md`](05_onboarding_and_lesson_1_content.md)
   Implementation-ready copy, stage IDs, interactions, saved fields, and
   acceptance checks for “Buổi bắt đầu” and “Bài 1 — Giới thiệu bản thân”.

## Resolved Decisions

| Topic | Decision |
|---|---|
| Primary interface language | Vietnamese |
| Learning content language | English with optional Vietnamese support |
| Primary device | Phone in portrait mode |
| Secondary device | Laptop or tablet |
| Hosting | Public GitHub Pages site |
| First-release stack | HTML, CSS, vanilla JavaScript, JSON |
| Learner storage | Browser `localStorage` for non-sensitive data |
| Teacher-private storage | Local files outside the published site |
| Authentication | None in the first release |
| Baseline naming | “Buổi bắt đầu”, not Lesson 1 |
| First real lesson | “Bài 1 — Giới thiệu bản thân” |
| Internal assessment scale | 0–4 |
| Learner-visible numerical scores | Hidden by default |
| Audio recording/upload | Not included in version 0.1 |
| Analytics and tracking | Not allowed in version 0.1 |

## Terminology

Use these labels consistently:

| English concept | Vietnamese interface label |
|---|---|
| Home | Trang chủ |
| Lesson | Bài học |
| Practice | Luyện tập |
| Progress | Tiến độ |
| Hint | Gợi ý |
| Reflection | Nhìn lại |
| Continue | Tiếp tục |
| Back | Quay lại |
| Complete | Hoàn thành |
| Start | Bắt đầu |
| Try again | Thử lại |
| Export backup | Tải bản sao lưu |
| Import backup | Khôi phục dữ liệu |

## Open Learner Questions

These questions should be answered through a short conversation, not by delaying
the prototype:

- Which phone and browser does she normally use?
- Does she also have regular access to a laptop?
- What situations does she want English for?
- Does she prefer correction during speaking or after speaking?
- Which topics feel comfortable or uncomfortable?
- Does she want optional homework?
- Is she comfortable making voice recordings in the future?
- Does she want progress scores to remain completely hidden?

Until these are answered, use the defaults defined in this folder.
