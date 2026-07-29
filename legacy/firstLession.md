# First Lesson Web Design

## Project Goal

> Help my friend become more confident communicating in English.

The first lesson is mainly a **discovery and confidence-building session**, not a grammar lesson or examination.

At the end of the first lesson, the website should help me understand:

* Why she wants to improve her English
* Where she expects to use English
* What she can currently communicate
* What causes her to hesitate
* Which topics she enjoys
* How she prefers to learn
* How she wants mistakes to be corrected
* What the next four lessons should focus on

---

# 1. Design Philosophy

Because I naturally think like an engineer, I may want to measure everything, show scores, and create a detailed system.

However, the student should not feel like she is being tested.

The website should therefore have two different experiences:

## Student Experience

The student sees:

* Friendly instructions
* Simple questions
* Cute illustrations
* Encouraging feedback
* One activity at a time
* No harsh scores
* No complicated dashboards
* No red error indicators

## Teacher Experience

I privately see:

* Baseline scores
* Observations
* Common mistakes
* Confidence blockers
* Lesson recommendations
* Suggested homework
* Progress history

## Core Rule

> The student-facing interface should feel soft and simple.
> The internal teacher system can be structured and detailed.

---

# 2. Recommended Technology

For the first version, TypeScript is not required.

Use:

```text
Frontend:
- HTML
- CSS
- Vanilla JavaScript

Storage:
- Browser localStorage

Optional future backend:
- Python Flask
- SQLite database
```

## MVP Architecture

```text
Browser
│
├── HTML
│   └── Page structure
│
├── CSS
│   └── Cute and responsive interface
│
├── JavaScript
│   ├── Lesson navigation
│   ├── Answer storage
│   ├── Timer
│   ├── Teacher observations
│   └── Lesson summary generation
│
└── localStorage
    ├── Student profile
    ├── Lesson answers
    ├── Teacher notes
    └── Homework
```

Do not build a Python backend immediately.

First validate that:

* She enjoys using the website
* The lesson flow feels natural
* The questions are useful
* The assessment is not stressful

Add Flask and a database only after the lesson format works.

---

# 3. Visual Style

## Overall Feeling

The interface should feel:

* Friendly
* Calm
* Light
* Playful
* Supportive
* Personal, but not overly romantic
* Easy to use on a phone

Avoid making the website look like:

* A school examination
* A corporate training portal
* A technical dashboard
* A dating website
* A childish application

## Suggested Theme

```css
:root {
    --background: #fffaf7;
    --surface: #ffffff;
    --primary: #f28b82;
    --primary-soft: #ffe2de;
    --secondary: #8ab4f8;
    --secondary-soft: #e8f0fe;
    --success: #81c995;
    --text-main: #3c4043;
    --text-soft: #70757a;
    --border: #eee7e3;
}
```

## Decorative Elements

Use small illustrations such as:

* Speech bubbles
* Stars
* Small clouds
* Books
* Coffee cups
* Animals using simple English phrases
* A small progress flower

Do not fill the interface with hearts. Since she is also the student, the learning environment should not create emotional pressure.

---

# 4. First Lesson Overview

## Lesson Name

```text
Lesson 1 — Let’s Start Talking
```

## Student Message

```text
Today is not a test.

I just want to understand how you use English, what you enjoy, and what I can do to make our lessons comfortable and useful.

You do not need perfect grammar. Just try to communicate your idea.
```

## Lesson Duration

```text
Recommended duration: 45–60 minutes
```

## Lesson Flow

```text
1. Welcome
2. Comfortable warm-up
3. English goals
4. Confidence blockers
5. Speaking activity
6. Real-life role-play
7. Learning preferences
8. Reflection
9. Lesson summary
10. Small homework
```

---

# 5. Page Structure

The first lesson can be implemented as one HTML page with several lesson cards.

```text
first-lesson.html
│
├── Header
├── Progress indicator
├── Lesson stage container
│   ├── Welcome stage
│   ├── Warm-up stage
│   ├── Goal stage
│   ├── Confidence stage
│   ├── Speaking stage
│   ├── Role-play stage
│   ├── Preference stage
│   ├── Reflection stage
│   └── Summary stage
├── Previous button
├── Continue button
└── Hidden teacher panel
```

---

# 6. Mobile Wireframe

