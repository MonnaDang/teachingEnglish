# English Communication Coach Website
## Detailed Design Specification

> **Recommended technology:** HTML, CSS, and vanilla JavaScript hosted on GitHub Pages.

You do not need TypeScript for the first version.

You may use Python as an offline helper, but normal Python code does not run directly in a standard GitHub Pages website.

---

# 1. Technology Decision

## 1.1 Recommended stack

Use:

```text
HTML
CSS
Vanilla JavaScript
JSON data files
localStorage
GitHub Pages
```

This matches your current knowledge and is enough for:

- Lessons
- Homework
- Grades
- Phrase bank
- Progress history
- Simple reports
- Cute visual design
- Mobile-friendly pages

## 1.2 Why not TypeScript yet?

TypeScript is useful for larger applications because it catches data-type errors.

However, it adds:

- A build step
- More configuration
- More syntax to learn
- Additional debugging complexity

For this project, start with JavaScript.

Move to TypeScript only when:

- The website has many modules
- Data structures become difficult to manage
- Multiple developers contribute
- JavaScript errors become a repeated problem

## 1.3 Can Python be used?

Yes, but not as the main browser language for a simple GitHub Pages website.

### Good uses of Python

Use Python offline to:

- Generate lesson JSON files
- Validate lesson data
- Convert CSV data into JSON
- Create progress reports
- Back up exported learner data
- Generate static HTML pages
- Check spelling or missing fields

### Poor first-version uses of Python

Avoid using Python for:

- Browser button handling
- Page navigation
- Form submission
- Local progress storage
- Real-time user interface updates

### Backend Python

Flask, FastAPI, or Django could provide:

- User accounts
- Cloud data storage
- File uploads
- Teacher and student synchronization
- Private login
- Server-side grading

However, GitHub Pages cannot host a normal Python backend.

A backend would require a separate hosting service and introduces:

- Authentication
- Database management
- API security
- Deployment complexity
- Privacy risk

Do not add a Python backend in version one.

---

# 2. Product Goal

The website should help one learner:

- Understand the current lesson
- Practice useful phrases
- Complete short homework
- Review teacher feedback
- See encouraging progress
- Reuse previous expressions
- Feel that practice is friendly and manageable

The website should help the teacher:

- Prepare lessons
- Assign homework
- Record grades
- Save session notes
- Review progress
- Decide the next learning target

---

# 3. Design Personality

The design should be cute, warm, calm, and friendly.

Avoid making it look:

- Childish
- Too romantic
- Like a school examination portal
- Overloaded with charts
- Too technical
- Too serious

## 3.1 Suggested visual direction

Theme:

> Small friendly study journal

Visual elements:

- Rounded cards
- Soft shadows
- Small stars, flowers, clouds, or speech bubbles
- Friendly empty-state illustrations
- Progress represented by growing plants or collected stars
- Gentle button animations
- Soft section separators
- Comfortable white space

## 3.2 Suggested color palette

Use CSS variables so colors can be changed easily.

```css
:root {
  --color-background: #fffaf7;
  --color-surface: #ffffff;
  --color-primary: #ff8fa3;
  --color-primary-soft: #ffe4ea;
  --color-secondary: #8ecae6;
  --color-secondary-soft: #e6f5fb;
  --color-accent: #ffd166;
  --color-success: #95d5b2;
  --color-warning: #f6bd60;
  --color-danger: #ef6f6c;
  --color-text: #3f3a3a;
  --color-text-muted: #777070;
  --color-border: #eee5e1;

  --radius-small: 10px;
  --radius-medium: 16px;
  --radius-large: 24px;

  --shadow-card: 0 8px 24px rgba(80, 60, 60, 0.08);
}
```

## 3.3 Typography

Use readable fonts.

Recommended:

```text
Headings: Nunito
Body: Inter or system font
```

Fallback:

```css
font-family: Inter, Arial, sans-serif;
```

## 3.4 Cute but respectful

Use cute decorative elements around:

- Lesson completion
- Homework submission
- Weekly progress
- Empty states
- Encouraging feedback

