import { siteConfig } from "./config/fightingChoiceGurugram.js";

const state = {
  selectedAudience: siteConfig.trialFormOptions.audiences[0],
  selectedDiscipline: siteConfig.disciplines[0].name,
  selectedBranchId: siteConfig.branches[0].id,
  selectedSlot: siteConfig.trialFormOptions.slots[1],
  selectedPlan: "",
  visitorName: "",
  activeTracks: Object.fromEntries(siteConfig.disciplines.map((d) => [d.id, "beginner"])),
  activeChapterIndex: 0,
};

let smootherInstance = null;

function getSelectedBranch() {
  return (
    siteConfig.branches.find((b) => b.id === state.selectedBranchId) || siteConfig.branches[0]
  );
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getShortLabel(name) {
  return name
    .replace(" (MMA)", "")
    .replace("Brazilian Jiu-Jitsu & Wrestling", "BJJ & Wrestling")
    .replace("Taekwondo & Youth Self-Defense", "Taekwondo");
}

function splitWordsSafe(element) {
  if (!element) return [];
  if (typeof window.SplitText !== "undefined") {
    if (!element._splitInstance) {
      element._splitInstance = new window.SplitText(element, { type: "words" });
    }
    return element._splitInstance.words || [element];
  }
  return [element];
}

function renderDisciplineChapters() {
  const container = document.getElementById("disciplineChapters");
  const stickyPills = document.getElementById("stickyDisciplinePills");
  const timelineList = document.getElementById("sideTimelineList");

  container.innerHTML = siteConfig.disciplines
    .map((d, idx) => {
      const activeTrackKey = state.activeTracks[d.id] || "beginner";
      const activeTrack = d.tracks[activeTrackKey];

      const trackButtons = Object.entries(d.tracks)
        .map(
          ([key, track]) => `
            <button
              type="button"
              class="track-tab ${key === activeTrackKey ? "is-active" : ""}"
              data-discipline-id="${d.id}"
              data-track-key="${key}"
            >
              ${escapeHtml(track.label)}
            </button>
          `
        )
        .join("");

      const highlightsHtml = d.highlights
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");

      return `
        <article
          class="discipline-chapter"
          id="discipline-${d.id}"
          data-chapter-index="${idx}"
          data-discipline-name="${escapeHtml(d.name)}"
          style="--chapter-accent: ${d.accent};"
        >
          <div class="container">
            <div class="chapter-grid">
              <div class="chapter-visual">
                <img src="${d.image}" alt="${escapeHtml(d.imageAlt)}" loading="${idx < 2 ? "eager" : "lazy"}" />
                <span class="chapter-visual-badge">${d.number} / 0${siteConfig.disciplines.length}</span>
              </div>

              <div class="chapter-body">
                <div class="chapter-index-eyebrow">${d.number} &bull; ${escapeHtml(d.eyebrow)}</div>
                <h3>${escapeHtml(d.name)}</h3>
                <p class="chapter-summary">${escapeHtml(d.summary)}</p>

                <ul class="chapter-highlights">${highlightsHtml}</ul>

                <div class="track-card">
                  <div class="track-tabs" role="tablist" aria-label="${escapeHtml(d.name)} track options">
                    ${trackButtons}
                  </div>
                  <div class="track-readout-meta">
                    <span data-track-label="${d.id}">${escapeHtml(activeTrack.label)}</span>
                    <span data-track-duration="${d.id}">${escapeHtml(activeTrack.duration)}</span>
                  </div>
                  <p class="track-readout-text" data-track-focus="${d.id}">
                    ${escapeHtml(activeTrack.focus)}
                  </p>
                </div>

                <div class="chapter-cta-row">
                  <button
                    type="button"
                    class="btn btn-primary"
                    data-pick-trial-discipline="${escapeHtml(d.name)}"
                  >
                    Try ${escapeHtml(getShortLabel(d.name))} Free &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  stickyPills.innerHTML = siteConfig.disciplines
    .map(
      (d, idx) => `
        <button
          type="button"
          class="sticky-pill ${idx === 0 ? "is-active" : ""}"
          data-sticky-index="${idx}"
          style="--chapter-accent: ${d.accent};"
        >
          ${d.number} ${escapeHtml(getShortLabel(d.name))}
        </button>
      `
    )
    .join("");

  timelineList.innerHTML = siteConfig.disciplines
    .map(
      (d, idx) => `
        <li>
          <button
            type="button"
            class="timeline-step-btn ${idx === 0 ? "is-active" : ""}"
            data-timeline-index="${idx}"
            style="--step-accent: ${d.accent};"
            aria-label="Focus ${escapeHtml(getShortLabel(d.name))}"
          >
            <span class="timeline-node">${d.number}</span>
            <span class="timeline-label">${escapeHtml(getShortLabel(d.name))}</span>
          </button>
        </li>
      `
    )
    .join("");
}

function updateTrackInChapter(disciplineId, trackKey) {
  const discipline = siteConfig.disciplines.find((d) => d.id === disciplineId);
  if (!discipline || !discipline.tracks[trackKey]) return;

  state.activeTracks[disciplineId] = trackKey;
  const track = discipline.tracks[trackKey];
  const chapter = document.getElementById(`discipline-${disciplineId}`);
  if (!chapter) return;

  chapter.querySelectorAll(".track-tab").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.trackKey === trackKey);
  });

  const labelEl = chapter.querySelector(`[data-track-label="${disciplineId}"]`);
  const durationEl = chapter.querySelector(`[data-track-duration="${disciplineId}"]`);
  const focusEl = chapter.querySelector(`[data-track-focus="${disciplineId}"]`);

  if (labelEl) labelEl.textContent = track.label;
  if (durationEl) durationEl.textContent = track.duration;
  if (focusEl) {
    focusEl.textContent = track.focus;
    if (typeof window.gsap !== "undefined") {
      window.gsap.fromTo(
        [labelEl, durationEl, focusEl],
        { y: 8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.28, stagger: 0.04, ease: "power2.out", clearProps: "transform,opacity" }
      );
    }
  }
}

function animateBranchStage() {
  const stageEl = document.getElementById("branchStage");
  if (!stageEl || typeof window.gsap === "undefined") return;
  const items = stageEl.querySelectorAll(
    "h3, .branch-address, .branch-landmark, .facility-chip, .branch-actions-row .btn, .branch-timings-box h4, .timing-row"
  );
  window.gsap.fromTo(
    items,
    { y: 14, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.36, stagger: 0.04, ease: "power2.out", clearProps: "transform,opacity" }
  );
}

function renderBranches({ animateContent = false } = {}) {
  const tabsEl = document.getElementById("branchTabs");
  const stageEl = document.getElementById("branchStage");
  const branch = getSelectedBranch();

  tabsEl.innerHTML = siteConfig.branches
    .map(
      (b) => `
        <button
          type="button"
          class="branch-tab ${b.id === branch.id ? "is-active" : ""}"
          data-branch-tab="${b.id}"
        >
          ${escapeHtml(b.shortName)}
        </button>
      `
    )
    .join("");

  stageEl.innerHTML = `
    <div>
      <h3>${escapeHtml(branch.fullName)}</h3>
      <p class="branch-address">${escapeHtml(branch.address)}</p>
      <p class="branch-landmark">${escapeHtml(branch.landmark)}</p>
      <div class="branch-facilities">
        ${branch.facilities.map((f) => `<span class="facility-chip">${escapeHtml(f)}</span>`).join("")}
      </div>
      <div class="branch-actions-row" style="display:flex; flex-wrap:wrap; gap:0.75rem;">
        <a href="${branch.mapsQueryUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
          Open in Google Maps &nearr;
        </a>
        <a href="#trial" class="btn btn-primary" data-pick-branch-for-trial="${branch.id}">
          Book Trial at ${escapeHtml(branch.shortName)}
        </a>
      </div>
    </div>

    <div class="branch-timings-box">
      <h4>Sample Batch Schedule (Confirm at Desk)</h4>
      ${branch.sampleTimings
        .map(
          (row) => `
            <div class="timing-row">
              <span>${escapeHtml(row.label)}</span>
              <strong>${escapeHtml(row.value)}</strong>
            </div>
          `
        )
        .join("")}
    </div>
  `;

  if (animateContent) {
    animateBranchStage();
  }
}

function renderPlans() {
  const grid = document.getElementById("plansGrid");
  grid.innerHTML = siteConfig.membershipPlans
    .map(
      (plan) => `
        <article class="plan-card ${plan.tierGlow ? `plan-card-${plan.tierGlow}` : ""}">
          <div>
            <span class="plan-badge ${plan.featured ? "plan-badge-best" : ""}">${escapeHtml(plan.badge)}</span>
            <h3>${escapeHtml(plan.name)}</h3>
            <div class="plan-price">${escapeHtml(plan.price)}</div>
            <p class="plan-subtext">${escapeHtml(plan.subtext)}</p>
            <ul class="plan-features">
              ${plan.features.map((f) => `<li>&bull; ${escapeHtml(f)}</li>`).join("")}
            </ul>
          </div>
          <a href="#trial" class="btn btn-ghost plan-cta" data-pick-plan="${escapeHtml(plan.name)}">
            Start With Free Trial
          </a>
        </article>
      `
    )
    .join("");
}

function findAvailabilityConflict(candidate = {}) {
  const check = {
    audience: candidate.audience ?? state.selectedAudience,
    discipline: candidate.discipline ?? state.selectedDiscipline,
    branchId: candidate.branchId ?? state.selectedBranchId,
    slot: candidate.slot ?? state.selectedSlot,
  };
  const rules = siteConfig.trialFormOptions.availabilityRules || [];
  return (
    rules.find((rule) =>
      Object.entries(rule.match).every(([key, val]) => check[key] === val)
    ) || null
  );
}

function isOptionFlagged(key, value) {
  return Boolean(findAvailabilityConflict({ [key]: value }));
}

function buildTrialMessage() {
  const branch = getSelectedBranch();
  const conflict = findAvailabilityConflict();
  const nameLine = state.visitorName.trim() ? `Name: ${state.visitorName.trim()}\n` : "";
  const planLine = state.selectedPlan ? `Plan Interest: ${state.selectedPlan}\n` : "";

  if (conflict) {
    return (
      `Hi Fighting Choice Gurugram team!\n` +
      `I'd like to check custom batch availability:\n` +
      `${nameLine}` +
      `Program: ${state.selectedAudience}\n` +
      `Discipline: ${state.selectedDiscipline}\n` +
      `Centre: ${branch.fullName}\n` +
      `Requested Slot: ${state.selectedSlot}\n` +
      `${planLine}\n` +
      `Is this combination possible, or which nearest slot do you recommend?`
    );
  }

  return (
    `Hi Fighting Choice Gurugram team!\n` +
    `I'd like to book a Free Trial Class:\n` +
    `${nameLine}` +
    `Program: ${state.selectedAudience}\n` +
    `Discipline: ${state.selectedDiscipline}\n` +
    `Centre: ${branch.fullName}\n` +
    `Preferred Slot: ${state.selectedSlot}\n` +
    `${planLine}\n` +
    `Please confirm the next available trial batch timing!`
  );
}

function renderAvailabilityAlert() {
  const alertEl = document.getElementById("availabilityAlert");
  if (!alertEl) return;
  const conflict = findAvailabilityConflict();

  if (!conflict) {
    alertEl.hidden = true;
    alertEl.innerHTML = "";
    return;
  }

  const fixLabel = conflict.recommendedSlot
    ? `Switch to ${conflict.recommendedSlot}`
    : conflict.recommendedDiscipline
      ? `Switch to ${getShortLabel(conflict.recommendedDiscipline)}`
      : "Reset to Available";

  alertEl.hidden = false;
  alertEl.innerHTML = `
    <p>${escapeHtml(conflict.reason)}</p>
    <button type="button" class="btn-fix-combo" data-fix-combo="true">
      ${escapeHtml(fixLabel)}
    </button>
  `;
}

function renderTrialBuilder() {
  const audienceEl = document.getElementById("audienceOptions");
  const disciplineEl = document.getElementById("disciplineOptions");
  const branchEl = document.getElementById("branchOptions");
  const slotEl = document.getElementById("slotOptions");

  audienceEl.innerHTML = siteConfig.trialFormOptions.audiences
    .map((a) => {
      const flagged = isOptionFlagged("audience", a);
      return `
        <button
          type="button"
          class="option-pill ${a === state.selectedAudience ? "is-selected" : ""} ${flagged ? "is-unavailable" : ""}"
          data-audience="${escapeHtml(a)}"
          title="${flagged ? "Limited availability with current choices — click to check options" : ""}"
        >
          ${escapeHtml(a)}
        </button>
      `;
    })
    .join("");

  disciplineEl.innerHTML = siteConfig.disciplines
    .map((d) => {
      const flagged = isOptionFlagged("discipline", d.name);
      return `
        <button
          type="button"
          class="option-pill ${d.name === state.selectedDiscipline ? "is-selected" : ""} ${flagged ? "is-unavailable" : ""}"
          data-trial-discipline="${escapeHtml(d.name)}"
          title="${flagged ? "Limited availability with current choices — click to check options" : ""}"
        >
          ${escapeHtml(getShortLabel(d.name))}${flagged ? " *" : ""}
        </button>
      `;
    })
    .join("");

  branchEl.innerHTML = siteConfig.branches
    .map((b) => {
      const flagged = isOptionFlagged("branchId", b.id);
      return `
        <button
          type="button"
          class="option-pill ${b.id === state.selectedBranchId ? "is-selected" : ""} ${flagged ? "is-unavailable" : ""}"
          data-trial-branch="${b.id}"
          title="${flagged ? "Limited availability with current choices — click to check options" : ""}"
        >
          ${escapeHtml(b.shortName)}${flagged ? " *" : ""}
        </button>
      `;
    })
    .join("");

  slotEl.innerHTML = siteConfig.trialFormOptions.slots
    .map((s) => {
      const flagged = isOptionFlagged("slot", s);
      return `
        <button
          type="button"
          class="option-pill ${s === state.selectedSlot ? "is-selected" : ""} ${flagged ? "is-unavailable" : ""}"
          data-slot="${escapeHtml(s)}"
          title="${flagged ? "Unavailable with current selections — click to check" : ""}"
        >
          ${escapeHtml(s)}${flagged ? " (Check)" : ""}
        </button>
      `;
    })
    .join("");

  renderAvailabilityAlert();
  updateWhatsAppOutput();
}

function updateWhatsAppOutput({ pulse = false } = {}) {
  const message = buildTrialMessage();
  const bubble = document.getElementById("whatsappMessagePreview");
  bubble.textContent = message;
  const waUrl = `https://wa.me/${siteConfig.brand.whatsappDigits}?text=${encodeURIComponent(message)}`;
  document.getElementById("whatsappSendLink").href = waUrl;

  if (pulse && typeof window.gsap !== "undefined") {
    window.gsap.fromTo(
      bubble,
      { scale: 0.985 },
      { scale: 1, duration: 0.25, ease: "power2.out", clearProps: "transform" }
    );
  }
}

function renderFaq() {
  const list = document.getElementById("faqList");
  list.innerHTML = siteConfig.faqs
    .map(
      (item, idx) => `
        <div class="faq-item">
          <button
            type="button"
            class="faq-trigger"
            aria-expanded="${idx === 0 ? "true" : "false"}"
            data-faq-index="${idx}"
          >
            <span>${escapeHtml(item.q)}</span>
            <span aria-hidden="true">${idx === 0 ? "−" : "+"}</span>
          </button>
          <div class="faq-answer" ${idx === 0 ? "" : "hidden"}>
            ${escapeHtml(item.a)}
          </div>
        </div>
      `
    )
    .join("");
}

function centerActivePillSmoothly(index) {
  const stickyPills = document.getElementById("stickyDisciplinePills");
  const activePill = stickyPills?.querySelector(`[data-sticky-index="${index}"]`);
  if (!stickyPills || !activePill) return;

  const targetLeft =
    activePill.offsetLeft - stickyPills.clientWidth / 2 + activePill.clientWidth / 2;
  const clampedLeft = Math.max(
    0,
    Math.min(targetLeft, stickyPills.scrollWidth - stickyPills.clientWidth)
  );

  if (typeof window.gsap !== "undefined") {
    window.gsap.to(stickyPills, {
      scrollLeft: clampedLeft,
      duration: 0.42,
      ease: "power2.out",
      overwrite: "auto",
    });
  } else {
    stickyPills.scrollTo({ left: clampedLeft, behavior: "smooth" });
  }
}

/**
 * Single source of truth for header pills, 01/06 counter, and side timeline nodes.
 * Always called by the chapter physically occupying the viewport center.
 */
function setActiveChapterIndicator(index, total) {
  const clamped = Math.max(0, Math.min(index, total - 1));
  state.activeChapterIndex = clamped;

  const readout = document.getElementById("scrollProgressReadout");
  if (readout) readout.textContent = `0${clamped + 1} / 0${total}`;

  document.querySelectorAll("[data-sticky-index]").forEach((el) => {
    el.classList.toggle("is-active", Number(el.dataset.stickyIndex) === clamped);
  });

  document.querySelectorAll("[data-timeline-index]").forEach((el) => {
    const idx = Number(el.dataset.timelineIndex);
    el.classList.toggle("is-active", idx === clamped);
    el.classList.toggle("is-passed", idx < clamped);
  });

  const activeDiscipline = siteConfig.disciplines[clamped];
  const disciplinesEl = document.getElementById("disciplines");
  if (activeDiscipline && disciplinesEl) {
    disciplinesEl.style.setProperty("--active-discipline-accent", activeDiscipline.accent);
  }

  centerActivePillSmoothly(clamped);
}

function toggleDisciplineHeader(isHeaderActive) {
  const mainShell = document.getElementById("mainHeaderShell");
  const disciplineBar = document.getElementById("disciplineHeaderBar");

  mainShell?.classList.toggle("is-hidden-for-disciplines", isHeaderActive);
  disciplineBar?.classList.toggle("is-active-header", isHeaderActive);
  disciplineBar?.setAttribute("aria-hidden", String(!isHeaderActive));
}

function toggleSideTimeline(isTimelineVisible) {
  const sideTimeline = document.getElementById("sideTimeline");
  sideTimeline?.classList.toggle("is-visible", isTimelineVisible);
  sideTimeline?.setAttribute("aria-hidden", String(!isTimelineVisible));
}

function toggleDisciplineChrome(isDisciplineActive) {
  toggleDisciplineHeader(isDisciplineActive);
  toggleSideTimeline(isDisciplineActive);
}

function scrollToTargetSmoothly(target) {
  if (smootherInstance) {
    if (typeof target === "number") {
      smootherInstance.scrollTo(target, true);
      return;
    }
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return;
    if (el.id === "top") {
      smootherInstance.scrollTo(0, true);
      return;
    }
    let align = "top 82px";
    if (el.id === "disciplines") align = "top top";
    else if (el.classList.contains("discipline-chapter")) align = "center center";
    smootherInstance.scrollTo(el, true, align);
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  const block = el?.classList.contains("discipline-chapter") ? "center" : "start";
  el?.scrollIntoView({ behavior: "smooth", block });
}

function jumpToDiscipline(index) {
  const total = siteConfig.disciplines.length;
  const clamped = Math.max(0, Math.min(index, total - 1));
  const chapter = document.querySelector(`[data-chapter-index="${clamped}"]`);
  if (chapter) {
    setActiveChapterIndicator(clamped, total);
    scrollToTargetSmoothly(chapter);
  }
}

function syncHeroTopSpacing() {
  const shell = document.getElementById("mainHeaderShell");
  if (!shell) return;
  document.documentElement.style.setProperty("--chrome-height", `${shell.offsetHeight}px`);
}

function syncDisciplineChromeFromBounds(disciplinesSection, branchesSection) {
  if (!disciplinesSection) return;
  const dRect = disciplinesSection.getBoundingClientRect();
  const bRect = branchesSection ? branchesSection.getBoundingClientRect() : null;
  const vh = window.innerHeight || document.documentElement.clientHeight;

  const isHeaderActive = dRect.top <= vh * 0.28 && (!bRect || bRect.top > vh * 0.38);
  const isTimelineVisible =
    window.innerWidth >= 1080 &&
    dRect.top <= vh * 0.38 &&
    (!bRect || bRect.top > vh * 0.78);

  toggleDisciplineHeader(isHeaderActive);
  toggleSideTimeline(isTimelineVisible);

  const totalSpan = Math.max(1, dRect.height - vh * 0.25);
  const rawProgress = (vh * 0.28 - dRect.top) / totalSpan;
  const pct = (Math.max(0, Math.min(1, rawProgress)) * 100).toFixed(1);

  const headerProgressFill = document.getElementById("disciplineProgressFill");
  const sideTimelineFill = document.getElementById("sideTimelineFill");
  if (headerProgressFill) headerProgressFill.style.width = `${pct}%`;
  if (sideTimelineFill) sideTimelineFill.style.height = `${pct}%`;
}

function setupFallbackMode(chapters, disciplinesSection) {
  const branchesSection = document.getElementById("branches");
  const chapterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.chapterIndex || 0);
          setActiveChapterIndicator(idx, chapters.length);
        }
      });
    },
    { threshold: 0.45 }
  );
  chapters.forEach((ch) => chapterObserver.observe(ch));

  const onSync = () => syncDisciplineChromeFromBounds(disciplinesSection, branchesSection);
  window.addEventListener("scroll", onSync, { passive: true });
  window.addEventListener("resize", onSync, { passive: true });
  onSync();
}

