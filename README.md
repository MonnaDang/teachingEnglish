# Nói Nhé — English Practice

`Nói Nhé` is a Vietnamese-first, mobile-first website for helping one beginner
learner practise everyday English without the pressure of a test.

## Current Release

The first prototype includes:

- A gentle discovery session (`Buổi bắt đầu`)
- One complete lesson about self-introduction
- Progressive Vietnamese hints
- Speaking and preparation timers
- Short independent practice
- Device-local progress
- JSON backup and restore
- A responsive phone and desktop interface

No accounts, analytics, audio uploads, or private teacher notes are included.

## Run Locally

The lesson content is loaded from JSON, so serve the folder over HTTP:

```powershell
python -m http.server 8000 --directory site
```

Then open:

```text
http://localhost:8000
```

## GitHub Pages

The included GitHub Actions workflow publishes only the public `site/` folder.
All application paths are relative and work under a GitHub project-site URL.

After the first push, open the repository's **Settings → Pages** and select
**GitHub Actions** as the source if it is not already selected.

## Documentation

- [Canonical design requirements](design-requirements/README.md)
- [Legacy documents](legacy/README.md)

## Privacy

The deployed website is public. Generic lesson content is public, while learner
progress stays in that browser's `localStorage` unless the learner explicitly
downloads and shares a backup file.

Do not commit real names, personal reflections, teacher notes, assessment data,
voice recordings, or exported backups.