Do not use romantic messages by default.

Prefer:

- Nice work!
- You completed today’s practice.
- One small step forward.
- Let us try once more.
- Your answer was clearer this time.

Avoid:

- You did this for me.
- Do not disappoint me.
- I miss your homework.
- Prove that you care.

---

# 4. Main Navigation Tabs

Recommended tabs:

1. Home
2. Lessons
3. Practice
4. Homework
5. Grades
6. Phrase Bank
7. Progress
8. Settings

For mobile, use a bottom navigation bar with the five most important tabs:

```text
Home
Lessons
Practice
Homework
Progress
```

Place less-used pages in a menu:

```text
Grades
Phrase Bank
Settings
About
```

---

# 5. Website Page Specifications

# 5.1 Home Dashboard

## Purpose

Give the learner one clear next action.

## Main sections

### Greeting card

Display:

- Friendly greeting
- Current learning target
- Short encouraging message

Example:

```text
Good evening 🌷

This week’s goal:
Give longer answers and ask one question back.
```

### Continue lesson card

Display:

- Current lesson title
- Completion percentage
- Continue button
- Estimated duration

### Homework status

Display:

- Pending homework
- Due date if used
- Estimated duration
- Submission status

### Quick practice

Display one random question.

Example:

> What was the best part of your day?

Buttons:

- Start speaking
- Show useful phrases
- Try another question

### Recent achievement

Examples:

- Completed three lessons
- Asked five follow-up questions
- Used a repair phrase
- Submitted homework twice

## Functions

### `renderHomePage()`

Responsibility:

- Clear the main content area
- Load current learner progress
- Render greeting
- Render current lesson
- Render homework summary
- Render quick practice
- Render recent achievement

Input:

```js
None
```

Output:

```js
Rendered HTML
```

Dependencies:

- `getLearnerProfile()`
- `getCurrentLesson()`
- `getPendingHomework()`
- `getRecentAchievement()`

### `getGreetingByTime()`

Responsibility:

Return a greeting based on local time.

Example output:

```text
Good morning
Good afternoon
Good evening
```

### `getCurrentLesson()`

Responsibility:

- Read all lessons
- Read learner progress
- Return the first incomplete lesson
- Return the most recently opened lesson when partially complete

### `getRecentAchievement()`

Responsibility:

Return one meaningful recent achievement.

Priority:

1. New lesson completion
2. Homework completion
3. Improved speaking score
4. New phrase mastery
5. Practice streak

---

# 5.2 Lessons Page

## Purpose

Show the learning path and available lessons.

## Sections

### Current path

Display lesson groups:

- Getting started
- Daily conversation
- Keeping conversations going
- Telling stories
- Giving opinions
- Real-life situations

### Lesson card

Each card displays:

- Lesson number
- Title
- Communication goal
- Estimated time
- Status
- Completion indicator

Statuses:

```text
Locked
Available
In progress
Completed
Review recommended
```

## Functions

### `renderLessonsPage()`

Responsibility:

- Load lesson metadata
- Group lessons by module
- Render lesson cards
- Show lesson status
- Attach click handlers

### `openLesson(lessonId)`

Responsibility:

- Load lesson data
- Save last-opened lesson
- Render lesson detail page
- Restore previous progress

### `calculateLessonStatus(lessonId)`

Responsibility:

Return one status based on:

- Prerequisite completion
- Saved progress
- Review schedule

### `markLessonComplete(lessonId)`

Responsibility:

- Validate required lesson steps
- Save completion date
- Update progress
- Unlock next lesson
- Create achievement
- Display completion screen

---

# 5.3 Lesson Detail Page

## Purpose

Guide the learner through one structured lesson.

## Lesson sections

1. Goal
2. Warm-up
3. Useful phrases
4. Examples
5. Guided practice
6. Free speaking
7. Reflection
8. Teacher feedback
9. Homework

## Functions

### `renderLessonHeader(lesson)`

Displays:

- Lesson title
- Lesson number
- Goal
- Duration
- Current progress

### `renderPhraseCards(phrases)`