```text
┌─────────────────────────────┐
│  🌱 Let's Start Talking     │
│                             │
│  Lesson 1                   │
│  ● ● ● ○ ○ ○ ○ ○           │
├─────────────────────────────┤
│                             │
│  How was your day?          │
│                             │
│  You can answer with one    │
│  sentence or tell me more.  │
│                             │
│  ┌───────────────────────┐  │
│  │ Type a small note...  │  │
│  └───────────────────────┘  │
│                             │
│  🎤 Speaking activity       │
│                             │
│  Teacher observation:       │
│  [Hidden from student]      │
│                             │
├─────────────────────────────┤
│  Back              Continue │
└─────────────────────────────┘
```

---

# 7. Stage 1 — Welcome

## Goal

Make her understand that the lesson is safe and is not an examination.

## Student Interface

Display:

```text
Welcome to our first English session!

Today we will:

- Talk about things you like
- Discover when you want to use English
- Try a small conversation
- Choose what we should learn next

There is no score you need to pass.
```

## Buttons

```text
[I'm ready]
[Let me see today's activities]
```

## Teacher Reminder

Before beginning:

* Do not correct every mistake
* Do not immediately explain grammar
* Let her finish her sentences
* Avoid comparing her with other learners
* Give her time to think
* Keep the first questions easy

---

# 8. Stage 2 — Comfortable Warm-Up

## Goal

Observe her natural response without making her nervous.

## Activity Format

Ask one question at a time.

### Question 1

```text
How was your day?
```

Suggested support:

```text
My day was...
Today I...
I feel...
```

### Question 2

```text
What do you usually do after work or school?
```

Suggested support:

```text
I usually...
After work, I...
Sometimes I...
```

### Question 3

```text
What is something you enjoy doing?
```

Suggested support:

```text
I enjoy...
I like...
My favorite activity is...
```

## Student Controls

```text
[Show me an example]
[Give me some words]
[I want to try by myself]
```

These buttons help identify how much support she prefers.

## Teacher Observation Fields

Each question should include a hidden teacher observation panel.

```text
Understanding:
[1] [2] [3] [4] [5]

Response speed:
[1] [2] [3] [4] [5]

Sentence length:
- One word
- Short phrase
- One sentence
- Several sentences

Support needed:
- No support
- Vocabulary hint
- Sentence starter
- Vietnamese explanation
- Full example

Confidence:
[1] [2] [3] [4] [5]

Teacher note:
[________________________________]
```

---

# 9. Stage 3 — Communication Goals

## Main Question

```text
When would you most like to communicate in English?
```

## Selection Cards

Allow multiple selections.

```text
💬 Everyday conversations

✈️ Traveling

💼 Work and meetings

🎤 Presentations

🎬 Understanding videos

🧑‍🤝‍🧑 Meeting new people

📱 Texting and social media

📝 Writing messages or emails

🎯 Something else
```

## Follow-Up Question

```text
Imagine your English becomes better after three months.

What would you like to be able to do?
```

Text field placeholder:

```text
Example: I want to talk for five minutes without becoming stuck.
```

## Goal Conversion

The teacher can convert her answer into a measurable goal.

Example:

```text
Student answer:
“I want to speak more naturally.”

Teacher-defined goal:
“Maintain a five-minute conversation about familiar topics with fewer than three long pauses.”
```

## Teacher Fields

```text
Primary communication goal:
[________________________________]

Important real-life situation:
[________________________________]

Three-month outcome:
[________________________________]

Priority:
- High
- Medium
- Low
```

---

# 10. Stage 4 — Confidence Blockers

## Main Question

```text
What feels most difficult when you speak English?
```

## Selection Options

```text
I am afraid of making grammar mistakes.

I cannot remember words quickly.

I understand the question, but I cannot answer quickly.

I am worried about my pronunciation.

I do not know how to continue a conversation.

I feel nervous when someone listens to me.

I need more listening practice.

I am not sure yet.
```

## Follow-Up Scale

```text
How comfortable do you currently feel speaking English?
```

```text
1 — Very nervous
2 — A little nervous
3 — Sometimes comfortable
4 — Mostly comfortable
5 — Very comfortable
```

Do not show the result as a grade.

Instead, respond with:

```text
Thank you. This helps us choose activities that feel comfortable and useful.
```

## Teacher Logic

```javascript
if (blocker === "grammar") {
    recommend("Fluency-first activities");
    correctionMode("Delayed correction");
}

if (blocker === "vocabulary") {
    recommend("Topic vocabulary and sentence starters");
}

if (blocker === "response-speed") {
    recommend("Fast question-and-answer drills");
}

if (blocker === "pronunciation") {
    recommend("Short pronunciation practice");
}

if (blocker === "conversation-continuation") {
    recommend("Follow-up question patterns");
}

if (blocker === "listening") {
    recommend("Short listening and response activities");
}
```

---

# 11. Stage 5 — Speaking Baseline

## Goal

Observe how she communicates an idea for approximately one minute.

## Activity

```text
Choose one topic to talk about.
```

Topic cards:

```text
🍜 A food you like

🎬 A movie or video you watched

📍 A place you enjoy

🎵 A song or singer you like

🌤️ Something you did recently
```

## Instructions

```text
Try to talk for 30–60 seconds.

You can pause and think.

You can use the support button when you need help.
```

## Support Levels

### Level 1 — Keywords

Example for food:

```text
name
taste
place
with whom
why you like it
```

### Level 2 — Questions

```text
What is the food called?
What does it taste like?
Where do you usually eat it?
Why do you like it?
```

### Level 3 — Sentence Starters

```text
One food I really like is...
It tastes...
I usually eat it...
I like it because...
```

## Timer

Use a friendly timer:

```text
00:00 / 01:00
```

Do not make the timer red when time finishes.

Display:

```text
Nice! You communicated your idea.
```

## Teacher Assessment

```text
Message clarity:
[1] [2] [3] [4] [5]

Fluency:
[1] [2] [3] [4] [5]

Vocabulary:
[1] [2] [3] [4] [5]

Sentence formation:
[1] [2] [3] [4] [5]

Pronunciation clarity:
[1] [2] [3] [4] [5]

Confidence:
[1] [2] [3] [4] [5]

Longest continuous speaking time:
[____ seconds]

Repeated difficulty:
[________________________________]

Strong point:
[________________________________]
```

---

# 12. Stage 6 — Real-Life Role-Play

## Default Scenario

```text
Meeting someone at a café
```

## Situation

```text
You meet someone for the first time at a café.

Try to:

1. Say hello
2. Introduce yourself
3. Ask one question
4. Talk about something you like
5. End the conversation naturally
```

## Conversation Support

```text
Hello, my name is...

Nice to meet you.

What do you usually like to do?

I really like...

How about you?

It was nice talking with you.
```

## Teacher Role

The teacher should:

* Speak slowly but naturally
* Ask one question at a time
* Avoid intentionally difficult vocabulary
* Give her enough time to respond
* Continue from her answer
* Avoid turning the role-play into an interrogation

## Teacher Observation

```text
Can initiate conversation:
- Yes
- With support
- Not yet

Can answer questions:
- Yes
- With support
- Not yet

Can ask a follow-up question:
- Yes
- With support
- Not yet

Can close conversation:
- Yes
- With support
- Not yet
```

---

# 13. Stage 7 — Correction Preference

## Student Question

```text
How would you like me to help when you make a mistake?
```

## Options

```text
Correct me immediately.

Let me finish, then explain the important mistakes.

Only correct mistakes that make my meaning unclear.

It depends on the activity.
```

## Recommended Default

For confidence-focused lessons:

```text
Delayed and selective correction
```

## Correction Rules

Correct mistakes when:

* The meaning becomes unclear
* The same mistake occurs repeatedly
* The mistake relates to the lesson objective
* The pronunciation prevents understanding

Usually ignore:

* Small article mistakes
* Minor tense mistakes that do not affect meaning
* Small pronunciation differences
* Mistakes made while she is trying to speak continuously

## Feedback Format

Use:

```text
What you said:
“I very like this movie.”

A more natural version:
“I really like this movie.”
```

Avoid:

```text
Wrong.
Incorrect grammar.
You should know this.
```

---

# 14. Stage 8 — Learning Preferences

## Question

```text
Which activities would you enjoy doing?
```

## Activity Cards

