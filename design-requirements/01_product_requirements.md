# Product Requirements

## 1. Product Goal

Help one beginner English learner communicate with more confidence in familiar
situations.

After using the first release, the learner should be able to:

- Understand the purpose of each activity without needing English instructions
- Practise short English answers with optional support
- Complete a low-pressure speaking activity
- Reflect on what felt easy or difficult
- Leave with one clear next step

The teacher should be able to:

- Guide the learner without spending the session typing
- Observe comprehension, fluency, interaction, repair ability, and confidence
- Choose the next lesson from real evidence
- Keep private observations outside the public website

## 2. Product Principles

1. Comfort before measurement.
2. Communication before perfect grammar.
3. One activity at a time.
4. Vietnamese explains the task; English is used for the practice.
5. The learner may skip an activity without penalty.
6. The learner controls whether personal information is recorded.
7. The website must remain simpler than the conversation it supports.

## 3. Target User

The primary user:

- Speaks Vietnamese
- Has limited English ability
- May use only a phone
- May need extra response time
- May worry about grammar or pronunciation
- Benefits from examples, sentence starters, and supportive feedback

The secondary user is the teacher/friend who prepares and guides the activities.

## 4. Version 0.1 Scope

Version 0.1 must include:

- A Vietnamese welcome and privacy notice
- “Buổi bắt đầu” onboarding and baseline flow
- One complete lesson: “Bài 1 — Giới thiệu bản thân”
- English phrase cards with optional Vietnamese explanations
- A friendly preparation timer and speaking timer
- A reflection and encouraging summary
- Automatic saving on the current device
- Manual JSON backup export and restore
- A mobile-first responsive layout
- Clear empty, loading, success, and error states

Version 0.1 must not include:

- Accounts or passwords
- A backend or database
- Cloud synchronization
- A hidden teacher dashboard
- Grades visible to the learner
- Voice recording or file upload
- AI chat or pronunciation scoring
- Streak pressure, leaderboards, or social comparison
- Analytics, advertising, or behavior tracking
- Private data committed to the repository

## 5. Information Architecture

Use four primary destinations:

```text
Trang chủ
├── Continue current activity
├── Current lesson
└── Local-save notice

Bài học
├── Buổi bắt đầu — Làm quen và tìm hiểu mục tiêu
└── Bài 1 — Giới thiệu bản thân

Luyện tập
├── Câu hỏi ngắn
├── Luyện nói có hẹn giờ
└── Ôn lại cụm từ

Tiến độ
├── Completed activities
├── Encouraging non-numerical summary
├── Export backup
└── Restore backup
```

Homework will live inside a lesson until there are enough assignments to justify
a separate destination.

## 6. Core User Journeys

### 6.1 First Visit

1. The learner sees a short Vietnamese welcome.
2. The site explains that it is not a test.
3. The site explains what stays on the device.
4. The learner can start “Buổi bắt đầu” or explore a sample lesson.
5. The site saves progress after each meaningful action.

### 6.2 Buổi Bắt Đầu

Recommended total duration: 30–40 minutes, with an optional break.

Stages:

1. Welcome and consent
2. Comfortable warm-up
3. Communication goals
4. Confidence blockers
5. Short speaking baseline
6. Simple real-life role-play
7. Correction and activity preferences
8. Reflection
9. Encouraging summary

Requirements:

- Each stage shows only one main task.
- The learner can go back without losing answers.
- Every optional field is clearly marked.
- The learner can skip a task.
- Support has three levels: keywords, questions, and sentence starters.
- The timer never turns red or frames completion as failure.

### 6.3 Bài 1 — Giới Thiệu Bản Thân

Communication goal:

> Give a one-minute introduction using at least four connected ideas.

Target phrases:

- I am currently...
- In my free time, I usually...
- I am interested in...
- Recently, I have been...
- One thing I want to improve is...

Lesson stages:

1. Goal and example
2. Five phrase cards
3. Guided questions
4. Preparation time
5. One-minute speaking activity
6. Self-reflection
7. Encouraging summary

The learner may speak without recording. The teacher listens in person or during
a call.

## 7. Feedback Requirements

Learner feedback follows this pattern:

```text
Điểm bạn làm tốt
Một cách nói tự nhiên hơn
Một mục tiêu nhỏ cho lần sau
```

Example:

```text
Bạn đã giải thích ý của mình rất rõ.

Thay vì “I very like this movie”, bạn có thể nói:
“I really like this movie.”

Lần sau, hãy thử thêm một lý do bằng “because”.
```

Avoid:

- “Wrong” or “Failed”
- Public rankings
- Negative labels such as weak or poor
- Red error screens for normal learning mistakes
- Correcting every sentence

## 8. Assessment Requirements

Assessment is private and optional. Use one internal scale consistently:

| Score | Meaning |
|---:|---|
| 0 | Not demonstrated yet |
| 1 | Uses isolated words or memorized phrases |
| 2 | Communicates with significant support |
| 3 | Communicates the main idea with occasional support |
| 4 | Communicates independently in familiar situations |

Internal dimensions:

- Comprehension
- Message formation
- Fluency
- Interaction
- Repair ability
- Confidence

Version 0.1 does not store these teacher ratings in the public application.
Teacher observations remain in a private local note.

## 9. Success Criteria

The first release is useful when:

- The learner understands how to use it without translation from the teacher.
- She can complete the flow on a phone.
- She communicates at least one complete idea in English.
- She feels equally or more comfortable at the end.
- Her progress survives a page refresh on the same browser.
- She understands that progress does not automatically move between devices.
- The teacher identifies one next learning target.
- Both people want to try another lesson.