Displays each phrase with:

- Phrase pattern
- Meaning
- Example
- Optional Vietnamese note
- Favorite button
- Practised indicator

### `togglePhraseFavorite(phraseId)`

Responsibility:

- Add or remove the phrase from favorites
- Save to localStorage
- Update the favorite icon

### `completeLessonStep(lessonId, stepId)`

Responsibility:

- Mark one lesson step complete
- Save completion
- Update progress bar
- Unlock the next step if sequential mode is enabled

### `saveLessonReflection(lessonId)`

Save:

- What was easy
- What was difficult
- Most useful phrase
- Confidence rating
- Personal note

### `submitLessonCompletion(lessonId)`

Validate:

- Required sections completed
- Reflection saved
- Final task marked complete

Then:

- Mark lesson complete
- Update total progress
- Suggest homework

---

# 5.4 Practice Page

## Purpose

Provide short independent speaking practice.

## Practice modes

### Random question

Show one conversation question.

### Timed response

Provide:

- Question
- Preparation timer
- Speaking timer
- Optional support phrases

### Picture description

Display a picture and prompts:

- What can you see?
- What may be happening?
- How might the person feel?
- What may happen next?

### Story builder

Show five steps:

```text
Where were you?
Who was there?
What happened?
What was the result?
How did you feel?
```

### Follow-up question trainer

Display a statement.

Learner writes or says:

```text
Reaction + related question
```

### Repair phrase trainer

Display a communication problem.

Example:

```text
You do not understand one word.
What can you say?
```

## Functions

### `renderPracticePage()`

Responsibility:

- Render practice mode selector
- Load last selected mode
- Show recent practice result

### `selectPracticeMode(mode)`

Responsibility:

- Save selected mode
- Clear previous task
- Render the correct practice component

### `getRandomPracticeQuestion(filters)`

Filters may include:

- Topic
- Difficulty
- Communication function
- Previously used questions

Avoid showing the same question repeatedly.

### `startPreparationTimer(seconds)`

Responsibilities:

- Display countdown
- Disable answer button temporarily
- Enable speaking state after countdown

### `startSpeakingTimer(seconds)`

Responsibilities:

- Display speaking timer
- Allow pause or stop
- Save completed speaking duration

### `showHint(promptId)`

Show only one hint at a time.

Hint levels:

1. Useful phrase
2. Sentence starter
3. Example answer

### `savePracticeResult(result)`

Save:

- Practice type
- Prompt ID
- Duration
- Self-rating
- Used phrases
- Personal note
- Date

---

# 5.5 Homework Page

## Purpose

Show assigned homework, allow submission, and show teacher feedback.

## Homework tabs

- To do
- Submitted
- Reviewed
- Optional practice

## Homework card

Display:

- Homework title
- Related lesson
- Instructions
- Estimated duration
- Due date
- Submission type
- Status

Submission types:

- Text
- Checklist
- Self-rating
- External voice-file link
- In-person completion
- Multiple short answers

A public GitHub Pages site should not store private voice files directly.

## Functions

### `renderHomeworkPage(filter)`

Responsibility:

- Load all homework
- Apply status filter
- Render homework cards
- Show empty state when no tasks exist

### `openHomework(homeworkId)`

Responsibility:

- Load homework details
- Render instructions
- Load draft submission
- Display target phrases
- Show grading criteria

### `saveHomeworkDraft(homeworkId, answer)`

Responsibility:

- Save unfinished text locally
- Save last-edited timestamp
- Display saved state

### `submitHomework(homeworkId)`

Validate:

- Required fields are complete
- Reflection is complete when required

Then:

- Save submission
- Set status to `submitted`
- Record submission time
- Display confirmation

### `resubmitHomework(homeworkId)`

Responsibility:

- Preserve previous version
- Create a new attempt
- Increment attempt number
- Save improvement note

### `getHomeworkStatus(homeworkId)`

Possible outputs:

```text
not-started
draft
submitted
reviewed
resubmission-requested
completed
```

---

# 5.6 Grades Page

## Purpose

