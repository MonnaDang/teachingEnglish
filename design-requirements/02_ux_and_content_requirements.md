# UX and Content Requirements

## 1. Language Strategy

The interface is Vietnamese-first. English remains the language being practised.

### 1.1 Vietnamese Is Required For

- Navigation
- Activity instructions
- Privacy and storage explanations
- Buttons and form labels
- Error and confirmation messages
- Reflection questions
- Settings

### 1.2 English Is Required For

- Target phrases
- Example answers
- Speaking prompts after a Vietnamese explanation
- Role-play dialogue
- Corrected sentences

### 1.3 Optional Vietnamese Support

Every difficult English prompt may include:

- A short Vietnamese meaning
- Keywords
- A model answer
- A “Hiện gợi ý” / “Ẩn gợi ý” control

Do not translate every word by default. The learner should still interact with
useful English.

### 1.4 Writing Style

Vietnamese copy should be:

- Short
- Warm
- Direct
- Respectful
- Free from academic terminology

Prefer:

```text
Bạn có thể dừng lại để suy nghĩ.
Không cần nói hoàn hảo.
Hãy thử diễn đạt ý của bạn.
```

Avoid:

```text
Câu trả lời không đạt yêu cầu.
Bạn đã sử dụng sai ngữ pháp.
Bạn phải hoàn thành phần này.
```

Use proper Vietnamese diacritics in all published copy.

## 2. Responsive Design

Design for a narrow phone in portrait mode first.

### 2.1 Layout Widths

Use content-driven responsive CSS with these test ranges:

| Range | Expected layout |
|---|---|
| 320–479px | Single column, compact phone |
| 480–767px | Single column, large phone |
| 768–1023px | Wider cards or optional two-column supporting content |
| 1024px and above | Centered desktop layout with a readable maximum width |

Do not make core behavior depend on an exact breakpoint.

### 2.2 Phone Requirements

- Main content uses one column.
- Body text is at least `16px`.
- Interactive targets are at least approximately `44px × 44px`.
- Back and Continue controls remain easy to reach.
- The on-screen keyboard must not cover the active input or navigation.
- Text areas expand without forcing horizontal scrolling.
- No interaction requires hover.
- Progress and answers survive orientation changes and refreshes.
- Respect device safe areas for bottom navigation.
- Avoid large images that delay the first screen.

### 2.3 Desktop Requirements

- Limit the reading width to approximately `720px`.
- Do not stretch lesson cards across the full screen.
- Support keyboard navigation.
- Keep the same labels and lesson order as mobile.

## 3. Navigation

On a phone, use a bottom navigation bar:

```text
Trang chủ | Bài học | Luyện tập | Tiến độ
```

Requirements:

- The current destination is visually and programmatically identified.
- Labels remain visible; icons alone are not sufficient.
- Bottom navigation does not cover page content.
- Lesson Back/Continue buttons are separate from global navigation.
- The browser Back button behaves predictably.

## 4. Page and Component Requirements

### 4.1 Welcome Card

Must communicate:

```text
Đây không phải là bài kiểm tra.

Bạn không cần nói tiếng Anh hoàn hảo.
Mục tiêu là giúp bạn diễn đạt ý của mình tự tin hơn.
```

Actions:

- `Bắt đầu`
- `Xem cách dữ liệu được lưu`

### 4.2 Activity Card

Each activity card contains:

- Vietnamese instruction
- English practice prompt
- Optional support
- One primary action
- A clear optional/required label

Do not display more than one major decision per card.

### 4.3 Phrase Card

Fields:

- English phrase
- Short English example
- Optional Vietnamese meaning
- Optional usage note
- Favourite control
- Confidence control using words, not scores

Confidence labels:

```text
Mới gặp
Đang luyện
Khá tự tin
```

### 4.4 Timer

- Preparation and speaking timers are visually distinct.
- The timer can be paused or skipped.
- Reaching zero uses a neutral color.
- Completion copy is encouraging.
- The timer must not produce a loud sound by default.

### 4.5 Forms

- Every input has a visible label.
- Optional inputs say `(không bắt buộc)`.
- Errors explain how to recover.
- User input is never erased after a validation error.
- Multi-select choices can be toggled without precision tapping.
- Saving status is visible but not distracting.

### 4.6 Progress

Show:

- Completed sessions
- Phrases currently being practised
- Recent encouraging feedback
- The next small target

Do not show by default:

- Percentage grades
- Rankings
- Failure counts
- Streak-loss warnings
- Complex charts

## 5. Visual Direction

Personality:

- Calm
- Friendly
- Light
- Supportive
- Personal but not romantic
- Adult, not childish

Use:

- Rounded cards
- Comfortable white space
- Soft shadows
- A restrained set of small illustrations
- Gentle completion animation

Avoid:

- Heart-heavy decoration
- School-exam styling
- Corporate dashboards
- Excessive animations
- Decorative text that reduces readability

Suggested tokens:

```css
:root {
  --color-background: #fffaf7;
  --color-surface: #ffffff;
  --color-primary: #d96c83;
  --color-primary-soft: #ffe4ea;
  --color-secondary: #3f88a8;
  --color-secondary-soft: #e6f5fb;
  --color-accent: #b87a16;
  --color-success: #387a55;
  --color-text: #332f2f;
  --color-text-muted: #686161;
  --color-border: #e5dcda;

  --radius-small: 10px;
  --radius-medium: 16px;
  --radius-large: 24px;
}
```

These colors are starting points. Final foreground/background combinations must
pass contrast checks.

## 6. Accessibility

The first release must:

- Use semantic headings in order.
- Provide visible labels for every field.
- Support keyboard-only operation.
- Show a visible focus indicator.
- Meet WCAG AA contrast for normal text.
- Respect `prefers-reduced-motion`.
- Never communicate state through color alone.
- Use live announcements for save and validation status where appropriate.
- Add alternative text to meaningful images.
- Hide decorative images from assistive technology.
- Keep English text marked with `lang="en"` inside the Vietnamese `lang="vi"`
  document.

Example:

```html
<html lang="vi">
  <p>Hãy thử sử dụng câu:</p>
  <p lang="en">In my free time, I usually...</p>
</html>
```

## 7. Device Test Matrix

Before release, test at minimum:

- Android phone using current Chrome
- iPhone using current Safari, if available
- Laptop using current Chrome or Edge
- A 320px-wide responsive viewport
- Keyboard-only desktop navigation
- Reduced-motion mode
- Slow network simulation

If a physical iPhone is unavailable, record that limitation and test Safari
before calling version 1.0 stable.