```text
💬 Casual conversation

🎭 Role-play

🖼️ Describing pictures

🎬 Learning from videos

🎵 Learning from songs

🎮 Small English games

🎤 Voice-message homework

📝 Short writing activities
```

## Schedule Question

```text
How much time feels comfortable for one lesson?
```

Options:

```text
20–30 minutes
30–45 minutes
45–60 minutes
It depends on the day
```

## Homework Preference

```text
What kind of homework feels realistic?
```

Options:

```text
A 30-second voice message
Five useful sentences
A short conversation
A vocabulary review
No homework every lesson
```

---

# 15. Stage 9 — Student Reflection

Ask only a few questions.

## Reflection Questions

```text
What felt easiest today?
```

```text
What felt most difficult?
```

```text
Which activity did you enjoy most?
```

```text
What topic would you like to talk about next time?
```

## Confidence Check

```text
How do you feel after today's session?
```

Options:

```text
😊 More comfortable

🙂 About the same

😅 Still a little nervous

🤔 I need a different kind of activity
```

This should be compared with the confidence level at the beginning.

---

# 16. Stage 10 — Lesson Summary

The summary shown to the student should focus on strengths.

## Student Summary Example

```text
Great first session!

Today you successfully:

✓ Answered everyday questions
✓ Talked about something you enjoy
✓ Completed a short real-life conversation
✓ Communicated your ideas even when you needed time

Your current strengths:

- You understand familiar questions
- You can explain personal ideas
- Your meaning is usually clear

Our next focus:

- Responding with less hesitation
- Learning useful follow-up questions
- Building vocabulary for everyday topics
```

Do not display:

```text
Grammar: 2/5
Pronunciation: Weak
Fluency: Below average
```

---

# 17. Private Teacher Summary

The teacher panel can generate this report.

```markdown
# Learner Baseline

## Main Goal

Maintain comfortable everyday conversations in English.

## Important Situations

- Talking with new people
- Traveling
- Discussing everyday activities

## Current Strengths

- Understands familiar questions
- Communicates basic personal ideas
- Is willing to try with support

## Main Difficulties

- Long response pauses
- Limited active vocabulary
- Rarely asks follow-up questions

## Confidence Blockers

- Fear of grammar mistakes
- Concern about pronunciation
- Needs preparation time before speaking

## Preferred Activities

- Casual conversation
- Picture description
- Short role-play
- Voice-message homework

## Correction Preference

Delayed and selective correction.

## Recommended Lesson Duration

30–45 minutes.

## Three-Month Goal

Maintain a five-minute conversation about familiar topics and ask at least three follow-up questions.

## Recommended Next Lessons

1. Introducing yourself naturally
2. Talking about daily routines
3. Food and cafés
4. Weekend plans
```

---

# 18. Homework

## Recommended First Homework

```text
Record a 30–60 second voice message.

Talk about:

- One thing you enjoyed today
- Why you enjoyed it
- One question you want to ask me
```

## Sentence Support

```text
Today, I enjoyed...

I enjoyed it because...

My question is...
```

## Homework Rules

* Do not require several retakes
* Do not grade every grammar mistake
* Focus on successful communication
* Give one positive observation
* Give one useful improvement point

## Feedback Formula

```text
1. What was good
2. One natural correction
3. One suggestion for next time
```

Example:

```text
Your message was easy to understand, and you explained your reason clearly.

Instead of “I very like it,” you can say “I really like it.”

Next time, try adding one more detail about when or where it happened.
```

---

# 19. Data Model

Use one JavaScript object for the first MVP.

```javascript
const lessonData = {
    student: {
        displayName: "",
        lessonDate: "",
        mainGoal: "",
        importantSituations: [],
        threeMonthGoal: "",
        preferredActivities: [],
        preferredCorrectionMode: "",
        preferredLessonDuration: "",
        homeworkPreference: ""
    },

    confidence: {
        beforeLesson: 0,
        afterLesson: 0,
        blockers: []
    },

    warmup: {
        answers: [],
        understanding: 0,
        responseSpeed: 0,
        confidence: 0,
        supportNeeded: []
    },

    speakingTask: {
        topic: "",
        durationSeconds: 0,
        clarity: 0,
        fluency: 0,
        vocabulary: 0,
        sentenceFormation: 0,
        pronunciation: 0,
        confidence: 0,
        strongPoint: "",
        repeatedDifficulty: ""
    },

    roleplay: {
        scenario: "cafe-meeting",
        canInitiate: "",
        canRespond: "",
        canAskFollowUp: "",
        canClose: "",
        teacherNotes: ""
    },

    reflection: {
        easiestActivity: "",
        hardestActivity: "",
        favoriteActivity: "",
        requestedNextTopic: ""
    },

    teacherSummary: {
        strengths: [],
        improvementAreas: [],
        recommendedLessonTopics: [],
        privateNotes: ""
    },

    homework: {
        title: "",
        instruction: "",
        completed: false,
        teacherFeedback: ""
    }
};
```

