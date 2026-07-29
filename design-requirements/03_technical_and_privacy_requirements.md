# Technical and Privacy Requirements

## 1. Architecture

Version 0.1 is a static application:

```text
GitHub Pages
└── HTML
    ├── CSS
    ├── Vanilla JavaScript
    ├── Public JSON lesson content
    └── Public images and icons

Learner's browser
└── localStorage
    ├── Current stage
    ├── Non-sensitive answers
    ├── Lesson completion
    ├── Phrase favourites
    └── Settings

Teacher's computer
└── Private local notes
```

There is no backend, database, account, or automatic synchronization.

## 2. Proposed Project Structure

```text
techEnglish/
├── design-requirements/
├── legacy/
├── site/
│   ├── index.html
│   ├── assets/
│   │   ├── icons/
│   │   ├── images/
│   │   └── fonts/
│   ├── css/
│   │   ├── tokens.css
│   │   ├── base.css
│   │   ├── components.css
│   │   └── responsive.css
│   ├── js/
│   │   ├── app.js
│   │   ├── router.js
│   │   ├── storage.js
│   │   ├── backup.js
│   │   ├── validation.js
│   │   └── pages/
│   └── data/
│       ├── onboarding.json
│       ├── lessons.json
│       ├── phrases.json
│       └── practice-prompts.json
├── private-data/
│   └── README.md
├── tools/
└── .gitignore
```

`site/` is the only deployable directory. `private-data/` must be ignored by Git
and must never be imported by website code or a deployment workflow.

## 3. Public and Private Data Boundary

### 3.1 Safe to Publish

- Application source code
- Generic lesson content
- Generic English phrases and Vietnamese explanations
- Empty schemas
- Fictional sample data
- Licensed or original public assets
- Privacy and help documentation

### 3.2 Never Publish

- Real name without explicit permission
- Contact information
- Personal conversation details
- Workplace or school details
- Personal goals that identify the learner
- Teacher notes
- Assessment scores linked to a person
- Private reflections
- Voice recordings
- Exported learner backups
- Relationship notes
- API keys, tokens, or passwords

### 3.3 Repository Rule

A private source repository does not make a normal GitHub Pages website private.
Treat every deployed file and asset as publicly readable.

Before deployment:

- Search the deployable directory for real names and private terms.
- Confirm that no exported JSON or audio file is present.
- Confirm that source maps, test fixtures, and examples contain fictional data.
- Inspect the generated deployment artifact, not only the source directory.

## 4. Teacher Data

Do not build a hidden teacher panel in version 0.1.

Hiding a panel, using a PIN, or placing a password in frontend JavaScript does not
protect information. Browser users can inspect the source and storage.

Teacher observations should be recorded:

- In a local Markdown or JSON file that is never committed, or
- In a trusted private note application chosen by the teacher

The teacher should record only information needed to plan the next lesson.

## 5. Browser Storage

Use a versioned root key:

```text
techEnglish:v1
```

Suggested shape:

```json
{
  "schemaVersion": 1,
  "settings": {
    "showVietnameseHints": true,
    "reducedMotion": false
  },
  "progress": {
    "currentActivityId": null,
    "completedActivityIds": []
  },
  "answers": {},
  "phrases": {
    "favorites": [],
    "confidence": {}
  },
  "updatedAt": null
}
```

Requirements:

- Save after each meaningful action.
- Wrap parsing and writing in error handling.
- Validate loaded data before rendering it.
- Preserve unknown safe fields during compatible upgrades.
- Never use `innerHTML` with untrusted stored data.
- Provide a confirmed reset action.
- Clearly state that storage is device- and browser-specific.

Required Vietnamese notice:

```text
Tiến độ được lưu trong trình duyệt trên thiết bị này.
Dữ liệu không tự động chuyển sang điện thoại hoặc máy tính khác.
Nếu bạn xóa dữ liệu trình duyệt, tiến độ có thể bị mất.
```

`localStorage` is convenient, not encrypted or secure. Do not store voice,
sensitive teacher feedback, or identifying information in it.

## 6. Backup Export and Restore

Export:

- Produce a UTF-8 JSON file.
- Include schema version and export time.
- Show the learner what categories will be exported.
- Exclude teacher-private data.
- Use a generic filename without the learner's real name.

Example:

```text
english-learning-backup-2026-07-29.json
```

Restore:

- Accept JSON only.
- Enforce a reasonable file-size limit.
- Validate structure and schema version.
- Reject executable content and unexpected prototypes.
- Preview the restore effect.
- Require confirmation before replacing current data.
- Keep current data unchanged if validation fails.

## 7. Content Loading and Routing

- Store lesson content separately from rendering code.
- Use relative URLs that work under a GitHub project path such as
  `/techEnglish/`.
- Do not assume the website is hosted at the domain root.
- Preserve the current view on refresh.
- Provide a friendly not-found state.
- Escape all user-generated text before rendering.

A hash router is acceptable for version 0.1:

```text
#/
#/onboarding
#/lessons
#/lesson/lesson-001
#/practice
#/progress
```

## 8. Network and Offline Behavior

Version 0.1 should remain usable after initial content loading when the connection
is temporarily unstable, but a full installable PWA is not required.

Do not add a service worker until:

- Cache update behavior is defined
- Old lesson content cannot remain stuck indefinitely
- Offline and update states can be tested on phones

An installable PWA may be considered for version 0.2.

## 9. GitHub Pages Deployment

- Deploy only the contents of `site/`.
- Enforce HTTPS.
- Do not place secrets in repository variables that are rendered into frontend
  files.
- Validate JSON and scan for private files before deployment.
- Keep all asset paths compatible with the project subdirectory.
- Add a visible privacy explanation to the site.

The first deployment should use the default `github.io` address. A custom domain
is optional and does not change the privacy model.

## 10. Security Requirements

- No analytics, advertising scripts, or third-party trackers.
- Minimize third-party JavaScript.
- Prefer system fonts or self-hosted font files.
- Use a restrictive Content Security Policy where compatible with GitHub Pages.
- Add `rel="noopener noreferrer"` to external links opened in a new tab.
- Validate and escape imported or stored content.
- Never present frontend access controls as real authentication.
- Never upload files automatically.

## 11. Future Backend Decision

Consider a backend only when testing demonstrates a real need for:

- Phone-to-laptop synchronization
- Remote teacher feedback
- Homework submission
- Private audio storage
- Multiple learners

Before adding it, define:

- Authentication
- Authorization
- Data retention and deletion
- Backup and recovery
- Encryption in transit and at rest
- Upload limits
- Consent and privacy controls

Do not add Flask, SQLite, or cloud storage solely because they appeared in a
legacy roadmap.
