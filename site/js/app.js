const STORAGE_KEY = "techEnglish:v1";
const SCHEMA_VERSION = 1;

const defaultState = {
  schemaVersion: SCHEMA_VERSION,
  settings: {
    showVietnameseHints: true,
    reducedMotion: false
  },
  progress: {
    onboardingStage: 0,
    onboardingComplete: false,
    lessonSteps: {},
    reviewSteps: {},
    completedLessonIds: [],
    completedReviewIds: [],
    practiceCount: 0
  },
  answers: {
    onboarding: {},
    reviews: {}
  },
  phrases: {
    favorites: [],
    confidence: {}
  },
  updatedAt: null
};

let content;
let state = loadState();
let timerInterval = null;
let timerRemaining = 0;
let timerRunning = false;
let toastTimeout = null;

const main = document.querySelector("#main-content");
const liveRegion = document.querySelector("#live-region");
const privacyDialog = document.querySelector("#privacy-dialog");
const privacyButton = document.querySelector("#privacy-button");
const toast = document.querySelector("#toast");

init();

async function init() {
  try {
    const response = await fetch("./data/content.json");
    if (!response.ok) throw new Error(`Content request failed: ${response.status}`);
    content = await response.json();
    validateContent(content);
    registerGlobalEvents();
    renderRoute();
  } catch (error) {
    console.error(error);
    main.innerHTML = renderError(
      "Chưa thể mở nội dung",
      "Hãy kiểm tra kết nối rồi tải lại trang. Nếu bạn đang mở tệp trực tiếp, hãy chạy trang bằng một máy chủ web cục bộ."
    );
  }
}

function registerGlobalEvents() {
  window.addEventListener("hashchange", renderRoute);
  privacyButton.addEventListener("click", () => privacyDialog.showModal());

  main.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]");
    if (!action) return;
    handleAction(action.dataset.action, action);
  });

  main.addEventListener("input", (event) => {
    const field = event.target.closest("[data-answer-field]");
    if (!field) return;
    saveOnboardingAnswer(field.dataset.answerField, field.value);
  });

  main.addEventListener("change", (event) => {
    const choice = event.target.closest("[data-choice-field]");
    if (choice) handleChoiceChange(choice);

    const lessonCheck = event.target.closest("[data-lesson-check]");
    if (lessonCheck) {
      const checks = [...main.querySelectorAll("[data-lesson-check]")];
      state.answers.lessonReflection = checks
        .filter((item) => item.checked)
        .map((item) => item.value);
      saveState("Đã lưu phần nhìn lại.");
    }

    const reviewCheck = event.target.closest("[data-review-check]");
    if (reviewCheck) handleReviewCheck(reviewCheck);
  });
}

function validateContent(data) {
  if (
    !data?.onboarding?.stages?.length ||
    !Array.isArray(data.lessons) ||
    !Array.isArray(data.reviews)
  ) {
    throw new Error("Content data is missing required sections.");
  }
}

function renderRoute() {
  stopTimer();
  const route = parseRoute();
  updateNavigation(route.name);

  if (route.name === "home") renderHome();
  else if (route.name === "lessons") renderLessons();
  else if (route.name === "onboarding") renderOnboarding();
  else if (route.name === "lesson") renderLesson(route.id);
  else if (route.name === "review") renderReview(route.id);
  else if (route.name === "practice") renderPractice();
  else if (route.name === "progress") renderProgress();
  else main.innerHTML = renderError("Không tìm thấy trang", "Bạn có thể quay lại Trang chủ để tiếp tục.");

  window.scrollTo({ top: 0, behavior: shouldReduceMotion() ? "auto" : "smooth" });
  main.focus({ preventScroll: true });
}