---

# 20. Local Storage

## Save Data

```javascript
function saveLessonData() {
    localStorage.setItem(
        "englishConfidenceLesson1",
        JSON.stringify(lessonData)
    );
}
```

## Load Data

```javascript
function loadLessonData() {
    const savedData = localStorage.getItem(
        "englishConfidenceLesson1"
    );

    if (!savedData) {
        return null;
    }

    try {
        return JSON.parse(savedData);
    } catch (error) {
        console.error("Could not load lesson data:", error);
        return null;
    }
}
```

## Clear Data

```javascript
function clearLessonData() {
    const confirmed = window.confirm(
        "Delete all information from this lesson?"
    );

    if (confirmed) {
        localStorage.removeItem(
            "englishConfidenceLesson1"
        );

        window.location.reload();
    }
}
```

---

# 21. Suggested File Structure

```text
english-confidence/
│
├── index.html
│
├── lessons/
│   └── lesson-01.html
│
├── css/
│   ├── global.css
│   ├── components.css
│   └── lesson.css
│
├── js/
│   ├── storage.js
│   ├── navigation.js
│   ├── lesson-01.js
│   ├── teacher-panel.js
│   └── summary-generator.js
│
├── assets/
│   ├── icons/
│   ├── illustrations/
│   └── audio/
│
├── data/
│   └── lesson-01-content.js
│
└── docs/
    └── first-lesson-design.md
```

---

# 22. Main JavaScript Functions

## Lesson Navigation

```javascript
function showStage(stageIndex) {
    const stages = document.querySelectorAll(".lesson-stage");

    stages.forEach((stage, index) => {
        stage.hidden = index !== stageIndex;
    });

    updateProgress(stageIndex, stages.length);
}
```

## Progress Display

```javascript
function updateProgress(currentStage, totalStages) {
    const progress = ((currentStage + 1) / totalStages) * 100;

    document
        .querySelector(".progress-bar__fill")
        .style.width = `${progress}%`;
}
```

## Save Student Selection

```javascript
function saveMultiSelection(field, value) {
    const selectedValues = lessonData.student[field];

    if (selectedValues.includes(value)) {
        lessonData.student[field] =
            selectedValues.filter(item => item !== value);
    } else {
        selectedValues.push(value);
    }

    saveLessonData();
}
```

## Teacher Panel Toggle

```javascript
function toggleTeacherPanel() {
    const panel = document.querySelector("#teacher-panel");
    panel.hidden = !panel.hidden;
}
```

Use a PIN or long-press gesture later if needed.

For the MVP, a small teacher icon is sufficient.

---

# 23. Teacher Panel Design

The teacher panel should not be visible during normal student interaction.

## Sections

```text
Teacher Panel
│
├── Current stage observations
├── Baseline scoring
├── Correction notes
├── Useful vocabulary
├── Repeated mistakes
├── Strengths
├── Recommended next activity
└── Generate lesson summary
```

## Teacher Panel Rule

Do not spend the whole lesson typing observations.

Use:

* Checkboxes
* Small rating buttons
* Short notes
* Automatic timestamps

The teacher should continue looking at and speaking with the student instead of staring at the website.

---

# 24. Baseline Scoring

Use the scores only for internal comparison between lessons.

## Internal Scale

```text
1 — Needs strong support
2 — Can respond with words or memorized phrases
3 — Can communicate simple ideas with pauses
4 — Can maintain familiar conversations
5 — Can communicate independently
```

## Baseline Categories

```text
Listening comprehension
Response speed
Fluency
Active vocabulary
Sentence formation
Pronunciation clarity
Conversation interaction
Confidence
```