Show supportive performance feedback.

The grade system should emphasize communication and effort.

## Grade categories

| Category | Weight |
|---|---:|
| Completion | 30% |
| Communication success | 30% |
| Target phrase usage | 25% |
| Reflection and improvement | 15% |

## Display format

Show:

- Overall score
- Category breakdown
- Teacher note
- One success
- One improvement
- One next target

Avoid displaying a red failure state for ordinary mistakes.

## Functions

### `renderGradesPage()`

Responsibility:

- Load reviewed homework
- Load lesson feedback
- Display latest grade
- Display historical grade cards
- Display category trend

### `calculateHomeworkGrade(criteria)`

Formula:

```js
total =
  completion * 0.30 +
  communication * 0.30 +
  targetPhrases * 0.25 +
  reflection * 0.15;
```

Each input should be normalized to 0–100.

### `getGradeLabel(score)`

Suggested labels:

| Score | Label |
|---:|---|
| 90–100 | Excellent practice |
| 75–89 | Strong progress |
| 60–74 | Good attempt |
| 40–59 | Keep practising |
| 0–39 | Let us review together |

### `saveTeacherFeedback(submissionId, feedback)`

Save:

- Category scores
- Positive feedback
- Main improvement
- Corrected example
- Next target
- Review date

### `renderGradeTrend()`

Version one should use:

- Simple bars
- Small cards
- No complex charting library

Possible trends:

- Homework completion
- Communication score
- Target phrase usage
- Confidence rating

---

# 5.7 Phrase Bank Page

## Purpose

Allow the learner to review useful expressions.

## Phrase categories

- Start
- Answer
- Extend
- React
- Ask back
- Clarify
- Repair
- Close
- Storytelling
- Opinion
- Planning

## Phrase card fields

- Phrase
- Meaning
- Example
- Category
- Difficulty
- Favorite state
- Times practised
- Last practised
- Confidence level

## Functions

### `renderPhraseBankPage()`

Responsibility:

- Load all phrases
- Render search
- Render category filters
- Render favorite filter
- Render phrase cards

### `filterPhrases(query, category, favoritesOnly)`

Responsibility:

Return phrases matching all selected filters.

### `markPhrasePractised(phraseId)`

Responsibility:

- Increment practice count
- Update last-practised date
- Update mastery status

### `updatePhraseConfidence(phraseId, level)`

Levels:

```text
New
Recognize
Can use with help
Can use independently
```

### `getReviewPhrases()`

Return phrases that:

- Have low confidence
- Have not been reviewed recently
- Were used incorrectly
- Belong to the current lesson

---

# 5.8 Progress Page

## Purpose

Show meaningful improvement without overwhelming the learner.

## Progress cards

- Lessons completed
- Homework completed
- Favorite phrases
- Current communication target
- Longest speaking duration
- Follow-up questions used
- Repair phrases used
- Confidence trend

## Functions

### `renderProgressPage()`

Responsibility:

- Load lesson progress
- Load homework history
- Load practice results
- Load assessment history
- Render summary cards
- Render recent milestones

### `calculateOverallProgress()`

Recommended formula:

```text
Lesson completion: 40%
Homework completion: 25%
Practice activity: 20%
Review activity: 15%
```

Do not mix this value with English proficiency.

### `compareAssessments(oldAssessment, newAssessment)`

Compare:

- Comprehension
- Message formation
- Fluency
- Interaction
- Repair ability
- Confidence
- Speaking duration
- Follow-up questions
- Vietnamese switches

### `generateProgressMessage(progressData)`

Examples:

- You are speaking for longer than before.
- You used more follow-up questions this week.
- Your homework completion is consistent.
- Let us practise repair phrases again.

The message should be evidence-based.

---

# 5.9 Settings Page

## Purpose

Allow personalization and privacy control.

## Settings

- Learner display name
- Theme
- Font size
- Sound effects
- Reduced animation
- Show or hide grades
- Show or hide streak
- Export data
- Import data
- Reset local data

## Functions

### `renderSettingsPage()`

Responsibility:

- Load saved settings
- Render controls
- Attach change handlers

### `saveSetting(key, value)`

Responsibility:

- Validate setting
- Save to localStorage
- Apply immediately when possible

### `exportLearnerData()`

Responsibility:

- Collect all local data
- Create downloadable JSON
- Exclude private data not selected by the user

### `importLearnerData(file)`

Responsibilities:

- Validate JSON structure
- Show import summary
- Ask before replacing existing data
- Back up current data first

### `resetAllData()`

Responsibilities:

- Show clear warning
- Require explicit confirmation
- Remove local application data
- Reload initial state

---

# 6. Teacher Mode

For version one, teacher mode can be a separate page protected only by a simple local setting.

Important:

> A frontend password is not real security.

Do not store sensitive information in a public repository.

## Teacher functions

- Create lesson
- Assign homework
- Enter grade
- Write feedback
- View learner progress
- Export data
- Import reviewed data

## Recommended version-one approach

Use separate JSON templates manually.

Workflow:

```text
Teacher edits lesson JSON
→ commits to GitHub
→ GitHub Pages updates
→ learner completes tasks locally
→ learner exports progress JSON
→ teacher reviews locally
→ teacher returns feedback JSON
```

This is not automatic, but it is simple and private enough for an early prototype.

---

# 7. Application Architecture

## 7.1 Folder structure

```text
english-communication-coach/
│
├─ index.html
├─ README.md
│
├─ assets/
│  ├─ images/
│  ├─ icons/
│  └─ illustrations/
│
├─ css/
│  ├─ variables.css
│  ├─ base.css
│  ├─ layout.css
│  ├─ components.css
│  ├─ pages.css
│  └─ responsive.css
│
├─ js/
│  ├─ app.js
│  ├─ router.js
│  ├─ storage.js
│  ├─ data-loader.js
│  ├─ utils.js
│  │
│  ├─ components/
│  │  ├─ navbar.js
│  │  ├─ modal.js
│  │  ├─ progress-bar.js
│  │  ├─ phrase-card.js
│  │  ├─ lesson-card.js
│  │  ├─ homework-card.js
│  │  └─ feedback-card.js
│  │
│  └─ pages/
│     ├─ home.js
│     ├─ lessons.js
│     ├─ lesson-detail.js
│     ├─ practice.js
│     ├─ homework.js
│     ├─ grades.js
│     ├─ phrase-bank.js
│     ├─ progress.js
│     └─ settings.js
│
├─ data/
│  ├─ lessons.json
│  ├─ phrases.json
│  ├─ practice-prompts.json
│  ├─ homework.json
│  └─ default-profile.json
│
└─ tools/
   ├─ validate_data.py
   ├─ generate_lesson.py
   └─ export_report.py
```

---

# 8. Core JavaScript Modules

# 8.1 `app.js`

## Purpose

Initialize the application.

## Functions

### `initApp()`

Execution order:

```text
Load settings
→ initialize storage
→ load data files
→ initialize router
→ render navigation
→ render current page
```

### `handleAppError(error)`

Responsibilities:

- Log technical details to the console
- Show a friendly message
- Provide retry button
- Avoid exposing sensitive data

### `registerGlobalEvents()`

Register:

- Navigation clicks
- Back button
- Theme changes
- Modal close events
- Data export
- Data import

---

# 8.2 `router.js`

## Purpose

Switch between pages without reloading the full website.

## Functions

### `navigateTo(route, params = {})`

Responsibilities:

- Update URL hash
- Save current route
- Render selected page
- Scroll to top

Example routes:

```text
#/home
#/lessons
#/lesson?id=lesson-001
#/practice
#/homework
#/grades
#/phrases
#/progress
#/settings
```

### `parseRoute()`

Return:

```js
{
  page: "lesson",
  params: {
    id: "lesson-001"
  }
}
```

### `renderRoute()`

Map the current route to the correct page-render function.

### `handleUnknownRoute()`

Display:

- Page not found
- Return home button

---

# 8.3 `storage.js`

## Purpose