function setupGsapExperience(chapters, disciplinesSection) {
  const { gsap, ScrollTrigger, ScrollSmoother, SplitText } = window;
  gsap.registerPlugin(
    ScrollTrigger,
    ...(ScrollSmoother ? [ScrollSmoother] : []),
    ...(SplitText ? [SplitText] : [])
  );

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    setupFallbackMode(chapters, disciplinesSection);
    return;
  }

  if (ScrollSmoother) {
    smootherInstance = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.1,
      smoothTouch: 0.1,
      effects: false,
    });
  }

  // 1. Hero Sequential Kinetic Entrance + Scroll Scrub Depth
  const heroWords = splitWordsSafe(document.getElementById("heroHeading"));
  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTl
    .from(".hero-eyebrow", { y: 18, opacity: 0, duration: 0.45, clearProps: "transform,opacity" })
    .from(heroWords, { y: 34, opacity: 0, duration: 0.55, stagger: 0.055, clearProps: "transform,opacity" }, "-=0.22")
    .from(".hero-subtitle", { y: 18, opacity: 0, duration: 0.48, clearProps: "transform,opacity" }, "-=0.28")
    .from(".hero-branch-chips .branch-chip", { y: 14, scale: 0.92, opacity: 0, duration: 0.38, stagger: 0.08, clearProps: "transform,opacity" }, "-=0.26")
    .from(".hero-cta-row .btn", { y: 16, opacity: 0, duration: 0.4, stagger: 0.09, clearProps: "transform,opacity" }, "-=0.24")
    .from(".hero-trust-strip > div", { y: 14, opacity: 0, duration: 0.38, stagger: 0.08, clearProps: "transform,opacity" }, "-=0.22");

  gsap.to("#heroBgImage", {
    yPercent: 12,
    scale: 1.08,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  // 2. Live Bounds Sync for Swapped Header & Desktop Side Timeline (Zero Overlap Guarantee)
  const total = chapters.length;
  const branchesSection = document.getElementById("branches");

  if (disciplinesSection && total > 1) {
    const onBoundsSync = () => syncDisciplineChromeFromBounds(disciplinesSection, branchesSection);
    gsap.ticker.add(onBoundsSync);
    window.addEventListener("resize", onBoundsSync, { passive: true });
    onBoundsSync();
  }

  // 3. Per-Chapter Sync + Directional GSAP Card Swipe-In & Element Choreography
  chapters.forEach((chapter, idx) => {
    ScrollTrigger.create({
      trigger: chapter,
      start: "top 50%",
      end: "bottom 50%",
      onEnter: () => setActiveChapterIndicator(idx, total),
      onEnterBack: () => setActiveChapterIndicator(idx, total),
    });

    const card = chapter.querySelector(".chapter-grid");
    const visual = chapter.querySelector(".chapter-visual");
    const img = chapter.querySelector(".chapter-visual img");
    const badge = chapter.querySelector(".chapter-visual-badge");
    const eyebrow = chapter.querySelector(".chapter-index-eyebrow");
    const headingWords = splitWordsSafe(chapter.querySelector("h3"));
    const summary = chapter.querySelector(".chapter-summary");
    const highlights = chapter.querySelectorAll(".chapter-highlights li");
    const trackCard = chapter.querySelector(".track-card");
    const trackTabs = chapter.querySelectorAll(".track-tab");
    const ctaBtn = chapter.querySelector(".chapter-cta-row .btn");

    const swipeOffset = idx % 2 === 0 ? -48 : 48;

    const chapterTl = gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: {
        trigger: chapter,
        start: "top 86%",
        toggleActions: "play none none reverse",
      },
    });

    if (card) {
      chapterTl.from(
        card,
        { x: swipeOffset, y: 26, scale: 0.96, opacity: 0, duration: 0.56, clearProps: "transform,opacity" },
        0
      );
    }

    if (visual) {
      chapterTl.from(
        visual,
        { clipPath: "inset(14% 0% 14% 0%)", opacity: 0.35, duration: 0.5, clearProps: "clipPath,opacity" },
        0
      );
    }

    if (img) {
      chapterTl.from(
        img,
        { scale: 1.14, duration: 0.7, ease: "power2.out", clearProps: "transform" },
        0
      );
    }

    if (badge) {
      chapterTl.from(
        badge,
        { scale: 0.82, opacity: 0, duration: 0.34, ease: "back.out(1.6)", clearProps: "transform,opacity" },
        0.12
      );
    }

    if (eyebrow) {
      chapterTl.from(
        eyebrow,
        { x: -16, opacity: 0, duration: 0.34, clearProps: "transform,opacity" },
        0.06
      );
    }

    if (headingWords.length) {
      chapterTl.from(
        headingWords,
        { y: 24, opacity: 0, duration: 0.42, stagger: 0.045, clearProps: "transform,opacity" },
        0.1
      );
    }

    if (summary) {
      chapterTl.from(
        summary,
        { y: 14, opacity: 0, duration: 0.36, clearProps: "transform,opacity" },
        0.2
      );
    }

    if (highlights.length) {
      chapterTl.from(
        highlights,
        { x: -14, opacity: 0, duration: 0.32, stagger: 0.07, clearProps: "transform,opacity" },
        0.26
      );
    }

    if (trackCard) {
      chapterTl.from(
        trackCard,
        { y: 16, opacity: 0, duration: 0.36, clearProps: "transform,opacity" },
        0.32
      );
    }

    if (trackTabs.length) {
      chapterTl.from(
        trackTabs,
        { scale: 0.9, opacity: 0, duration: 0.28, stagger: 0.045, clearProps: "transform,opacity" },
        0.38
      );
    }

    if (ctaBtn) {
      chapterTl.from(
        ctaBtn,
        { y: 14, scale: 0.94, opacity: 0, duration: 0.38, ease: "back.out(1.4)", clearProps: "transform,opacity" },
        0.44
      );
    }
  });

  // 4. Branches Per-Element Choreography
  const branchHeadingWords = splitWordsSafe(document.getElementById("branchesHeading"));
  const branchTl = gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger: { trigger: "#branches", start: "top 80%", once: true },
  });
  branchTl
    .from("#branches .section-kicker", { x: -16, opacity: 0, duration: 0.35, clearProps: "transform,opacity" })
    .from(branchHeadingWords, { y: 24, opacity: 0, duration: 0.45, stagger: 0.045, clearProps: "transform,opacity" }, "-=0.2")
    .from("#branches .branch-tab", { y: 12, scale: 0.92, opacity: 0, duration: 0.35, stagger: 0.07, clearProps: "transform,opacity" }, "-=0.25")
    .add(() => animateBranchStage(), "-=0.2");

  // 5. Plans Per-Element Choreography
  const plansHeadingWords = splitWordsSafe(document.getElementById("plansHeading"));
  const plansHeaderTl = gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger: { trigger: "#plans", start: "top 82%", once: true },
  });
  plansHeaderTl
    .from("#plans .section-kicker", { y: 12, opacity: 0, duration: 0.34, clearProps: "transform,opacity" })
    .from(plansHeadingWords, { y: 24, opacity: 0, duration: 0.44, stagger: 0.04, clearProps: "transform,opacity" }, "-=0.18")
    .from("#plans .section-header-center p", { y: 14, opacity: 0, duration: 0.38, clearProps: "transform,opacity" }, "-=0.2");

  document.querySelectorAll("#plansGrid .plan-card").forEach((card, cardIdx) => {
    const pieces = card.querySelectorAll(
      ".plan-badge, h3, .plan-price, .plan-subtext, .plan-features li, .btn"
    );
    gsap.from(card, {
      y: 28,
      opacity: 0,
      duration: 0.48,
      delay: cardIdx * 0.07,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: "#plansGrid", start: "top 82%", once: true },
    });
    gsap.from(pieces, {
      y: 12,
      opacity: 0,
      duration: 0.34,
      stagger: 0.04,
      delay: 0.1 + cardIdx * 0.08,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: "#plansGrid", start: "top 82%", once: true },
    });
  });

  // 6. Free Trial Builder & WhatsApp Preview Element Choreography
  const trialHeadingWords = splitWordsSafe(document.getElementById("trialHeading"));
  const trialTl = gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger: { trigger: "#trial", start: "top 80%", once: true },
  });
  trialTl
    .from(".trial-builder-card .section-kicker", { x: -14, opacity: 0, duration: 0.32, clearProps: "transform,opacity" })
    .from(trialHeadingWords, { y: 22, opacity: 0, duration: 0.42, stagger: 0.045, clearProps: "transform,opacity" }, "-=0.18")
    .from(".trial-sub", { y: 12, opacity: 0, duration: 0.35, clearProps: "transform,opacity" }, "-=0.2")
    .from("#trial .builder-group", { y: 16, opacity: 0, duration: 0.34, stagger: 0.07, clearProps: "transform,opacity" }, "-=0.15")
    .from("#trial .option-pill", { scale: 0.9, opacity: 0, duration: 0.25, stagger: 0.02, clearProps: "transform,opacity" }, "-=0.35")
    .from(
      ".trial-preview-card .whatsapp-preview-header, .trial-preview-card .wa-helper-note, #whatsappMessagePreview, .trial-preview-card .wa-actions .btn",
      { y: 16, scale: 0.97, opacity: 0, duration: 0.38, stagger: 0.08, clearProps: "transform,opacity" },
      "-=0.45"
    );

  // 7. FAQ Per-Item Cascade
  const faqHeadingWords = splitWordsSafe(document.getElementById("faqHeading"));
  const faqTl = gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger: { trigger: "#faq", start: "top 82%", once: true },
  });
  faqTl
    .from("#faq .section-kicker", { y: 12, opacity: 0, duration: 0.32, clearProps: "transform,opacity" })
    .from(faqHeadingWords, { y: 22, opacity: 0, duration: 0.42, stagger: 0.045, clearProps: "transform,opacity" }, "-=0.18")
    .from("#faqList .faq-item", { y: 18, opacity: 0, duration: 0.36, stagger: 0.09, clearProps: "transform,opacity" }, "-=0.18");

  // Recompute trigger bounds once fonts & images finish settling
  document.fonts?.ready?.then(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
}