function parseRoute() {
  const path = window.location.hash.replace(/^#\/?/, "");
  if (!path) return { name: "home" };
  const parts = path.split("/").filter(Boolean);
  if (parts[0] === "lesson" && parts[1]) return { name: "lesson", id: parts[1] };
  if (parts[0] === "review" && parts[1]) return { name: "review", id: parts[1] };
  if (["lessons", "onboarding", "practice", "progress"].includes(parts[0])) {
    return { name: parts[0] };
  }
  return { name: "unknown" };
}

function updateNavigation(routeName) {
  const navName = routeName === "lesson" || routeName === "onboarding"
    ? "lessons"
    : routeName === "review"
      ? "practice"
      : routeName;
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === navName) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function renderHome() {
  const completedCount = state.progress.completedLessonIds.length;
  const lessonOneComplete = state.progress.completedLessonIds.includes("lesson-001");
  const reviewComplete = state.progress.completedReviewIds.includes("lesson-001-review");
  const onboardingLabel = state.progress.onboardingComplete ? "Xem lại" : "Bắt đầu nhẹ nhàng";
  const mainCta = !state.progress.onboardingComplete
    ? "#/onboarding"
    : lessonOneComplete && !reviewComplete
      ? "#/review/lesson-001-review"
      : "#/lesson/lesson-001";
  const mainCtaLabel = !state.progress.onboardingComplete
    ? "Bắt đầu buổi đầu tiên"
    : lessonOneComplete && !reviewComplete
      ? "Ôn tập Bài 1"
      : "Tiếp tục Bài 1";

  main.innerHTML = `
    <section class="page">
      <div class="hero">
        <div class="hero__content">
          <p class="eyebrow">Luyện nói tiếng Anh</p>
          <h1>Không cần hoàn hảo.<br>Mình cứ nói nhé.</h1>
          <p>
            Những bài luyện ngắn, có gợi ý bằng tiếng Việt và đủ thời gian để bạn
            suy nghĩ theo nhịp của riêng mình.
          </p>
          <div class="button-row">
            <a class="button button--dark" href="${mainCta}">
              ${mainCtaLabel}
              ${iconArrow()}
            </a>
            <a class="button button--ghost" href="#/practice">Luyện nhanh 1 phút</a>
          </div>
          <span class="hero__note">Tiến độ chỉ lưu trên thiết bị này</span>
        </div>
      </div>

      <section class="section" aria-labelledby="continue-heading">
        <div class="section__heading">
          <div>
            <p class="eyebrow">Bắt đầu từ đây</p>
            <h2 id="continue-heading">${onboardingLabel}</h2>
          </div>
          <a class="text-link" href="#/lessons">Xem lộ trình</a>
        </div>
        <a class="card session-card" href="#/onboarding">
          <span class="session-card__icon" aria-hidden="true">✦</span>
          <span>
            <span class="pill">${state.progress.onboardingComplete ? "Đã hoàn thành" : "Buổi bắt đầu"}</span>
            <h3>Làm quen và tìm hiểu mục tiêu</h3>
            <p>Khám phá điều bạn muốn học và thử nói trong một tình huống đơn giản.</p>
          </span>
          <span class="session-card__arrow" aria-hidden="true">→</span>
        </a>
      </section>

      <section class="section" aria-labelledby="today-heading">
        <div class="section__heading">
          <div>
            <p class="eyebrow">Một bước nhỏ</p>
            <h2 id="today-heading">Hôm nay mình làm gì?</h2>
          </div>
        </div>
        <div class="card-grid card-grid--two">
          <a class="card session-card" href="#/lesson/lesson-001">
            <span class="session-card__icon" aria-hidden="true">01</span>
            <span>
              <h3>Giới thiệu bản thân</h3>
              <p>15–20 phút · 5 cụm từ</p>
            </span>
          </a>
          <a class="card session-card" href="#/practice">
            <span class="session-card__icon" aria-hidden="true">↗</span>
            <span>
              <h3>Một câu hỏi ngắn</h3>
              <p>1 phút · Không chấm điểm</p>
            </span>
          </a>
          <a class="card session-card" href="#/review/lesson-001-review">
            <span class="session-card__icon" aria-hidden="true">↻</span>
            <span>
              <h3>Ôn tập Bài 1</h3>
              <p>10–15 phút · Cụm từ từ buổi đầu tiên</p>
            </span>
          </a>
        </div>
        <div class="notice">
          <span class="notice__icon" aria-hidden="true">✓</span>
          <span>
            Bạn đã hoàn thành ${completedCount} bài học. Không có chuỗi ngày hay
            điểm số — chỉ cần quay lại khi bạn thấy sẵn sàng.
          </span>
        </div>
      </section>
    </section>
  `;
}

function renderLessons() {
  const lessons = content.lessons.map((lesson) => {
    const complete = state.progress.completedLessonIds.includes(lesson.id);
    const available = lesson.status === "available";
    const wrapper = available ? "a" : "article";
    const href = available ? ` href="#/lesson/${lesson.id}"` : "";
    return `
      <${wrapper} class="card lesson-card" data-status="${lesson.status}"${href}>
        <span class="lesson-card__number ${lesson.color}" aria-hidden="true">
          ${lesson.number.replace("Bài ", "")}
        </span>
        <span>
          <span class="lesson-card__meta">
            <span>${escapeHtml(lesson.number)}</span>
            <span>•</span>
            <span>${escapeHtml(lesson.duration)}</span>
            ${complete ? '<span class="pill">Đã hoàn thành</span>' : ""}
            ${!available ? '<span class="pill planned-badge">Sắp có</span>' : ""}
          </span>
          <h2>${escapeHtml(lesson.title)}</h2>
          <p lang="en">${escapeHtml(lesson.englishTitle)}</p>
          <p>${escapeHtml(lesson.description)}</p>
          ${available ? '<span class="button button--secondary">Mở bài học ' + iconArrow() + "</span>" : ""}
        </span>
      </${wrapper}>
    `;
  }).join("");

  main.innerHTML = `
    <section class="page">
      <header class="page-header">
        <p class="eyebrow">Lộ trình của bạn</p>
        <h1>Từng bài ngắn,<br>từng chút tự tin.</h1>
        <p class="lead">
          Bắt đầu bằng những câu chuyện quen thuộc. Các bài sau sẽ mở rộng từ
          những cụm từ bạn đã dùng.
        </p>
      </header>
      <a class="card session-card" href="#/onboarding">
        <span class="session-card__icon" aria-hidden="true">✦</span>
        <span>
          <span class="pill">${state.progress.onboardingComplete ? "Có thể xem lại" : "Nên bắt đầu tại đây"}</span>
          <h3>Buổi bắt đầu</h3>
          <p>Làm quen, chọn mục tiêu và thử một đoạn hội thoại ngắn.</p>
        </span>
        <span class="session-card__arrow" aria-hidden="true">→</span>
      </a>
      <a class="card session-card section" href="#/review/lesson-001-review">
        <span class="session-card__icon" aria-hidden="true">↻</span>
        <span>
          <span class="pill">${
            state.progress.completedReviewIds.includes("lesson-001-review")
              ? "Đã ôn tập"
              : "Ôn sau Bài 1"
          }</span>
          <h3>Ôn tập — Giới thiệu bản thân</h3>
          <p>Ôn câu hỏi, cụm từ và thử giới thiệu bản thân trong một phút.</p>
        </span>
        <span class="session-card__arrow" aria-hidden="true">→</span>
      </a>
      <div class="section lesson-list">${lessons}</div>
    </section>
  `;
}

function renderOnboarding() {
  const stages = content.onboarding.stages;
  const index = clamp(state.progress.onboardingStage, 0, stages.length - 1);
  const stage = stages[index];
  const percent = ((index + 1) / stages.length) * 100;

  main.innerHTML = `
    <section class="page lesson-stage">
      ${renderLessonTopbar("#/lessons", percent, `${index + 1}/${stages.length}`)}
      <article class="activity-card">
        <div class="activity-card__content">
          ${renderOnboardingStage(stage)}
          ${renderStageActions(index, stages.length)}
        </div>
      </article>
    </section>
  `;

  if (stage.type === "speaking") resetTimer(stage.durationSeconds);
}

function renderOnboardingStage(stage) {
  const answer = state.answers.onboarding[stage.id];
  const intro = `
    <p class="eyebrow">${escapeHtml(stage.kicker)}</p>
    <h1>${escapeHtml(stage.title)}</h1>
    ${stage.description ? `<p class="lead">${escapeHtml(stage.description)}</p>` : ""}
    ${stage.body ? `<p class="lead">${escapeHtml(stage.body)}</p>` : ""}
    ${stage.english ? `<div class="english-prompt" lang="en">${escapeHtml(stage.english)}</div>` : ""}
  `;

  if (stage.type === "welcome") {
    return `${intro}
      <div class="notice">
        <span class="notice__icon" aria-hidden="true">✓</span>
        <span>Bạn có thể bỏ qua một hoạt động hoặc dừng lại bất cứ lúc nào.</span>
      </div>`;
  }

  if (stage.type === "prompt") {
    return `${intro}
      ${renderHint(stage.support)}
      <div class="field">
        <label for="answer-${stage.id}">${escapeHtml(stage.fieldLabel)}</label>
        <textarea
          id="answer-${stage.id}"
          data-answer-field="${stage.id}"
          placeholder="${escapeHtml(stage.placeholder)}"
        >${escapeHtml(answer || "")}</textarea>
        <div class="save-state">Tự động lưu trên thiết bị này</div>
      </div>`;
  }

  if (stage.type === "choice") {
    const selected = Array.isArray(answer) ? answer : answer ? [answer] : [];
    const inputType = stage.multiple ? "checkbox" : "radio";
    return `${intro}
      <div class="choice-grid">
        ${stage.options.map((option) => `
          <label class="choice">
            <input
              type="${inputType}"
              name="${stage.id}"
              value="${escapeHtml(option.value)}"
              data-choice-field="${stage.id}"
              data-multiple="${stage.multiple}"
              ${selected.includes(option.value) ? "checked" : ""}
            >
            <span class="choice__icon" aria-hidden="true">${escapeHtml(option.icon)}</span>
            <span class="choice__label">${escapeHtml(option.label)}</span>
          </label>
        `).join("")}
      </div>`;
  }

  if (stage.type === "speaking") {
    return `${intro}
      <p>Bạn có thể dừng lại để suy nghĩ. Khi sẵn sàng, hãy bắt đầu hẹn giờ.</p>
      ${renderTimer(stage.durationSeconds)}
      ${renderSpeakingSupport(stage.support)}
    `;
  }

  if (stage.type === "roleplay") {
    return `${intro}
      <div class="dialogue">
        ${stage.lines.map((line) => `
          <div class="dialogue__line">
            <small>${escapeHtml(line.speaker)}</small>
            <p lang="en">${escapeHtml(line.text)}</p>
          </div>
        `).join("")}
      </div>
      <div class="notice">
        <span class="notice__icon" aria-hidden="true">↗</span>
        <span>Không cần đọc đúng từng câu. Bạn có thể thay đổi từ để giống mình hơn.</span>
      </div>`;
  }

  if (stage.type === "reflection") {
    return `${intro}
      <div class="reflection-grid">
        ${stage.options.map((option) => `
          <button
            class="reflection-option"
            type="button"
            data-action="select-reflection"
            data-value="${escapeHtml(option.value)}"
            aria-pressed="${answer === option.value}"
          >
            <span aria-hidden="true">${escapeHtml(option.emoji)}</span>
            <strong>${escapeHtml(option.label)}</strong>
          </button>
        `).join("")}
      </div>`;
  }

  if (stage.type === "summary") {
    return `
      <div class="celebration" aria-hidden="true">✓</div>
      ${intro}
      <div class="english-prompt">${escapeHtml(stage.next)}</div>
      <a class="button button--primary" href="#/lesson/lesson-001">
        Mở Bài 1 ${iconArrow()}
      </a>`;
  }

  return intro;
}

function renderStageActions(index, total) {
  if (index === total - 1) {
    return `
      <div class="activity-actions">
        <button class="button button--secondary" type="button" data-action="previous-onboarding">Quay lại</button>
        <a class="button button--primary" href="#/">Về Trang chủ</a>
      </div>`;
  }

  return `
    <div class="activity-actions">
      <button
        class="button button--secondary"
        type="button"
        data-action="previous-onboarding"
        ${index === 0 ? "disabled" : ""}
      >Quay lại</button>
      <button class="button button--primary" type="button" data-action="next-onboarding">
        Tiếp tục ${iconArrow()}
      </button>
    </div>`;
}

function renderLesson(id) {
  const lesson = content.lessons.find((item) => item.id === id);
  if (!lesson || lesson.status !== "available") {
    main.innerHTML = renderError("Bài học chưa sẵn sàng", "Hãy chọn một bài đang mở trong lộ trình.");
    return;
  }

  const step = clamp(state.progress.lessonSteps[id] || 0, 0, 5);
  const percent = ((step + 1) / 6) * 100;
  const body = renderLessonStep(lesson, step);

  main.innerHTML = `
    <section class="page lesson-stage">
      ${renderLessonTopbar("#/lessons", percent, `${step + 1}/6`)}
      <article class="activity-card">
        <div class="activity-card__content">
          ${body}
          ${renderLessonActions(lesson, step)}
        </div>
      </article>
    </section>
  `;

  if (step === 3) resetTimer(60);
}

function renderLessonStep(lesson, step) {
  if (step === 0) {
    return `
      <p class="eyebrow">${escapeHtml(lesson.number)} · ${escapeHtml(lesson.duration)}</p>
      <h1>${escapeHtml(lesson.title)}</h1>
      <p class="lead">${escapeHtml(lesson.description)}</p>
      <div class="english-prompt" lang="en">${escapeHtml(lesson.objective)}</div>
      <div class="notice">
        <span class="notice__icon" aria-hidden="true">✦</span>
        <span>Bạn sẽ xem cụm từ, chuẩn bị ý rồi thử nói trong một phút. Không có chấm điểm.</span>
      </div>`;
  }

  if (step === 1) {
    return `
      <p class="eyebrow">Cụm từ hữu ích</p>
      <h1>Chọn câu bạn muốn thử</h1>
      <p class="lead">Nhấn ngôi sao để lưu lại một cụm từ.</p>
      <div class="phrase-list">
        ${lesson.phrases.map((phrase, index) => {
          const id = `${lesson.id}-phrase-${index}`;
          const favorite = state.phrases.favorites.includes(id);
          return `
            <article class="phrase-card">
              <h3 lang="en">${escapeHtml(phrase.pattern)}</h3>
              <p lang="en">${escapeHtml(phrase.example)}</p>
              <small>${escapeHtml(phrase.vi)}</small>
              <button
                class="favorite-button"
                type="button"
                data-action="toggle-favorite"
                data-id="${id}"
                aria-label="${favorite ? "Bỏ lưu" : "Lưu"} cụm từ ${escapeHtml(phrase.pattern)}"
                aria-pressed="${favorite}"
              >★</button>
            </article>`;
        }).join("")}
      </div>`;
  }

  if (step === 2) {
    return `
      <p class="eyebrow">Chuẩn bị ý</p>
      <h1>Bạn muốn kể điều gì?</h1>
      <p class="lead">Chọn hai hoặc ba câu hỏi. Bạn chỉ cần nghĩ vài từ khóa.</p>
      <div class="lesson-checklist">
        ${lesson.questions.map((question) => `
          <label>
            <input
              type="checkbox"
              value="${escapeHtml(question)}"
              data-lesson-check
              ${(state.answers.lessonReflection || []).includes(question) ? "checked" : ""}
            >
            <span lang="en">${escapeHtml(question)}</span>
          </label>
        `).join("")}
      </div>
      <div class="field">
        <label for="lesson-notes">Từ khóa của bạn (không bắt buộc)</label>
        <textarea
          id="lesson-notes"
          data-answer-field="lesson-notes"
          placeholder="Ví dụ: designer, movies, cooking..."
        >${escapeHtml(state.answers.onboarding["lesson-notes"] || "")}</textarea>
      </div>`;
  }

  if (step === 3) {
    return `
      <p class="eyebrow">Đến lượt bạn</p>
      <h1>Giới thiệu bản thân trong một phút</h1>
      <div class="english-prompt" lang="en">
        Hi! My name is... I am currently...
      </div>
      ${renderTimer(60)}
      ${renderHint(lesson.phrases.slice(0, 3).map((phrase) => phrase.pattern))}
    `;
  }

  if (step === 4) {
    return `
      <p class="eyebrow">Nhìn lại</p>
      <h1>Điều gì đã tốt hơn bạn nghĩ?</h1>
      <p class="lead">Chọn những điều bạn vừa làm được.</p>
      <div class="lesson-checklist">
        ${[
          "Mình đã nói được nhiều hơn một câu.",
          "Mình đã dùng một cụm từ mới.",
          "Mình đã tiếp tục sau khi ngập ngừng.",
          "Người nghe hiểu ý chính của mình."
        ].map((label, index) => `
          <label>
            <input
              type="checkbox"
              value="reflection-${index}"
              data-lesson-check
              ${(state.answers.lessonReflection || []).includes(`reflection-${index}`) ? "checked" : ""}
            >
            <span>${label}</span>
          </label>
        `).join("")}
      </div>`;
  }

  return `
    <div class="celebration" aria-hidden="true">★</div>
    <p class="eyebrow">Hoàn thành ${escapeHtml(lesson.number)}</p>
    <h1>Bạn đã kể một câu chuyện về chính mình.</h1>
    <p class="lead">
      Bạn không cần nói hoàn hảo để người khác hiểu mình. Hãy giữ lại một cụm từ
      bạn thích và thử dùng nó trong tuần này.
    </p>
    <div class="english-prompt" lang="en">One small step forward.</div>
    <div class="button-row">
      <a class="button button--primary" href="#/review/lesson-001-review">Ôn tập Bài 1</a>
      <a class="button button--secondary" href="#/practice">Luyện thêm 1 phút</a>
      <a class="button button--secondary" href="#/lessons">Xem bài tiếp theo</a>
    </div>`;
}

function renderLessonActions(lesson, step) {
  if (step === 5) return "";
  return `
    <div class="activity-actions">
      <button
        class="button button--secondary"
        type="button"
        data-action="previous-lesson"
        data-id="${lesson.id}"
        ${step === 0 ? "disabled" : ""}
      >Quay lại</button>
      <button
        class="button button--primary"
        type="button"
        data-action="next-lesson"
        data-id="${lesson.id}"
      >${step === 4 ? "Hoàn thành" : "Tiếp tục"} ${iconArrow()}</button>
    </div>`;
}

function renderReview(id) {
  const review = content.reviews.find((item) => item.id === id);
  if (!review) {
    main.innerHTML = renderError("Phần ôn tập chưa sẵn sàng", "Hãy quay lại trang Luyện tập để chọn hoạt động.");
    return;
  }

  const totalSteps = 7;
  const step = clamp(state.progress.reviewSteps[id] || 0, 0, totalSteps - 1);
  const percent = ((step + 1) / totalSteps) * 100;

  main.innerHTML = `
    <section class="page lesson-stage">
      ${renderLessonTopbar("#/practice", percent, `${step + 1}/${totalSteps}`)}
      <article class="activity-card review-stage">
        <div class="activity-card__content">
          ${renderReviewStep(review, step)}
          ${renderReviewActions(review, step, totalSteps)}
        </div>
      </article>
    </section>
  `;

  if (step === 3) resetTimer(60);
}

function renderReviewStep(review, step) {
  const reviewAnswers = state.answers.reviews[review.id] || {};

  if (step === 0) {
    return `
      <p class="eyebrow">${escapeHtml(review.eyebrow)} · ${escapeHtml(review.duration)}</p>
      <h1>${escapeHtml(review.title)}</h1>
      <p class="lead">${escapeHtml(review.description)}</p>
      <div class="notice">
        <span class="notice__icon" aria-hidden="true">✦</span>
        <span>Mỗi lần chỉ cần ôn vài cụm từ. Bạn có thể mở gợi ý bất cứ lúc nào.</span>
      </div>
      <div class="review-question-list">
        ${review.questions.map((item, index) => `
          <article class="review-question">
            <span class="review-question__number" aria-hidden="true">${index + 1}</span>
            <div>
              <h2 lang="en">${escapeHtml(item.question)}</h2>
              ${item.optional ? '<span class="pill">Không bắt buộc</span>' : ""}
              ${renderHint([item.starter])}
            </div>
          </article>
        `).join("")}
      </div>`;
  }

  if (step === 1) {
    return `
      <p class="eyebrow">Cụm từ từ buổi đầu tiên</p>
      <h1>Hôm nay mình ôn 5 cụm từ nhé</h1>
      <p class="lead">Mở nghĩa khi cần và chọn cảm giác của bạn với từng cụm từ.</p>
      <div class="phrase-list review-phrase-list">
        ${review.phrases.slice(0, 5).map((phrase) => renderReviewPhraseCard(phrase)).join("")}
      </div>
      <button
        class="button button--secondary button--full"
        type="button"
        data-action="toggle-review-extra"
        aria-expanded="false"
        aria-controls="review-extra-phrases"
      >Xem thêm ${Math.max(0, review.phrases.length - 5)} cụm từ</button>
      <div class="phrase-list review-phrase-list" id="review-extra-phrases" hidden>
        ${review.phrases.slice(5).map((phrase) => renderReviewPhraseCard(phrase)).join("")}
      </div>`;
  }

  if (step === 2) {
    const selected = reviewAnswers.build || [];
    return `
      <p class="eyebrow">Chuẩn bị ý</p>
      <h1>Xây dựng bài giới thiệu của bạn</h1>
      <p class="lead">Chọn ít nhất bốn ý. Bạn chỉ cần nghĩ từ khóa, không cần viết toàn bộ bài nói.</p>
      <div class="review-build-grid">
        ${review.buildIdeas.map((idea) => `
          <label class="review-build-card">
            <input
              type="checkbox"
              value="${escapeHtml(idea.id)}"
              data-review-check="build"
              data-review-id="${escapeHtml(review.id)}"
              ${selected.includes(idea.id) ? "checked" : ""}
            >
            <span>
              <strong>${escapeHtml(idea.label)}</strong>
              <small lang="en">${escapeHtml(idea.starter)}</small>
            </span>
          </label>
        `).join("")}
      </div>
      <div class="support-content">
        <p class="eyebrow">Từ nối có thể dùng</p>
        <span class="pill" lang="en">and</span>
        <span class="pill" lang="en">also</span>
        <span class="pill" lang="en">because</span>
        <span class="pill" lang="en">recently</span>
      </div>`;
  }

  if (step === 3) {
    return `
      <p class="eyebrow">Đến lượt bạn</p>
      <h1>Giới thiệu bản thân trong một phút</h1>
      <p class="lead">Bạn có thể nhìn từ khóa và dừng lại để suy nghĩ.</p>
      <div class="english-prompt" lang="en">Tell me about yourself.</div>
      ${renderTimer(60)}
      ${renderHint(review.speakingSupport.starters)}
      <div class="notice">
        <span class="notice__icon" aria-hidden="true">✓</span>
        <span>Không ghi âm và không chấm điểm. Mục tiêu là kết nối được các ý.</span>
      </div>`;
  }

  if (step === 4) {
    return `
      <p class="eyebrow">Giữ cuộc trò chuyện tiếp tục</p>
      <h1>Nếu muốn nói thêm hoặc chưa nghe rõ</h1>
      <p class="lead">Chọn một câu để đọc thành tiếng.</p>
      <div class="conversation-grid">
        ${review.conversationPhrases.map((item) => `
          <article class="conversation-card">
            <small>${escapeHtml(item.label)}</small>
            <p lang="en">${escapeHtml(item.phrase)}</p>
          </article>
        `).join("")}
      </div>`;
  }

  if (step === 5) {
    const selected = reviewAnswers.reflection || [];
    return `
      <p class="eyebrow">Nhìn lại</p>
      <h1>Điều nào đúng với bạn?</h1>
      <p class="lead">Chọn những điều bạn vừa làm được hoặc vẫn muốn luyện thêm.</p>
      <div class="lesson-checklist">
        ${review.reflectionOptions.map((option) => `
          <label>
            <input
              type="checkbox"
              value="${escapeHtml(option.id)}"
              data-review-check="reflection"
              data-review-id="${escapeHtml(review.id)}"
              ${selected.includes(option.id) ? "checked" : ""}
            >
            <span>${escapeHtml(option.label)}</span>
          </label>
        `).join("")}
      </div>`;
  }

  return `
    <div class="celebration" aria-hidden="true">↻</div>
    <p class="eyebrow">Hoàn thành phần ôn tập</p>
    <h1>Bạn đã ôn lại Bài 1!</h1>
    <p class="lead">
      Bạn đã ôn cách giới thiệu công việc, sở thích, điều đang học và mục tiêu
      của mình. Hãy chọn một cụm từ để dùng trong cuộc trò chuyện tiếp theo.
    </p>
    <section class="full-example" aria-labelledby="full-example-title">
      <p class="eyebrow">Bài mẫu cuối phần ôn tập</p>
      <h2 id="full-example-title">${escapeHtml(review.fullExample.title)}</h2>
      <p>${escapeHtml(review.fullExample.description)}</p>
      <div class="full-example__speech" lang="en">
        ${review.fullExample.sentences.map((sentence) => `<p>${escapeHtml(sentence)}</p>`).join("")}
      </div>
      <div class="notice">
        <span class="notice__icon" aria-hidden="true">✦</span>
        <span>${escapeHtml(review.fullExample.tip)}</span>
      </div>
    </section>
    <div class="button-row">
      <button class="button button--primary" type="button" data-action="restart-review" data-id="${escapeHtml(review.id)}">
        Thử nói lại
      </button>
      <a class="button button--secondary" href="#/practice">Luyện tập khác</a>
      <a class="button button--secondary" href="#/">Về Trang chủ</a>
    </div>`;
}

function renderReviewPhraseCard(phrase) {
  const favorite = state.phrases.favorites.includes(phrase.id);
  const confidence = state.phrases.confidence[phrase.id] || "new";
  const panelId = `review-meaning-${phrase.id}`;
  return `
    <article class="phrase-card review-phrase-card">
      <span class="phrase-category">${escapeHtml(phrase.category)}</span>
      <h2 lang="en">${escapeHtml(phrase.phrase)}</h2>
      <button
        class="favorite-button"
        type="button"
        data-action="toggle-favorite"
        data-id="${escapeHtml(phrase.id)}"
        aria-label="${favorite ? "Bỏ lưu" : "Lưu"} cụm từ ${escapeHtml(phrase.phrase)}"
        aria-pressed="${favorite}"
      >★</button>
      <button
        class="support-toggle review-meaning-toggle"
        type="button"
        data-action="toggle-review-meaning"
        aria-expanded="false"
        aria-controls="${panelId}"
      >Hiện nghĩa</button>
      <div class="review-meaning" id="${panelId}" hidden>
        <p>${escapeHtml(phrase.meaningVi)}</p>
        <p lang="en"><strong>${escapeHtml(phrase.example)}</strong></p>
        <small>${escapeHtml(phrase.practicePromptVi)}</small>
      </div>
      <fieldset class="confidence-control">
        <legend>Bạn cảm thấy thế nào?</legend>
        ${[
          ["new", "Mới gặp"],
          ["practising", "Đang luyện"],
          ["confident", "Khá tự tin"]
        ].map(([value, label]) => `
          <button
            type="button"
            data-action="set-review-confidence"
            data-id="${escapeHtml(phrase.id)}"
            data-value="${value}"
            aria-pressed="${confidence === value}"
          >${label}</button>
        `).join("")}
      </fieldset>
    </article>`;
}

function renderReviewActions(review, step, totalSteps) {
  if (step === totalSteps - 1) return "";
  return `
    <div class="activity-actions">
      <button
        class="button button--secondary"
        type="button"
        data-action="previous-review"
        data-id="${escapeHtml(review.id)}"
        ${step === 0 ? "disabled" : ""}
      >Quay lại</button>
      <button
        class="button button--primary"
        type="button"
        data-action="next-review"
        data-id="${escapeHtml(review.id)}"
      >${step === totalSteps - 2 ? "Hoàn thành" : "Tiếp tục"} ${iconArrow()}</button>
    </div>`;
}

function renderPractice() {
  const promptIndex = Number(sessionStorage.getItem("practicePromptIndex") || 0) % content.practicePrompts.length;
  const prompt = content.practicePrompts[promptIndex];
  const review = content.reviews.find((item) => item.id === "lesson-001-review");
  const reviewComplete = state.progress.completedReviewIds.includes("lesson-001-review");

  main.innerHTML = `
    <section class="page">
      <header class="page-header page-header--split">
        <div>
          <p class="eyebrow">Luyện nhanh</p>
          <h1>Một câu hỏi.<br>Một phút nói.</h1>
          <p class="lead">Không lưu câu trả lời, không chấm điểm.</p>
        </div>
      </header>
      <a class="card session-card review-entry-card" href="#/review/lesson-001-review">
        <span class="session-card__icon" aria-hidden="true">↻</span>
        <span>
          <span class="pill">${reviewComplete ? "Có thể ôn lại" : "Mới"}</span>
          <h2>${escapeHtml(review.title)}</h2>
          <p>${escapeHtml(review.duration)} · Cụm từ từ buổi đầu tiên</p>
        </span>
        <span class="session-card__arrow" aria-hidden="true">→</span>
      </a>
      <article class="practice-card">
        <span class="practice-card__number" aria-hidden="true">${promptIndex + 1}</span>
        <h2>${escapeHtml(prompt.vi)}</h2>
        <div class="english-prompt" lang="en">${escapeHtml(prompt.en)}</div>
        ${renderHint([prompt.hint])}
        <div class="button-row">
          <button class="button button--primary" type="button" data-action="practice-timer">Bắt đầu 1 phút</button>
          <button class="button button--secondary" type="button" data-action="next-practice">Câu khác</button>
        </div>
        <div id="practice-timer-slot"></div>
      </article>
    </section>
  `;
}

function renderProgress() {
  const completed = state.progress.completedLessonIds.length;
  const favorites = state.phrases.favorites.length;
  const sessions = state.progress.onboardingComplete ? 1 + completed : completed;
  const lessonOneComplete = state.progress.completedLessonIds.includes("lesson-001");
  const reviewComplete = state.progress.completedReviewIds.includes("lesson-001-review");
  const nextText = !state.progress.onboardingComplete
    ? "Hoàn thành Buổi bắt đầu để chọn cách học phù hợp."
    : completed === 0
      ? "Thử Bài 1 và giới thiệu bản thân bằng bốn ý."
      : !reviewComplete
        ? "Ôn lại cụm từ từ Bài 1 và thử giới thiệu bản thân một lần nữa."
        : "Dùng lại một cụm từ yêu thích trong cuộc trò chuyện tiếp theo.";
  const nextHref = !state.progress.onboardingComplete
    ? "#/onboarding"
    : lessonOneComplete && !reviewComplete
      ? "#/review/lesson-001-review"
      : "#/lesson/lesson-001";

  main.innerHTML = `
    <section class="page">
      <header class="page-header">
        <p class="eyebrow">Tiến độ trên thiết bị này</p>
        <h1>Những bước nhỏ<br>đang cộng lại.</h1>
        <p class="lead">Không cần chuỗi ngày. Mỗi lần bạn quay lại đều có ý nghĩa.</p>
      </header>
      <div class="stats-grid">
        <div class="stat-card"><strong>${sessions}</strong><span>Buổi đã hoàn thành</span></div>
        <div class="stat-card"><strong>${favorites}</strong><span>Cụm từ đã lưu</span></div>
        <div class="stat-card"><strong>${state.progress.practiceCount}</strong><span>Lần luyện nhanh</span></div>
      </div>
      <section class="progress-panel">
        <p class="eyebrow">Bước tiếp theo</p>
        <h2>${escapeHtml(nextText)}</h2>
        <a class="button button--primary" href="${nextHref}">
          Tiếp tục ${iconArrow()}
        </a>
      </section>
      <section class="progress-panel">
        <p class="eyebrow">Bản sao lưu</p>
        <h2>Giữ tiến độ khi đổi thiết bị</h2>
        <p>
          Dữ liệu không tự chuyển sang điện thoại hoặc máy tính khác. Bạn có thể
          tải một tệp sao lưu và tự khôi phục khi cần.
        </p>
        <div class="button-row">
          <button class="button button--secondary" type="button" data-action="export-data">Tải bản sao lưu</button>
          <label class="button button--secondary upload-label">
            Khôi phục dữ liệu
            <input type="file" accept="application/json,.json" data-action="import-data">
          </label>
        </div>
      </section>
      <section class="progress-panel">
        <p class="eyebrow">Quyền kiểm soát của bạn</p>
        <h2>Xóa tiến độ trên thiết bị</h2>
        <p>Hành động này không thể hoàn tác nếu bạn chưa tải bản sao lưu.</p>
        <button class="button button--danger" type="button" data-action="reset-data">Xóa toàn bộ dữ liệu</button>
      </section>
    </section>
  `;

  const importInput = main.querySelector('[data-action="import-data"]');
  importInput?.addEventListener("change", importData);
}

function renderLessonTopbar(backHref, percent, label) {
  return `
    <div class="lesson-topbar">
      <a class="back-button" href="${backHref}" aria-label="Quay lại">←</a>
      <div class="progress-track" aria-label="Tiến độ ${Math.round(percent)}%">
        <div class="progress-track__fill" style="width: ${percent}%"></div>
      </div>
      <span class="progress-label">${label}</span>
    </div>`;
}

function renderHint(items) {
  return `
    <div class="support-box">
      <button class="support-toggle" type="button" data-action="toggle-hint" aria-expanded="false">
        <span aria-hidden="true">✦</span> Hiện gợi ý
      </button>
      <div class="support-content" hidden>
        <ul lang="en">
          ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>
    </div>`;
}

function renderSpeakingSupport(support) {
  return `
    <div class="support-box">
      <p class="eyebrow">Gợi ý khi cần</p>
      <div class="support-tabs" role="tablist" aria-label="Mức gợi ý">
        <button type="button" role="tab" data-action="support-tab" data-level="keywords" aria-selected="true">Từ khóa</button>
        <button type="button" role="tab" data-action="support-tab" data-level="questions" aria-selected="false">Câu hỏi</button>
        <button type="button" role="tab" data-action="support-tab" data-level="starters" aria-selected="false">Câu mở đầu</button>
      </div>
      <div class="support-content" id="speaking-support" lang="en">
        ${support.keywords.map((item) => `<span class="pill">${escapeHtml(item)}</span>`).join(" ")}
      </div>
    </div>`;
}

function renderTimer(seconds) {
  return `
    <div class="timer-card">
      <span class="timer-label">Hẹn giờ thân thiện</span>
      <output class="timer" id="timer-output" aria-live="off">${formatTime(seconds)}</output>
      <div class="timer-controls">
        <button class="button button--primary" type="button" data-action="toggle-timer">Bắt đầu</button>
        <button class="button button--ghost" type="button" data-action="reset-timer" data-seconds="${seconds}">Đặt lại</button>
      </div>
    </div>`;
}

function handleAction(action, element) {
  if (action === "next-onboarding") {
    const lastIndex = content.onboarding.stages.length - 1;
    state.progress.onboardingStage = Math.min(state.progress.onboardingStage + 1, lastIndex);
    if (state.progress.onboardingStage === lastIndex) state.progress.onboardingComplete = true;
    saveState();
    renderOnboarding();
  } else if (action === "previous-onboarding") {
    state.progress.onboardingStage = Math.max(state.progress.onboardingStage - 1, 0);
    saveState();
    renderOnboarding();
  } else if (action === "select-reflection") {
    saveOnboardingAnswer("reflection", element.dataset.value);
    main.querySelectorAll(".reflection-option").forEach((button) => {
      button.setAttribute("aria-pressed", String(button === element));
    });
  } else if (action === "toggle-hint") {
    const contentBox = element.nextElementSibling;
    const willOpen = contentBox.hidden;
    contentBox.hidden = !willOpen;
    element.setAttribute("aria-expanded", String(willOpen));
    element.lastChild.textContent = willOpen ? " Ẩn gợi ý" : " Hiện gợi ý";
  } else if (action === "support-tab") {
    updateSupportTab(element);
  } else if (action === "toggle-timer") {
    toggleTimer(element);
  } else if (action === "reset-timer") {
    resetTimer(Number(element.dataset.seconds));
  } else if (action === "toggle-favorite") {
    toggleFavorite(element);
  } else if (action === "toggle-review-meaning") {
    toggleReviewMeaning(element);
  } else if (action === "toggle-review-extra") {
    toggleReviewExtra(element);
  } else if (action === "set-review-confidence") {
    setReviewConfidence(element);
  } else if (action === "next-lesson") {
    moveLesson(element.dataset.id, 1);
  } else if (action === "previous-lesson") {
    moveLesson(element.dataset.id, -1);
  } else if (action === "next-review") {
    moveReview(element.dataset.id, 1);
  } else if (action === "previous-review") {
    moveReview(element.dataset.id, -1);
  } else if (action === "restart-review") {
    state.progress.reviewSteps[element.dataset.id] = 2;
    saveState();
    renderReview(element.dataset.id);
  } else if (action === "next-practice") {
    const current = Number(sessionStorage.getItem("practicePromptIndex") || 0);
    sessionStorage.setItem("practicePromptIndex", String((current + 1) % content.practicePrompts.length));
    renderPractice();
  } else if (action === "practice-timer") {
    const slot = document.querySelector("#practice-timer-slot");
    slot.innerHTML = renderTimer(60);
    resetTimer(60);
    state.progress.practiceCount += 1;
    saveState();
    slot.querySelector('[data-action="toggle-timer"]')?.focus();
  } else if (action === "export-data") {
    exportData();
  } else if (action === "reset-data") {
    resetData();
  }
}

function handleChoiceChange(input) {
  const field = input.dataset.choiceField;
  const multiple = input.dataset.multiple === "true";
  if (multiple) {
    const checked = [...main.querySelectorAll(`[data-choice-field="${cssEscape(field)}"]:checked`)]
      .map((item) => item.value);
    saveOnboardingAnswer(field, checked);
  } else {
    saveOnboardingAnswer(field, input.value);
  }
}

function saveOnboardingAnswer(field, value) {
  state.answers.onboarding[field] = value;
  saveState();
}

function handleReviewCheck(input) {
  const reviewId = input.dataset.reviewId;
  const group = input.dataset.reviewCheck;
  const selector = `[data-review-check="${cssEscape(group)}"][data-review-id="${cssEscape(reviewId)}"]:checked`;
  const selected = [...main.querySelectorAll(selector)].map((item) => item.value);
  const current = state.answers.reviews[reviewId] || {};
  state.answers.reviews[reviewId] = { ...current, [group]: selected };
  saveState("Đã lưu lựa chọn.");
}

function moveLesson(id, direction) {
  const current = state.progress.lessonSteps[id] || 0;
  const next = clamp(current + direction, 0, 5);
  state.progress.lessonSteps[id] = next;
  if (next === 5 && !state.progress.completedLessonIds.includes(id)) {
    state.progress.completedLessonIds.push(id);
    announce("Bạn đã hoàn thành Bài 1.");
  }
  saveState();
  renderLesson(id);
}

function moveReview(id, direction) {
  const totalSteps = 7;
  const current = state.progress.reviewSteps[id] || 0;
  const next = clamp(current + direction, 0, totalSteps - 1);
  state.progress.reviewSteps[id] = next;
  if (next === totalSteps - 1 && !state.progress.completedReviewIds.includes(id)) {
    state.progress.completedReviewIds.push(id);
    announce("Bạn đã hoàn thành phần ôn tập Bài 1.");
  }
  saveState();
  renderReview(id);
}

function toggleFavorite(button) {
  const id = button.dataset.id;
  const exists = state.phrases.favorites.includes(id);
  state.phrases.favorites = exists
    ? state.phrases.favorites.filter((item) => item !== id)
    : [...state.phrases.favorites, id];
  saveState(exists ? "Đã bỏ lưu cụm từ." : "Đã lưu cụm từ.");
  button.setAttribute("aria-pressed", String(!exists));
  button.setAttribute("aria-label", `${exists ? "Lưu" : "Bỏ lưu"} cụm từ`);
}

function toggleReviewMeaning(button) {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  if (!panel) return;
  const willOpen = panel.hidden;
  panel.hidden = !willOpen;
  button.setAttribute("aria-expanded", String(willOpen));
  button.textContent = willOpen ? "Ẩn nghĩa" : "Hiện nghĩa";
}

function toggleReviewExtra(button) {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  if (!panel) return;
  const willOpen = panel.hidden;
  panel.hidden = !willOpen;
  button.setAttribute("aria-expanded", String(willOpen));
  button.textContent = willOpen ? "Ẩn các cụm từ bổ sung" : "Xem thêm 3 cụm từ";
}

function setReviewConfidence(button) {
  const phraseId = button.dataset.id;
  state.phrases.confidence[phraseId] = button.dataset.value;
  button.closest(".confidence-control")?.querySelectorAll("button").forEach((item) => {
    item.setAttribute("aria-pressed", String(item === button));
  });
  saveState("Đã lưu mức độ tự tin.");
}

function updateSupportTab(button) {
  const stage = content.onboarding.stages.find((item) => item.type === "speaking");
  const level = button.dataset.level;
  const panel = document.querySelector("#speaking-support");
  main.querySelectorAll('[data-action="support-tab"]').forEach((item) => {
    item.setAttribute("aria-selected", String(item === button));
  });
  const items = stage.support[level];
  panel.innerHTML = level === "keywords"
    ? items.map((item) => `<span class="pill">${escapeHtml(item)}</span>`).join(" ")
    : `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function resetTimer(seconds) {
  stopTimer();
  timerRemaining = seconds;
  timerRunning = false;
  updateTimerDisplay();
}

function toggleTimer(button) {
  if (timerRemaining <= 0) resetTimer(60);
  timerRunning = !timerRunning;
  button.textContent = timerRunning ? "Tạm dừng" : "Tiếp tục";

  if (timerRunning) {
    timerInterval = window.setInterval(() => {
      timerRemaining = Math.max(0, timerRemaining - 1);
      updateTimerDisplay();
      if (timerRemaining === 0) {
        stopTimer();
        button.textContent = "Thử lại";
        announce("Hết một phút. Bạn đã diễn đạt được ý của mình.");
        showToast("Tốt lắm! Bạn đã hoàn thành một phút.");
      }
    }, 1000);
  } else {
    stopTimer(false);
  }
}

function stopTimer(setPaused = true) {
  if (timerInterval) window.clearInterval(timerInterval);
  timerInterval = null;
  if (setPaused) timerRunning = false;
}

function updateTimerDisplay() {
  const output = document.querySelector("#timer-output");
  if (output) output.textContent = formatTime(timerRemaining);
}

function exportData() {
  const payload = {
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    categories: ["settings", "progress", "answers", "phrases"],
    data: state
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `english-learning-backup-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
  showToast("Đã tạo bản sao lưu.");
}

async function importData(event) {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;
  if (file.size > 1024 * 1024) {
    showToast("Tệp quá lớn. Vui lòng chọn tệp dưới 1 MB.");
    return;
  }

  try {
    const parsed = JSON.parse(await file.text());
    if (parsed.schemaVersion !== SCHEMA_VERSION || !isValidState(parsed.data)) {
      throw new Error("Invalid backup");
    }
    const confirmed = window.confirm(
      "Bản sao lưu hợp lệ. Khôi phục sẽ thay thế tiến độ hiện tại trên thiết bị này. Bạn muốn tiếp tục?"
    );
    if (!confirmed) return;
    state = mergeState(parsed.data);
    saveState();
    showToast("Đã khôi phục tiến độ.");
    renderProgress();
  } catch {
    showToast("Không thể đọc bản sao lưu này. Dữ liệu hiện tại vẫn được giữ nguyên.");
  }
}

function resetData() {
  const confirmed = window.confirm(
    "Xóa toàn bộ tiến độ trên thiết bị này? Hành động này không thể hoàn tác nếu chưa có bản sao lưu."
  );
  if (!confirmed) return;
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(defaultState);
  showToast("Đã xóa dữ liệu trên thiết bị.");
  renderProgress();
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return isValidState(saved) ? mergeState(saved) : structuredClone(defaultState);
  } catch {
    return structuredClone(defaultState);
  }
}