## Important Limitation

A single lesson cannot accurately determine her complete English level.

The first lesson only creates an initial hypothesis.

Update the baseline after:

* Three lessons
* Five lessons
* One month

---

# 25. Automatic Lesson Recommendation

Example recommendation logic:

```javascript
function generateRecommendations(data) {
    const recommendations = [];

    if (data.speakingTask.fluency <= 2) {
        recommendations.push(
            "Use sentence-building and timed speaking activities."
        );
    }

    if (data.speakingTask.vocabulary <= 2) {
        recommendations.push(
            "Prepare topic vocabulary before conversation."
        );
    }

    if (data.roleplay.canAskFollowUp !== "yes") {
        recommendations.push(
            "Teach reusable follow-up question patterns."
        );
    }

    if (data.confidence.beforeLesson <= 2) {
        recommendations.push(
            "Use familiar topics and delayed correction."
        );
    }

    if (
        data.confidence.afterLesson >
        data.confidence.beforeLesson
    ) {
        recommendations.push(
            "Continue using the same activity structure."
        );
    }

    return recommendations;
}
```

---

# 26. Recommended Next Four Lessons

The website should generate recommendations, but these are good defaults.

## Lesson 2 — Introducing Yourself Naturally

Focus:

* Name
* Work or study
* Hobbies
* Personal interests
* Asking basic follow-up questions

Target:

```text
Give a one-minute introduction without reading a full script.
```

## Lesson 3 — Daily Life

Focus:

* Daily routine
* Time expressions
* Frequency words
* Asking about someone's day

Target:

```text
Talk about a normal day and ask three related questions.
```

## Lesson 4 — Food and Cafés

Focus:

* Favorite food
* Ordering
* Preferences
* Recommendations

Target:

```text
Complete a café role-play with minimal support.
```

## Lesson 5 — Weekend Plans

Focus:

* Invitations
* Suggestions
* Accepting and declining
* Future plans

Target:

```text
Discuss and agree on a simple weekend plan.
```

---

# 27. Personal Boundaries

Because the student is also someone I care about, I need to keep the learning environment emotionally safe.

## Do

* Ask whether she wants to study
* Respect when she is tired
* Let her choose topics
* Accept honest feedback
* Separate lesson feedback from personal feelings
* Praise effort and communication
* Keep the lesson optional and flexible

## Do Not

* Use the lesson as a reason to pressure her to spend time together
* Make affection dependent on homework completion
* Become upset if she does not study
* Compare her effort with my effort
* Correct her English during normal personal conversations unless she asks
* Treat teacher authority as personal authority

## Best Position

> I am not her examiner.
> I am a supportive speaking partner who prepares useful activities.

---

# 28. MVP Completion Checklist

## Version 0.1

* [ ] Responsive lesson page
* [ ] Welcome screen
* [ ] Warm-up questions
* [ ] Goal selection
* [ ] Confidence blocker selection
* [ ] Speaking timer
* [ ] Role-play screen
* [ ] Learning preference form
* [ ] Reflection form
* [ ] Hidden teacher panel
* [ ] Save data using localStorage
* [ ] Generate student summary
* [ ] Generate teacher summary
* [ ] Assign first homework

## Version 0.2

* [ ] Separate student and teacher views
* [ ] Add lesson history
* [ ] Add voice recording
* [ ] Add downloadable summary
* [ ] Add simple progress chart
* [ ] Add custom lesson topics

## Version 1.0

* [ ] Flask backend
* [ ] SQLite database
* [ ] Student login
* [ ] Teacher login
* [ ] Homework submission
* [ ] Lesson scheduling
* [ ] Progress tracking
* [ ] Audio storage
* [ ] Export learner report

---

# 29. Definition of Success

The first lesson is successful when:

* She feels more comfortable at the end than at the beginning
* She successfully communicates at least one complete idea
* She completes one short conversation
* I understand her main communication goal
* I identify one or two major confidence blockers
* I know which activities she enjoys
* We agree on how corrections should be handled
* The next lesson has a clear focus
* She is willing to participate in another lesson

The first lesson is not successful merely because:

* I explained a lot
* I corrected many mistakes
* The website collected many scores
* We completed every activity
* She learned several grammar rules

The priority is:

> Comfort → Communication → Observation → Direction