function setupScrollExperience() {
  const chapters = Array.from(document.querySelectorAll(".discipline-chapter"));
  const disciplinesSection = document.getElementById("disciplines");
  setActiveChapterIndicator(0, chapters.length);

  if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
    setupGsapExperience(chapters, disciplinesSection);
  } else {
    setupFallbackMode(chapters, disciplinesSection);
  }
}

function setupEvents() {
  document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    scrollToTargetSmoothly(target);
  });

  const dismissBtn = document.getElementById("dismissBannerBtn");
  const banner = document.getElementById("previewBanner");
  dismissBtn?.addEventListener("click", () => {
    if (banner) banner.hidden = true;
    syncHeroTopSpacing();
    window.ScrollTrigger?.refresh();
  });

  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");

  function closeDrawer() {
    if (!menuBtn || !drawer) return;
    drawer.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }

  menuBtn?.addEventListener("click", () => {
    const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
    drawer.hidden = isExpanded;
    menuBtn.setAttribute("aria-expanded", String(!isExpanded));
  });

  drawer?.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeDrawer();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });

  document.getElementById("stickyDisciplinePills")?.addEventListener("click", (e) => {
    const pill = e.target.closest("[data-sticky-index]");
    if (pill) jumpToDiscipline(Number(pill.dataset.stickyIndex));
  });

  document.getElementById("sideTimelineList")?.addEventListener("click", (e) => {
    const stepBtn = e.target.closest("[data-timeline-index]");
    if (stepBtn) jumpToDiscipline(Number(stepBtn.dataset.timelineIndex));
  });

  const stickyPills = document.getElementById("stickyDisciplinePills");
  stickyPills?.addEventListener(
    "wheel",
    (e) => {
      if (stickyPills.scrollWidth <= stickyPills.clientWidth) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        const target = Math.max(
          0,
          Math.min(
            stickyPills.scrollLeft + e.deltaY * 1.4,
            stickyPills.scrollWidth - stickyPills.clientWidth
          )
        );
        if (typeof window.gsap !== "undefined") {
          window.gsap.to(stickyPills, {
            scrollLeft: target,
            duration: 0.35,
            ease: "power2.out",
            overwrite: "auto",
          });
        } else {
          stickyPills.scrollLeft = target;
        }
      }
    },
    { passive: false }
  );

  document.getElementById("disciplineChapters")?.addEventListener("click", (e) => {
    const trackBtn = e.target.closest(".track-tab");
    if (trackBtn) {
      updateTrackInChapter(trackBtn.dataset.disciplineId, trackBtn.dataset.trackKey);
      return;
    }

    const pickTrialBtn = e.target.closest("[data-pick-trial-discipline]");
    if (pickTrialBtn) {
      state.selectedDiscipline = pickTrialBtn.dataset.pickTrialDiscipline;
      renderTrialBuilder();
      scrollToTargetSmoothly("#trial");
    }
  });

  document.querySelectorAll("[data-select-branch]").forEach((el) => {
    el.addEventListener("click", () => {
      state.selectedBranchId = el.dataset.selectBranch;
      renderBranches({ animateContent: true });
      renderTrialBuilder();
    });
  });

  document.getElementById("branches")?.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-branch-tab]");
    if (tab) {
      state.selectedBranchId = tab.dataset.branchTab;
      renderBranches({ animateContent: true });
      renderTrialBuilder();
      return;
    }

    const pickBranch = e.target.closest("[data-pick-branch-for-trial]");
    if (pickBranch) {
      state.selectedBranchId = pickBranch.dataset.pickBranchForTrial;
      renderTrialBuilder();
    }
  });

  document.getElementById("plansGrid")?.addEventListener("click", (e) => {
    const planBtn = e.target.closest("[data-pick-plan]");
    if (planBtn) {
      state.selectedPlan = planBtn.dataset.pickPlan;
      updateWhatsAppOutput({ pulse: true });
    }
  });

  document.getElementById("trial")?.addEventListener("click", (e) => {
    const fixBtn = e.target.closest("[data-fix-combo]");
    if (fixBtn) {
      const conflict = findAvailabilityConflict();
      if (conflict?.recommendedSlot) state.selectedSlot = conflict.recommendedSlot;
      if (conflict?.recommendedDiscipline) state.selectedDiscipline = conflict.recommendedDiscipline;
      renderTrialBuilder();
      updateWhatsAppOutput({ pulse: true });
      return;
    }

    const aud = e.target.closest("[data-audience]");
    if (aud) {
      state.selectedAudience = aud.dataset.audience;
      renderTrialBuilder();
      updateWhatsAppOutput({ pulse: true });
      return;
    }
    const disc = e.target.closest("[data-trial-discipline]");
    if (disc) {
      state.selectedDiscipline = disc.dataset.trialDiscipline;
      renderTrialBuilder();
      updateWhatsAppOutput({ pulse: true });
      return;
    }
    const br = e.target.closest("[data-trial-branch]");
    if (br) {
      state.selectedBranchId = br.dataset.trialBranch;
      renderBranches();
      renderTrialBuilder();
      updateWhatsAppOutput({ pulse: true });
      return;
    }
    const sl = e.target.closest("[data-slot]");
    if (sl) {
      state.selectedSlot = sl.dataset.slot;
      renderTrialBuilder();
      updateWhatsAppOutput({ pulse: true });
    }
  });

  document.getElementById("visitorName")?.addEventListener("input", (e) => {
    state.visitorName = e.target.value;
    updateWhatsAppOutput();
  });

  document.getElementById("copyMessageBtn")?.addEventListener("click", async () => {
    const feedback = document.getElementById("copyFeedback");
    try {
      await navigator.clipboard.writeText(buildTrialMessage());
      feedback.textContent = "Copied WhatsApp trial message to clipboard.";
    } catch {
      feedback.textContent = "Copy manually from the preview box above.";
    }
  });

  document.getElementById("faqList")?.addEventListener("click", (e) => {
    const trigger = e.target.closest(".faq-trigger");
    if (!trigger) return;
    const item = trigger.closest(".faq-item");
    const answer = item?.querySelector(".faq-answer");
    const icon = trigger.querySelector("span[aria-hidden='true']");
    const open = trigger.getAttribute("aria-expanded") === "true";

    trigger.setAttribute("aria-expanded", String(!open));
    if (answer) {
      answer.hidden = open;
      if (!open && typeof window.gsap !== "undefined") {
        window.gsap.fromTo(
          answer,
          { y: -6, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.25, ease: "power2.out", clearProps: "transform,opacity" }
        );
      }
    }
    if (icon) icon.textContent = open ? "+" : "−";
    window.ScrollTrigger?.refresh();
  });

  window.addEventListener("resize", () => {
    syncHeroTopSpacing();
    window.ScrollTrigger?.refresh();
  });

  window.addEventListener("load", () => {
    syncHeroTopSpacing();
    window.ScrollTrigger?.refresh();
  });
}

function init() {
  syncHeroTopSpacing();
  renderDisciplineChapters();
  renderBranches();
  renderPlans();
  renderTrialBuilder();
  renderFaq();
  setupScrollExperience();
  setupEvents();
}

init();