function mergeState(saved) {
  return {
    ...structuredClone(defaultState),
    ...saved,
    settings: { ...defaultState.settings, ...saved.settings },
    progress: { ...defaultState.progress, ...saved.progress },
    answers: {
      ...defaultState.answers,
      ...saved.answers,
      onboarding: { ...defaultState.answers.onboarding, ...saved.answers?.onboarding },
      reviews: { ...defaultState.answers.reviews, ...saved.answers?.reviews }
    },
    phrases: { ...defaultState.phrases, ...saved.phrases },
    schemaVersion: SCHEMA_VERSION
  };
}

function isValidState(value) {
  return Boolean(
    value &&
    typeof value === "object" &&
    value.schemaVersion === SCHEMA_VERSION &&
    value.progress &&
    typeof value.progress === "object" &&
    value.answers &&
    typeof value.answers === "object" &&
    value.phrases &&
    Array.isArray(value.phrases.favorites)
  );
}

function saveState(message) {
  state.updatedAt = new Date().toISOString();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (message) showToast(message);
  } catch {
    showToast("Chưa thể lưu tiến độ trên thiết bị này.");
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function announce(message) {
  liveRegion.textContent = "";
  window.setTimeout(() => {
    liveRegion.textContent = message;
  }, 40);
}

function shouldReduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

function clamp(value, minimum, maximum) {
  return Math.min(Math.max(value, minimum), maximum);
}

function cssEscape(value) {
  return window.CSS?.escape ? window.CSS.escape(value) : value.replace(/[^a-zA-Z0-9_-]/g, "\\$&");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function iconArrow() {
  return `
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 12h14M13 6l6 6-6 6"/>
    </svg>`;
}

function renderError(title, description) {
  return `
    <section class="page">
      <div class="page-header">
        <p class="eyebrow">Có một chút gián đoạn</p>
        <h1>${escapeHtml(title)}</h1>
        <p class="lead">${escapeHtml(description)}</p>
        <a class="button button--primary" href="#/">Về Trang chủ</a>
      </div>
    </section>`;
}