Manage browser localStorage safely.

## Storage keys

```js
const STORAGE_KEYS = {
  PROFILE: "ecc_profile",
  SETTINGS: "ecc_settings",
  LESSON_PROGRESS: "ecc_lesson_progress",
  HOMEWORK_SUBMISSIONS: "ecc_homework_submissions",
  PRACTICE_RESULTS: "ecc_practice_results",
  PHRASE_PROGRESS: "ecc_phrase_progress",
  ASSESSMENTS: "ecc_assessments",
  TEACHER_FEEDBACK: "ecc_teacher_feedback"
};
```

## Functions

### `saveData(key, value)`

Responsibilities:

- Convert value to JSON
- Catch storage errors
- Save version metadata

### `loadData(key, fallback)`

Responsibilities:

- Read data
- Parse JSON
- Return fallback on failure
- Validate basic structure

### `removeData(key)`

Remove one stored item.

### `clearAppData()`

Remove only application keys.

Do not clear unrelated website data.

### `createBackup()`

Return one combined backup object.

---

# 8.4 `data-loader.js`

## Purpose

Load static JSON files.

## Functions

### `loadJson(path)`

Responsibilities:

- Fetch file
- Check HTTP result
- Parse JSON
- Throw a readable error

### `loadAllContent()`

Load:

- Lessons
- Phrases
- Practice prompts
- Homework templates
- Default profile

### `validateLoadedContent(content)`

Check:

- Required IDs exist
- IDs are unique
- Required fields exist
- Lesson references are valid
- Homework references valid lessons

---

# 8.5 `utils.js`

## Functions

### `formatDate(dateString)`

Return a friendly date.

### `generateId(prefix)`

Example:

```text
submission-20260725-001
```

### `clamp(value, min, max)`

Keep score within a valid range.

### `shuffleArray(items)`

Randomize practice prompts.

### `escapeHtml(text)`

Prevent text injection when rendering user input.

### `debounce(callback, delay)`

Reduce excessive save operations while typing.

### `calculatePercentage(value, maximum)`

Return a safe 0–100 percentage.

---

# 9. Data Models

# 9.1 Lesson model

```json
{
  "id": "lesson-001",
  "moduleId": "module-001",
  "title": "Introduce Yourself Naturally",
  "description": "Build a clear one-minute introduction.",
  "durationMinutes": 35,
  "difficulty": "beginner",
  "objective": "Introduce yourself using four connected ideas.",
  "communicationFunctions": [
    "answer",
    "extend"
  ],
  "phrases": [
    {
      "id": "phrase-001",
      "pattern": "I am currently...",
      "example": "I am currently working as a designer.",
      "note": "Use this for your current work or activity."
    }
  ],
  "warmupQuestions": [],
  "guidedPractice": [],
  "freePractice": {
    "instruction": "",
    "successCriteria": []
  },
  "reflectionQuestions": [],
  "homeworkId": "homework-001"
}
```

# 9.2 Homework model

```json
{
  "id": "homework-001",
  "lessonId": "lesson-001",
  "title": "Record Your Introduction",
  "description": "Create a one-minute self-introduction.",
  "estimatedMinutes": 10,
  "submissionType": "text-reflection",
  "instructions": [
    "Prepare four main ideas.",
    "Use at least two target phrases.",
    "Record your answer twice.",
    "Write what improved in the second attempt."
  ],
  "requiredFields": [
    "reflection",
    "usedPhrases"
  ],
  "gradingCriteria": {
    "completion": 30,
    "communication": 30,
    "targetPhrases": 25,
    "reflection": 15
  }
}
```

# 9.3 Homework submission model

```json
{
  "id": "submission-001",
  "homeworkId": "homework-001",
  "attempt": 1,
  "status": "submitted",
  "submittedAt": "2026-07-25T10:00:00+07:00",
  "textAnswer": "",
  "reflection": "My second answer was smoother.",
  "usedPhrases": [
    "I am currently...",
    "In my free time..."
  ],
  "selfRating": 3
}
```

# 9.4 Grade model

