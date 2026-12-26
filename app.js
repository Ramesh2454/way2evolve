(() => {
  "use strict";

  const STORAGE_KEY = "way2evolve_journal_v1";
  const THEME_KEY = "way2evolve_theme_v1";

  const DEFAULT_TAGS = [
    "Focus",
    "Work",
    "Way2Grow",
    "Health",
    "Learning",
    "Ideas",
    "Mind & Attention",
    "Discipline",
    "Family",
    "Fuel"
  ];

  const MOOD_LABELS = {
    1: "1 · Drained",
    2: "2 · Low",
    3: "3 · Steady",
    4: "4 · Focused",
    5: "5 · Radiant"
  };

  const CORE_FIELD_LABELS = {
    intentions: "Intention / Top 3 Priorities",
    gratitude: "Grateful For / Excited About",
    friction: "Potential Friction / Obstacle",
    wins: "Key Wins & Progress",
    lessons: "What Drained Energy / Lessons Learned",
    openLoop: "Open Loop / Note for Tomorrow"
  };

  // Behavioral Science Split:
  // 1. Morning = Prospective Priming, Implementation Intentions (If-Then), Pre-Commitment (M1–M6)
  const MORNING_QUESTIONNAIRE_SECTIONS = [
    {
      id: "m_attention_shield",
      title: "1. Attention Shield (Prospective Priming & If–Then Plan)",
      questions: [
        {
          key: "m1",
          num: "M1",
          text: "Attentional Anchor: Where do I want my deepest focus to go today before notifications or loops pull it away?",
          hint: "Prospective priming — define your primary cognitive target."
        },
        {
          key: "m2",
          num: "M2",
          text: "If–Then Trigger Plan: When I feel the urge to escape, scroll, or switch tasks today, what is my pre-committed reset action?",
          hint: "Implementation intention: \"If I feel [trigger], then I will [2-minute reset].\""
        }
      ]
    },
    {
      id: "m_way2grow_compass",
      title: "2. Way2Grow Compass (Identity & Direction)",
      questions: [
        {
          key: "m3",
          num: "M3",
          text: "Vision Alignment: Which single action today would genuinely move me toward my larger Way2Grow vision — even if it feels uncomfortable?",
          hint: "Mental contrasting — bridge the gap between aspiration and today's behavior."
        }
      ]
    },
    {
      id: "m_body_discipline",
      title: "3. Body, Discipline & Fuel Pre-Commitment",
      questions: [
        {
          key: "m4",
          num: "M4",
          text: "Somatic & Fuel Baseline: How will I nourish, move, and protect my physical energy today so my mind stays clear?",
          hint: "Movement, hydration, posture, intentional meals."
        },
        {
          key: "m5",
          num: "M5",
          text: "Non-Negotiable Discipline: What is one act of discipline or self-respect I am committing to today?",
          hint: "Gym, deep work block, restraint, saying no."
        }
      ]
    },
    {
      id: "m_social_curiosity",
      title: "4. Social Presence & Curiosity Intention",
      questions: [
        {
          key: "m6",
          num: "M6",
          text: "Presence & Curiosity: Who do I want to show up meaningfully for today, or what thread of curiosity do I want to explore?",
          hint: "Prosocial intention + intrinsic motivation."
        }
      ]
    }
  ];

  // 2. Evening = Retrospective Audit, Cognitive Reappraisal & Pattern Extraction (Q1–Q15)
  const EVENING_QUESTIONNAIRE_SECTIONS = [
    {
      id: "mind_attention",
      title: "1. Mind & Attention (Dopamine & Escape Audit · Q1–Q3)",
      questions: [
        {
          key: "q1",
          num: "Q1",
          text: "Where did your attention naturally flow today — even when you didn’t intend it to?",
          hint: "Describe platforms, thoughts, worries, or loops you noticed."
        },
        {
          key: "q2",
          num: "Q2",
          text: "After spending time there, how did your mind and emotional state feel?",
          hint: "Foggy, sharp, restless, calm, anxious, motivated — explain in your own words."
        },
        {
          key: "q3",
          num: "Q3",
          text: "What moment today made you want to escape, scroll, or switch tasks — and what do you think you were avoiding underneath?",
          hint: ""
        }
      ]
    },
    {
      id: "work_direction",
      title: "2. Work & Direction (Way2Grow Narrative Honesty · Q4–Q6)",
      questions: [
        {
          key: "q4",
          num: "Q4",
          text: "What actually mattered in your Way2Grow work today — even if it didn’t look productive on the surface?",
          hint: ""
        },
        {
          key: "q5",
          num: "Q5",
          text: "What did you not do today that you knew you should — and what story did you tell yourself to justify it?",
          hint: ""
        },
        {
          key: "q6",
          num: "Q6",
          text: "Did today’s work move you towards or away from the larger Way2Grow vision you hold in your head? Explain how.",
          hint: ""
        }
      ]
    },
    {
      id: "self_development",
      title: "3. Self-Development (Somatic, Discipline & Resistance Loop · Q7–Q9)",
      questions: [
        {
          key: "q7",
          num: "Q7",
          text: "How did you treat your body today — movement, rest, posture, food — and what effect did it have on your mental clarity?",
          hint: ""
        },
        {
          key: "q8",
          num: "Q8",
          text: "Did you engage in any activity that strengthened your discipline or self-respect today?",
          hint: "Gym, reading, journaling, restraint, saying no — describe briefly."
        },
        {
          key: "q9",
          num: "Q9",
          text: "What inner resistance showed up today — laziness, doubt, distraction, fear — and how did you respond to it?",
          hint: ""
        }
      ]
    },
    {
      id: "family_social",
      title: "4. Family & Social Energy (Co-Regulation & Triggers · Q10–Q11)",
      questions: [
        {
          key: "q10",
          num: "Q10",
          text: "Who did you emotionally connect with today, and how did that interaction change your internal state?",
          hint: ""
        },
        {
          key: "q11",
          num: "Q11",
          text: "Was there any relationship today where you felt distant, irritated, or avoidant? What do you think was underneath that feeling?",
          hint: ""
        }
      ]
    },
    {
      id: "food_fuel",
      title: "5. Food & Physical Fuel (Metabolic & Cognitive Feedback · Q12)",
      questions: [
        {
          key: "q12",
          num: "Q12",
          text: "How did your food choices today influence your energy, mood, and focus?",
          hint: "Be honest — rushed, junk, mindful, nourishing, indulgent."
        }
      ]
    },
    {
      id: "learning_curiosity",
      title: "6. Learning, Curiosity & Side Threads (Intrinsic Drive · Q13–Q14)",
      questions: [
        {
          key: "q13",
          num: "Q13",
          text: "What did you learn, explore, or feel curious about today — even briefly?",
          hint: "Tech, AI, agriculture, psychology, systems, ideas."
        },
        {
          key: "q14",
          num: "Q14",
          text: "Did today increase or decrease your sense of long-term curiosity and growth? Why?",
          hint: ""
        }
      ]
    },
    {
      id: "meaning_tomorrow",
      title: "7. Meaning, Direction & Tomorrow (Metacognitive Shift · Q15)",
      questions: [
        {
          key: "q15",
          num: "Q15",
          text: "Looking back at today as a whole: What pattern do you notice about yourself right now? And what is the one intentional shift you want to make tomorrow?",
          hint: "End with one clear sentence for tomorrow."
        }
      ]
    }
  ];

  const QUESTION_LOOKUP = Object.fromEntries(
    [...MORNING_QUESTIONNAIRE_SECTIONS, ...EVENING_QUESTIONNAIRE_SECTIONS].flatMap((sec) =>
      sec.questions.map((q) => [q.key, `${q.num}. ${q.text}`])
    )
  );

  // State
  const state = {
    mode: new Date().getHours() < 12 ? "morning" : "evening",
    mood: 3,
    selectedTags: new Set(),
    availableTags: [...DEFAULT_TAGS],
    editingId: null,
    filter: "all",
    searchQuery: "",
    entries: [],
    morningAccordionsExpanded: false,
    allAccordionsExpanded: false
  };

  // DOM References
  const el = {
    html: document.documentElement,
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    tabMorning: document.getElementById("tabMorning"),
    tabEvening: document.getElementById("tabEvening"),
    entryDate: document.getElementById("entryDate"),
    liveTimestamp: document.getElementById("liveTimestamp"),
    editingBadge: document.getElementById("editingBadge"),
    cancelEditBtn: document.getElementById("cancelEditBtn"),
    reflectionForm: document.getElementById("reflectionForm"),
    moodLabel: document.getElementById("moodLabel"),
    moodPills: document.querySelectorAll(".mood-pill"),
    morningFields: document.getElementById("morningFields"),
    eveningFields: document.getElementById("eveningFields"),
    morningAccordions: document.getElementById("morningAccordions"),
    morningProgress: document.getElementById("morningProgress"),
    toggleMorningAccordionsBtn: document.getElementById("toggleMorningAccordionsBtn"),
    narrativeAccordions: document.getElementById("narrativeAccordions"),
    narrativeProgress: document.getElementById("narrativeProgress"),
    toggleAllAccordionsBtn: document.getElementById("toggleAllAccordionsBtn"),
    tagChipsContainer: document.getElementById("tagChipsContainer"),
    customTagInput: document.getElementById("customTagInput"),
    addCustomTagBtn: document.getElementById("addCustomTagBtn"),
    clearFormBtn: document.getElementById("clearFormBtn"),
    saveBtnLabel: document.getElementById("saveBtnLabel"),
    timelineContainer: document.getElementById("timelineContainer"),
    entryCountBadge: document.getElementById("entryCountBadge"),
    searchInput: document.getElementById("searchInput"),
    filterPills: document.querySelectorAll(".filter-pill"),
    backupJsonBtn: document.getElementById("backupJsonBtn"),
    restoreJsonInput: document.getElementById("restoreJsonInput"),
    openPdfModalBtn: document.getElementById("openPdfModalBtn"),
    pdfModal: document.getElementById("pdfModal"),
    closePdfModalBtn: document.getElementById("closePdfModalBtn"),
    cancelPdfBtn: document.getElementById("cancelPdfBtn"),
    confirmPdfExportBtn: document.getElementById("confirmPdfExportBtn"),
    pdfRangeRadios: document.querySelectorAll('input[name="pdfRange"]'),
    customDateRangeWrap: document.getElementById("customDateRangeWrap"),
    pdfStartDate: document.getElementById("pdfStartDate"),
    pdfEndDate: document.getElementById("pdfEndDate"),
    pdfPreviewCount: document.getElementById("pdfPreviewCount"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  // =========================================================================
  // Initialization
  // =========================================================================
  function init() {
    initTheme();
    loadEntries();
    renderAccordionsFor(MORNING_QUESTIONNAIRE_SECTIONS, el.morningAccordions, updateAllProgress);
    renderAccordionsFor(EVENING_QUESTIONNAIRE_SECTIONS, el.narrativeAccordions, updateAllProgress);
    renderTagChips();
    setMode(state.mode, false);
    setDefaultDateAndClock();
    bindEvents();
    renderTimeline();
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      el.html.dataset.theme = saved;
    } else if (window.matchMedia?.("(prefers-color-scheme: light)").matches) {
      el.html.dataset.theme = "light";
    }
  }

  function toggleTheme() {
    const next = el.html.dataset.theme === "dark" ? "light" : "dark";
    el.html.dataset.theme = next;
    localStorage.setItem(THEME_KEY, next);
  }

  function getTodayLocalISO() {
    const now = new Date();
    const offsetMs = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
  }

  function setDefaultDateAndClock() {
    const today = getTodayLocalISO();
    el.entryDate.value = today;
    el.pdfEndDate.value = today;

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 6);
    const offsetMs = weekAgo.getTimezoneOffset() * 60000;
    el.pdfStartDate.value = new Date(weekAgo.getTime() - offsetMs).toISOString().slice(0, 10);

    updateClockDisplay();
    setInterval(updateClockDisplay, 30000);
  }

  function updateClockDisplay() {
    const now = new Date();
    el.liveTimestamp.textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  // =========================================================================
  // Mode & Form Rendering
  // =========================================================================
  function setMode(mode, focusField = false) {
    state.mode = mode;
    el.html.dataset.mode = mode;

    const isMorning = mode === "morning";
    el.tabMorning.classList.toggle("active", isMorning);
    el.tabMorning.setAttribute("aria-selected", String(isMorning));
    el.tabEvening.classList.toggle("active", !isMorning);
    el.tabEvening.setAttribute("aria-selected", String(!isMorning));

    el.morningFields.classList.toggle("hidden", !isMorning);
    el.eveningFields.classList.toggle("hidden", isMorning);

    el.moodLabel.textContent = isMorning
      ? "Energy & Mood (1–5)"
      : "Mood & Alignment at end of day (1–5)";

    if (focusField) {
      const target = isMorning
        ? document.getElementById("m_intentions")
        : document.getElementById("e_wins");
      target?.focus();
    }
  }

  function setMood(val) {
    state.mood = Number(val);
    el.moodPills.forEach((pill) => {
      const active = Number(pill.dataset.mood) === state.mood;
      pill.classList.toggle("active", active);
      pill.setAttribute("aria-checked", String(active));
    });
  }

  function renderAccordionsFor(sections, container, onInput) {
    container.innerHTML = "";

    sections.forEach((section, idx) => {
      const item = document.createElement("div");
      item.className = "accordion-item" + (idx === 0 ? " open" : "");
      item.dataset.sectionId = section.id;

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "accordion-trigger";
      trigger.setAttribute("aria-expanded", idx === 0 ? "true" : "false");

      const left = document.createElement("span");
      left.className = "accordion-trigger-left";
      left.textContent = section.title;

      const right = document.createElement("span");
      right.className = "accordion-trigger-right";

      const countSpan = document.createElement("span");
      countSpan.className = "section-answered-count";
      countSpan.textContent = `0/${section.questions.length}`;

      const chevron = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      chevron.setAttribute("viewBox", "0 0 24 24");
      chevron.setAttribute("fill", "none");
      chevron.setAttribute("stroke", "currentColor");
      chevron.setAttribute("stroke-width", "2");
      chevron.classList.add("accordion-chevron");
      const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
      poly.setAttribute("points", "6 9 12 15 18 9");
      chevron.appendChild(poly);

      right.append(countSpan, chevron);
      trigger.append(left, right);

      const body = document.createElement("div");
      body.className = "accordion-body";

      section.questions.forEach((q) => {
        const block = document.createElement("div");
        block.className = "q-block";

        const label = document.createElement("label");
        label.className = "q-label";
        label.setAttribute("for", `q_${q.key}`);

        const numSpan = document.createElement("span");
        numSpan.className = "q-num";
        numSpan.textContent = `${q.num}.`;

        label.append(numSpan, document.createTextNode(q.text));
        block.appendChild(label);

        if (q.hint) {
          const hint = document.createElement("span");
          hint.className = "q-hint";
          hint.textContent = q.hint;
          block.appendChild(hint);
        }

        const textarea = document.createElement("textarea");
        textarea.id = `q_${q.key}`;
        textarea.name = q.key;
        textarea.className = "glass-textarea";
        textarea.rows = 2;
        textarea.placeholder = "Write honestly...";
        textarea.addEventListener("input", onInput);
        block.appendChild(textarea);

        body.appendChild(block);
      });

      trigger.addEventListener("click", () => {
        const isOpen = item.classList.toggle("open");
        trigger.setAttribute("aria-expanded", String(isOpen));
      });

      item.append(trigger, body);
      container.appendChild(item);
    });
  }

  function updateSectionProgress(sections, container, badgeEl) {
    const totalQuestions = sections.reduce((sum, s) => sum + s.questions.length, 0);
    let totalAnswered = 0;

    sections.forEach((section) => {
      let sectionCount = 0;
      section.questions.forEach((q) => {
        const ta = document.getElementById(`q_${q.key}`);
        if (ta && ta.value.trim().length > 0) {
          sectionCount += 1;
          totalAnswered += 1;
        }
      });

      const item = container.querySelector(`[data-section-id="${section.id}"]`);
      const badge = item?.querySelector(".section-answered-count");
      if (badge) {
        badge.textContent = `${sectionCount}/${section.questions.length}`;
      }
    });

    badgeEl.textContent = `${totalAnswered} / ${totalQuestions} answered`;
  }

  function updateAllProgress() {
    updateSectionProgress(MORNING_QUESTIONNAIRE_SECTIONS, el.morningAccordions, el.morningProgress);
    updateSectionProgress(EVENING_QUESTIONNAIRE_SECTIONS, el.narrativeAccordions, el.narrativeProgress);
  }

  function toggleAccordions(container, toggleBtn, stateKey) {
    state[stateKey] = !state[stateKey];
    const expanded = state[stateKey];
    const items = container.querySelectorAll(".accordion-item");
    items.forEach((item) => {
      item.classList.toggle("open", expanded);
      item.querySelector(".accordion-trigger")?.setAttribute("aria-expanded", String(expanded));
    });
    toggleBtn.textContent = expanded ? "Collapse All" : "Expand All";
  }

  function renderTagChips() {
    el.tagChipsContainer.innerHTML = "";
    state.availableTags.forEach((tag) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tag-chip" + (state.selectedTags.has(tag) ? " active" : "");
      btn.textContent = tag;
      btn.addEventListener("click", () => {
        if (state.selectedTags.has(tag)) {
          state.selectedTags.delete(tag);
        } else {
          state.selectedTags.add(tag);
        }
        btn.classList.toggle("active", state.selectedTags.has(tag));
      });
      el.tagChipsContainer.appendChild(btn);
    });
  }

  function addCustomTag() {
    const raw = el.customTagInput.value.trim();
    if (!raw) return;
    if (!state.availableTags.includes(raw)) {
      state.availableTags.push(raw);
    }
    state.selectedTags.add(raw);
    el.customTagInput.value = "";
    renderTagChips();
  }

  // =========================================================================
  // Persistence (localStorage)
  // =========================================================================
  function loadEntries() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      state.entries = Array.isArray(parsed) ? parsed : [];
    } catch {
      state.entries = [];
    }

    // Collect any custom tags from saved entries
    state.entries.forEach((entry) => {
      if (Array.isArray(entry.tags)) {
        entry.tags.forEach((t) => {
          if (t && !state.availableTags.includes(t)) {
            state.availableTags.push(t);
          }
        });
      }
    });
  }

  function persistEntries() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.entries));
  }

  function collectFormResponses() {
    const responses = {};
    if (state.mode === "morning") {
      const intentions = document.getElementById("m_intentions").value.trim();
      const gratitude = document.getElementById("m_gratitude").value.trim();
      const friction = document.getElementById("m_friction").value.trim();
      if (intentions) responses.intentions = intentions;
      if (gratitude) responses.gratitude = gratitude;
      if (friction) responses.friction = friction;

      MORNING_QUESTIONNAIRE_SECTIONS.forEach((sec) => {
        sec.questions.forEach((q) => {
          const val = document.getElementById(`q_${q.key}`)?.value.trim();
          if (val) responses[q.key] = val;
        });
      });
    } else {
      const wins = document.getElementById("e_wins").value.trim();
      const lessons = document.getElementById("e_lessons").value.trim();
      const openLoop = document.getElementById("e_openLoop").value.trim();
      if (wins) responses.wins = wins;
      if (lessons) responses.lessons = lessons;
      if (openLoop) responses.openLoop = openLoop;

      EVENING_QUESTIONNAIRE_SECTIONS.forEach((sec) => {
        sec.questions.forEach((q) => {
          const val = document.getElementById(`q_${q.key}`)?.value.trim();
          if (val) responses[q.key] = val;
        });
      });
    }
    return responses;
  }

  function handleSaveReflection(event) {
    event.preventDefault();
    const responses = collectFormResponses();

    if (Object.keys(responses).length === 0) {
      showToast("Write at least one reflection before saving.");
      return;
    }

    const date = el.entryDate.value || getTodayLocalISO();
    const nowIso = new Date().toISOString();
    const tags = [...state.selectedTags];

    if (state.editingId) {
      const idx = state.entries.findIndex((e) => e.id === state.editingId);
      if (idx !== -1) {
        state.entries[idx] = {
          ...state.entries[idx],
          date,
          timestamp: nowIso,
          type: state.mode,
          mood: state.mood,
          tags,
          responses
        };
      }
      showToast("Reflection updated.");
    } else {
      const id =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `w2e_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

      state.entries.unshift({
        id,
        date,
        timestamp: nowIso,
        type: state.mode,
        mood: state.mood,
        tags,
        responses
      });
      showToast(`${state.mode === "morning" ? "Morning" : "Evening"} reflection saved.`);
    }

    persistEntries();
    resetForm();
    renderTimeline();
  }

  function resetForm() {
    state.editingId = null;
    el.editingBadge.classList.add("hidden");
    el.saveBtnLabel.textContent = "Save Reflection";
    el.entryDate.value = getTodayLocalISO();
    setMood(3);
    state.selectedTags.clear();
    renderTagChips();

    el.reflectionForm.querySelectorAll("textarea").forEach((ta) => {
      ta.value = "";
    });
    updateAllProgress();
  }

  function startEditEntry(id) {
    const entry = state.entries.find((e) => e.id === id);
    if (!entry) return;

    resetForm();
    state.editingId = entry.id;
    el.editingBadge.classList.remove("hidden");
    el.saveBtnLabel.textContent = "Update Reflection";
    el.entryDate.value = entry.date;
    setMode(entry.type);
    setMood(entry.mood || 3);

    if (Array.isArray(entry.tags)) {
      entry.tags.forEach((t) => {
        if (!state.availableTags.includes(t)) state.availableTags.push(t);
        state.selectedTags.add(t);
      });
      renderTagChips();
    }

    const r = entry.responses || {};
    if (entry.type === "morning") {
      document.getElementById("m_intentions").value = r.intentions || "";
      document.getElementById("m_gratitude").value = r.gratitude || "";
      document.getElementById("m_friction").value = r.friction || "";

      MORNING_QUESTIONNAIRE_SECTIONS.forEach((sec) => {
        let hasAnswer = false;
        sec.questions.forEach((q) => {
          const ta = document.getElementById(`q_${q.key}`);
          if (ta && r[q.key]) {
            ta.value = r[q.key];
            hasAnswer = true;
          }
        });
        if (hasAnswer) {
          const item = el.morningAccordions.querySelector(`[data-section-id="${sec.id}"]`);
          item?.classList.add("open");
          item?.querySelector(".accordion-trigger")?.setAttribute("aria-expanded", "true");
        }
      });
    } else {
      document.getElementById("e_wins").value = r.wins || "";
      document.getElementById("e_lessons").value = r.lessons || "";
      document.getElementById("e_openLoop").value = r.openLoop || "";

      EVENING_QUESTIONNAIRE_SECTIONS.forEach((sec) => {
        let hasAnswer = false;
        sec.questions.forEach((q) => {
          const ta = document.getElementById(`q_${q.key}`);
          if (ta && r[q.key]) {
            ta.value = r[q.key];
            hasAnswer = true;
          }
        });
        if (hasAnswer) {
          const item = el.narrativeAccordions.querySelector(`[data-section-id="${sec.id}"]`);
          item?.classList.add("open");
          item?.querySelector(".accordion-trigger")?.setAttribute("aria-expanded", "true");
        }
      });
    }
    updateAllProgress();

    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("Loaded entry into editor.");
  }

  function deleteEntry(id) {
    state.entries = state.entries.filter((e) => e.id !== id);
    if (state.editingId === id) {
      resetForm();
    }
    persistEntries();
    renderTimeline();
    showToast("Entry deleted.");
  }

  // =========================================================================
  // Timeline Rendering (Grouped by Date, Side-by-Side on Desktop)
  // =========================================================================
  function getFilteredEntries() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.entries.filter((entry) => {
      if (state.filter !== "all" && entry.type !== state.filter) return false;
      if (!q) return true;

      const haystack = [
        entry.date,
        entry.type,
        ...(entry.tags || []),
        ...Object.entries(entry.responses || {}).flatMap(([k, v]) => [
          CORE_FIELD_LABELS[k] || QUESTION_LOOKUP[k] || k,
          v
        ])
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }

  function formatDisplayDate(dateStr) {
    const [y, m, d] = dateStr.split("-").map(Number);
    if (!y || !m || !d) return dateStr;
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(undefined, {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }

  function renderTimeline() {
    const filtered = getFilteredEntries();
    el.entryCountBadge.textContent = `${filtered.length} ${filtered.length === 1 ? "entry" : "entries"}`;
    el.timelineContainer.innerHTML = "";

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "glass-card empty-state";
      const h3 = document.createElement("h3");
      h3.textContent = state.entries.length === 0
        ? "Your reflection journal is ready"
        : "No matching reflections";
      const p = document.createElement("p");
      p.textContent = state.entries.length === 0
        ? "Save your first Morning or Evening reflection above to start building your timeline."
        : "Try clearing your search keyword or switching the filter.";
      empty.append(h3, p);
      el.timelineContainer.appendChild(empty);
      return;
    }

    // Group by date descending
    const grouped = new Map();
    const sorted = [...filtered].sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      if (a.type !== b.type) return a.type === "morning" ? -1 : 1;
      return (b.timestamp || "").localeCompare(a.timestamp || "");
    });

    sorted.forEach((entry) => {
      if (!grouped.has(entry.date)) grouped.set(entry.date, []);
      grouped.get(entry.date).push(entry);
    });

    grouped.forEach((dayEntries, dateStr) => {
      const groupEl = document.createElement("div");
      groupEl.className = "date-group";

      const headerEl = document.createElement("div");
      headerEl.className = "date-group-header";

      const labelEl = document.createElement("span");
      labelEl.className = "date-group-label";
      labelEl.textContent = `${formatDisplayDate(dateStr)} (${dateStr})`;

      const lineEl = document.createElement("div");
      lineEl.className = "date-group-line";

      headerEl.append(labelEl, lineEl);

      const gridEl = document.createElement("div");
      gridEl.className = "date-cards-grid";

      dayEntries.forEach((entry) => {
        gridEl.appendChild(buildEntryCard(entry));
      });

      groupEl.append(headerEl, gridEl);
      el.timelineContainer.appendChild(groupEl);
    });
  }

  function buildEntryCard(entry) {
    const card = document.createElement("article");
    card.className = "glass-card entry-card";

    // Header
    const header = document.createElement("div");
    header.className = "entry-card-header";

    const typeBadge = document.createElement("span");
    typeBadge.className = `entry-type-badge ${entry.type}`;
    typeBadge.textContent = entry.type === "morning" ? "Morning" : "Evening";

    const rightMeta = document.createElement("div");
    rightMeta.className = "entry-meta-right";

    if (entry.mood) {
      const moodBadge = document.createElement("span");
      moodBadge.className = "entry-mood-badge";
      moodBadge.textContent = MOOD_LABELS[entry.mood] || `Mood ${entry.mood}/5`;
      rightMeta.appendChild(moodBadge);
    }

    if (entry.timestamp) {
      const timeSpan = document.createElement("span");
      timeSpan.className = "entry-time";
      timeSpan.textContent = new Date(entry.timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      });
      rightMeta.appendChild(timeSpan);
    }

    header.append(typeBadge, rightMeta);
    card.appendChild(header);

    // Body Fields
    const body = document.createElement("div");
    body.className = "entry-body";

    Object.entries(entry.responses || {}).forEach(([key, value]) => {
      if (!value) return;
      const field = document.createElement("div");
      field.className = "entry-field";

      const label = document.createElement("span");
      label.className = "entry-field-label";
      label.textContent = CORE_FIELD_LABELS[key] || QUESTION_LOOKUP[key] || key;

      const valEl = document.createElement("div");
      valEl.className = "entry-field-value";
      valEl.textContent = value;

      field.append(label, valEl);
      body.appendChild(field);
    });

    card.appendChild(body);

    // Tags
    if (Array.isArray(entry.tags) && entry.tags.length > 0) {
      const tagsRow = document.createElement("div");
      tagsRow.className = "entry-tags";
      entry.tags.forEach((tag) => {
        const span = document.createElement("span");
        span.className = "entry-tag";
        span.textContent = `#${tag}`;
        tagsRow.appendChild(span);
      });
      card.appendChild(tagsRow);
    }

    // Actions (Edit & 2-step Delete)
    const actions = document.createElement("div");
    actions.className = "entry-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "glass-btn glass-btn-sm";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => startEditEntry(entry.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "glass-btn glass-btn-sm btn-danger-text";
    deleteBtn.textContent = "Delete";

    let confirmPending = false;
    let resetTimer = null;
    deleteBtn.addEventListener("click", () => {
      if (!confirmPending) {
        confirmPending = true;
        deleteBtn.textContent = "Confirm Delete?";
        resetTimer = setTimeout(() => {
          confirmPending = false;
          deleteBtn.textContent = "Delete";
        }, 3500);
      } else {
        clearTimeout(resetTimer);
        deleteEntry(entry.id);
      }
    });

    actions.append(editBtn, deleteBtn);
    card.appendChild(actions);

    return card;
  }

  // =========================================================================
  // Backup & Restore JSON
  // =========================================================================
  function handleBackupJson() {
    if (state.entries.length === 0) {
      showToast("No entries to back up yet.");
      return;
    }

    const payload = JSON.stringify(state.entries, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `way2evolve-backup-${getTodayLocalISO()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("JSON backup downloaded.");
  }

  async function handleRestoreJson(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const imported = JSON.parse(text);

      if (!Array.isArray(imported)) {
        throw new Error("Invalid JSON format: expected an array of entries.");
      }

      const map = new Map(state.entries.map((e) => [e.id, e]));
      let addedCount = 0;

      imported.forEach((item) => {
        if (item && typeof item === "object" && item.date && item.type && item.responses) {
          const id = item.id || `restored_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
          if (!map.has(id)) addedCount += 1;
          map.set(id, { ...item, id });
          if (Array.isArray(item.tags)) {
            item.tags.forEach((t) => {
              if (t && !state.availableTags.includes(t)) state.availableTags.push(t);
            });
          }
        }
      });

      state.entries = [...map.values()];
      persistEntries();
      renderTagChips();
      renderTimeline();
      showToast(`Restored ${imported.length} entries (${addedCount} new).`);
    } catch (err) {
      showToast(err.message || "Could not restore JSON file.");
    } finally {
      event.target.value = "";
    }
  }

  // =========================================================================
  // On-Demand RAG-Friendly PDF Export (jsPDF)
  // =========================================================================
  function getPdfRangeEntries() {
    const selectedRange = document.querySelector('input[name="pdfRange"]:checked')?.value || "all";
    let list = [...state.entries];

    if (selectedRange === "7days") {
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - 6);
      const offsetMs = cutoff.getTimezoneOffset() * 60000;
      const minDate = new Date(cutoff.getTime() - offsetMs).toISOString().slice(0, 10);
      list = list.filter((e) => e.date >= minDate);
    } else if (selectedRange === "custom") {
      const start = el.pdfStartDate.value;
      const end = el.pdfEndDate.value;
      if (start) list = list.filter((e) => e.date >= start);
      if (end) list = list.filter((e) => e.date <= end);
    }

    return list.sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.type === "morning" ? -1 : 1;
    });
  }

  function updatePdfPreviewCount() {
    const entries = getPdfRangeEntries();
    el.pdfPreviewCount.textContent = `${entries.length} reflection ${entries.length === 1 ? "entry" : "entries"} selected for export.`;
    el.confirmPdfExportBtn.disabled = entries.length === 0;
  }

  function openPdfModal() {
    updatePdfPreviewCount();
    el.pdfModal.classList.remove("hidden");
  }

  function closePdfModal() {
    el.pdfModal.classList.add("hidden");
  }

  function generateRagPdf() {
    if (!window.jspdf?.jsPDF) {
      showToast("PDF library is still loading or offline. Please check your connection.");
      return;
    }

    const entries = getPdfRangeEntries();
    if (entries.length === 0) {
      showToast("No entries in the selected range.");
      return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 46;
    const maxWidth = pageWidth - margin * 2;
    const bottomLimit = pageHeight - margin;
    let y = margin;

    const ensureSpace = (neededHeight) => {
      if (y + neededHeight > bottomLimit) {
        doc.addPage();
        y = margin;
      }
    };

    // Document Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(15, 23, 42);
    doc.text("Way2Evolve Reflection Journal", margin, y);
    y += 22;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(80, 90, 110);
    doc.text(`Export Date: ${getTodayLocalISO()}   |   Total Entries: ${entries.length}`, margin, y);
    y += 14;

    doc.setDrawColor(190, 200, 215);
    doc.line(margin, y, pageWidth - margin, y);
    y += 22;

    // Render Each Entry cleanly without awkward splits
    entries.forEach((entry) => {
      const heading = `[${entry.date} | ${entry.type.toUpperCase()}]`;
      const metaParts = [
        `Mood: ${entry.mood || "-"}/5`,
        entry.tags?.length ? `Tags: ${entry.tags.join(", ")}` : null
      ].filter(Boolean);
      const metaLine = metaParts.join("   |   ");

      const fieldBlocks = Object.entries(entry.responses || {})
        .filter(([, val]) => Boolean(val))
        .map(([key, val]) => {
          const label = CORE_FIELD_LABELS[key] || QUESTION_LOOKUP[key] || key;
          const labelLines = doc.splitTextToSize(`${label}:`, maxWidth);
          const valLines = doc.splitTextToSize(String(val), maxWidth);
          return {
            labelLines,
            valLines,
            height: labelLines.length * 13 + valLines.length * 14 + 8
          };
        });

      const totalEntryHeight =
        18 + 15 + fieldBlocks.reduce((acc, b) => acc + b.height, 0) + 18;

      // If the entire entry fits on a fresh page and doesn't fit here, move to next page
      if (totalEntryHeight < bottomLimit - margin && y + totalEntryHeight > bottomLimit) {
        doc.addPage();
        y = margin;
      } else {
        // Otherwise at least keep heading + meta + first field together
        const minHead = 36 + (fieldBlocks[0]?.height || 20);
        ensureSpace(minHead);
      }

      // Structured RAG Heading
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(15, 23, 42);
      doc.text(heading, margin, y);
      y += 15;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(90, 100, 120);
      doc.text(metaLine, margin, y);
      y += 16;

      // Field key-value blocks
      fieldBlocks.forEach((block) => {
        ensureSpace(Math.min(block.height, bottomLimit - margin));

        doc.setFont("helvetica", "bold");
        doc.setFontSize(9.5);
        doc.setTextColor(35, 50, 75);
        doc.text(block.labelLines, margin, y);
        y += block.labelLines.length * 13;

        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.setTextColor(25, 30, 40);
        block.valLines.forEach((line) => {
          ensureSpace(14);
          doc.text(line, margin, y);
          y += 14;
        });

        y += 6;
      });

      doc.setDrawColor(225, 230, 238);
      ensureSpace(14);
      doc.line(margin, y, pageWidth - margin, y);
      y += 18;
    });

    doc.save(`way2evolve-journal-${getTodayLocalISO()}.pdf`);
    closePdfModal();
    showToast(`Exported ${entries.length} entries to PDF.`);
  }

  // =========================================================================
  // Toast & Event Binding
  // =========================================================================
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.add("hidden");
    }, 3200);
  }

  function bindEvents() {
    el.themeToggleBtn.addEventListener("click", toggleTheme);

    el.tabMorning.addEventListener("click", () => setMode("morning", true));
    el.tabEvening.addEventListener("click", () => setMode("evening", true));

    el.moodPills.forEach((pill) => {
      pill.addEventListener("click", () => setMood(pill.dataset.mood));
    });

    el.toggleMorningAccordionsBtn.addEventListener("click", () =>
      toggleAccordions(el.morningAccordions, el.toggleMorningAccordionsBtn, "morningAccordionsExpanded")
    );
    el.toggleAllAccordionsBtn.addEventListener("click", () =>
      toggleAccordions(el.narrativeAccordions, el.toggleAllAccordionsBtn, "allAccordionsExpanded")
    );

    el.addCustomTagBtn.addEventListener("click", addCustomTag);
    el.customTagInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addCustomTag();
      }
    });

    el.reflectionForm.addEventListener("submit", handleSaveReflection);
    el.clearFormBtn.addEventListener("click", resetForm);
    el.cancelEditBtn.addEventListener("click", resetForm);

    el.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderTimeline();
    });

    el.filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        state.filter = pill.dataset.filter;
        el.filterPills.forEach((p) => p.classList.toggle("active", p === pill));
        renderTimeline();
      });
    });

    el.backupJsonBtn.addEventListener("click", handleBackupJson);
    el.restoreJsonInput.addEventListener("change", handleRestoreJson);

    el.openPdfModalBtn.addEventListener("click", openPdfModal);
    el.closePdfModalBtn.addEventListener("click", closePdfModal);
    el.cancelPdfBtn.addEventListener("click", closePdfModal);
    el.pdfModal.addEventListener("click", (e) => {
      if (e.target === el.pdfModal) closePdfModal();
    });

    el.pdfRangeRadios.forEach((radio) => {
      radio.addEventListener("change", () => {
        el.customDateRangeWrap.classList.toggle("hidden", radio.value !== "custom");
        updatePdfPreviewCount();
      });
    });

    el.pdfStartDate.addEventListener("change", updatePdfPreviewCount);
    el.pdfEndDate.addEventListener("change", updatePdfPreviewCount);
    el.confirmPdfExportBtn.addEventListener("click", generateRagPdf);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