```json
{
  "submissionId": "submission-001",
  "reviewedAt": "2026-07-26T10:00:00+07:00",
  "scores": {
    "completion": 100,
    "communication": 75,
    "targetPhrases": 80,
    "reflection": 90
  },
  "totalScore": 84,
  "positiveFeedback": "Your introduction had a clear structure.",
  "mainImprovement": "Connect the last two sentences more naturally.",
  "correctedExample": "Recently, I have been learning photography because I enjoy capturing small moments.",
  "nextTarget": "Add one reason after each main answer."
}
```

# 9.5 Learner profile model

```json
{
  "displayName": "Learner",
  "currentGoal": "Speak more confidently in daily conversations.",
  "preferredCorrectionMode": "review",
  "weeklyTargetMinutes": 60,
  "showGrades": true,
  "showStreak": false,
  "theme": "soft-pink",
  "createdAt": "2026-07-25T09:00:00+07:00"
}
```

---

# 10. Cute Component Specifications

# 10.1 Progress flower

Purpose:

Represent lesson progress as a flower growing.

States:

```text
0%: Seed
25%: Sprout
50%: Small plant
75%: Bud
100%: Flower
```

Function:

### `getProgressFlowerState(percent)`

Return:

```text
seed
sprout
plant
bud
flower
```

Keep this decorative. Do not make it the only progress indicator.

# 10.2 Achievement stars

Award stars for actions:

- Complete a lesson
- Submit homework
- Try a second attempt
- Use a repair phrase
- Ask follow-up questions
- Complete a monthly review

Do not award stars based only on perfect grammar.

# 10.3 Friendly empty states

Examples:

Homework:

> No homework is waiting. Enjoy a small break 🌿

Grades:

> Your reviewed work will appear here.

Phrase bank:

> Save useful phrases and they will appear here.

# 10.4 Completion animation

Use a small CSS animation:

- Star appears
- Card rises slightly
- Soft message fades in

Respect reduced-motion settings.

---

# 11. Privacy and Security Rules

## Never commit to a public repository

- Real name without permission
- Private conversation details
- Voice recordings
- Sensitive grades
- Relationship notes
- Workplace information
- Private personal reflections

## localStorage limitations

localStorage is:

- Stored on one browser
- Not synchronized automatically
- Visible to anyone using that browser profile
- Lost if browser data is cleared
- Not encrypted

Treat it as convenient storage, not secure storage.

## Safe version-one data

Store locally:

- Lesson completion
- Homework text
- Self-ratings
- Phrase favorites
- Basic teacher feedback
- Non-sensitive progress data

---

# 12. Python Helper Tools

Python can support content maintenance.

## `validate_data.py`

Purpose:

Check JSON files before publishing.

Checks:

- Valid JSON syntax
- Unique IDs
- Required fields
- Valid lesson references
- Grade weights total 100
- No missing phrase references

## `generate_lesson.py`

Purpose:

Create a new lesson template.

Input:

```text
Lesson ID
Title
Objective
Duration
Module
```

Output:

```text
A new JSON lesson file
```

## `export_report.py`

Purpose:

Read exported progress JSON and create:

- Markdown progress report
- CSV summary
- Simple charts
- Teacher review file

Python remains an offline tool.

The website itself remains HTML, CSS, and JavaScript.

---

# 13. Version Plan

# Version 0.1 — Static prototype

Build:

- Home page
- Lessons page
- One lesson
- Phrase cards
- Basic navigation
- Cute theme

Do not build grading yet.

# Version 0.2 — Homework

Add:

- Homework list
- Homework detail
- Draft saving
- Submission
- Local status

# Version 0.3 — Grades and feedback

Add:

- Grade calculation
- Teacher feedback cards
- Corrected sentence display
- Next target

# Version 0.4 — Practice

Add:

- Random questions
- Timed answers
- Follow-up question trainer
- Reflection

# Version 0.5 — Progress

Add:

- Lesson progress
- Homework completion
- Phrase confidence
- Assessment comparison
- Data export and import

# Version 1.0 — Stable personal tool

Requirements:

- Mobile friendly
- No major data-loss bug
- Content separated from code
- Import and export tested
- Privacy reviewed
- Three real lessons tested
- Learner feedback applied

---

# 14. Development Sequence

## Step 1 — Create static layout

Create:

- Header
- Navigation
- Main content
- Footer
- Mobile layout

## Step 2 — Create theme

Implement:

- CSS variables
- Rounded cards
- Buttons
- Forms
- Progress styles
- Responsive spacing

## Step 3 — Create routing

Implement hash routing.

Test:

```text
Home
Lessons
Homework
Grades
Progress
```

## Step 4 — Create data loader

Load one JSON lesson.

Render:

- Title
- Goal
- Phrases
- Questions

## Step 5 — Add localStorage

Save:

- Current lesson
- Completed steps
- Reflection
- Favorites

## Step 6 — Add homework

Create:

- Homework list
- Submission form
- Draft saving
- Status display

## Step 7 — Add grade display

Create:

- Score breakdown
- Feedback
- Corrected sentence
- Next target

## Step 8 — Add import and export

Test backup and restoration before collecting real progress.

## Step 9 — Test with actual learner

Observe:

- Is navigation clear?
- Are instructions too long?
- Are buttons easy to find?
- Does homework feel manageable?
- Is the grade helpful or stressful?
- Is the cute style comfortable?

## Step 10 — Simplify

Remove features that are not being used.

---

# 15. Minimum Viable Website

The first useful release needs only:

- [ ] Home dashboard
- [ ] Three lesson cards
- [ ] One complete lesson page
- [ ] Phrase bank
- [ ] Homework page
- [ ] Homework submission form
- [ ] Grade feedback card
- [ ] Progress summary
- [ ] localStorage
- [ ] Export and import
- [ ] Mobile layout
- [ ] Cute but neutral theme

Do not add yet:

- [ ] User accounts
- [ ] Cloud database
- [ ] AI chatbot
- [ ] Automatic pronunciation grading
- [ ] Private voice storage
- [ ] Complex statistics
- [ ] Real-time teacher synchronization
- [ ] Python backend

---

# 16. Acceptance Tests

## Navigation

- [ ] Every tab opens correctly
- [ ] Browser back button works
- [ ] Page refresh preserves route
- [ ] Mobile navigation is usable

## Lessons

- [ ] Lesson JSON loads correctly
- [ ] Phrases display correctly
- [ ] Progress is saved
- [ ] Completion unlocks the next lesson

## Homework

- [ ] Draft survives refresh
- [ ] Required fields are validated
- [ ] Submission changes status
- [ ] Resubmission preserves previous attempt

## Grades

- [ ] Grade weights calculate correctly
- [ ] Score stays between 0 and 100
- [ ] Feedback displays correctly
- [ ] Learner can hide numerical scores

## Storage

- [ ] Export produces valid JSON
- [ ] Import restores progress
- [ ] Invalid import is rejected
- [ ] Reset requires confirmation

## Privacy

- [ ] No private data exists in the repository
- [ ] No voice file is uploaded automatically
- [ ] User input is escaped before rendering
- [ ] Export contents are visible before sharing

## Accessibility

- [ ] Buttons are keyboard accessible
- [ ] Text contrast is readable
- [ ] Font size is comfortable
- [ ] Reduced motion is supported
- [ ] Form labels are present

---

# 17. Final Technical Recommendation

Start with:

```text
HTML + CSS + vanilla JavaScript
GitHub Pages
JSON lesson files
localStorage
Optional Python maintenance scripts
```

Do not use TypeScript yet.

Do not use a Python backend yet.

The correct first architecture is:

```text
Static content
+ browser interaction
+ local progress storage
+ manual export/import
```

This is enough to validate whether the learning method is useful.

After the website has been used for several real lessons, consider:

- TypeScript for better code safety
- A build system
- Authentication
- Cloud synchronization
- Python backend
- Automatic teacher-student data exchange

The website should remain a tool supporting real communication practice.

It should not become the project that prevents communication practice from starting.
