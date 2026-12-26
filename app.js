(() => {
  "use strict";

  const BANK = Array.isArray(window.C_EXAM_BANK) ? window.C_EXAM_BANK : [];
  const BANK_META = window.C_EXAM_META || { count: BANK.length, topics: [] };
  const CONTENT = window.C_EXAM_CONTENT || { lessons: [], questionTypes: [], papers: [] };

  const BY_ID = new Map(BANK.map((q) => [q.id, q]));
  const TOPIC_NAMES = Object.fromEntries(
    (BANK_META.topics || []).map((topic) => [topic.id, topic.name])
  );
  const LESSON_BY_ID = Object.fromEntries(
    (CONTENT.lessons || []).map((lesson) => [lesson.id, lesson])
  );
  const PAPER_BY_ID = Object.fromEntries(
    (CONTENT.papers || []).map((paper) => [paper.id, paper])
  );

  const STORAGE_KEY = "c-exam-2027-progress-v1";
  const DAY_MS = 24 * 60 * 60 * 1000;

  const ICONS = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10.5V20h13v-9.5"/><path d="M9.5 20v-5h5v5"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16"/><path d="M8 7h8M8 11h6"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4"/><path d="M8.5 9h7M8.5 13h7M8.5 17h4"/>',
    mistakes: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    arrow: '<path d="M5 12h14M14 7l5 5-5 5"/>',
    arrowLeft: '<path d="M19 12H5M10 7l-5 5 5 5"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    play: '<path d="m8 5 11 7-11 7z"/>',
    spark: '<path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6z"/><path d="m18.5 15 .7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    code: '<path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.5 5l-3 14"/>',
    flame: '<path d="M12.5 3c.5 3-2 4.5-2 7.2 0 1.4.8 2.3 2 2.3 1.6 0 2.3-1.3 2.4-3.1 1.7 1.7 2.6 3.4 2.6 5.3A5.7 5.7 0 0 1 12 20.5a5.7 5.7 0 0 1-5.7-5.8C6.3 10.6 9.8 8 12.5 3Z"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',
    copy: '<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    flag: '<path d="M6 21V4M6 5h10l-2 4 2 4H6"/>',
    trash: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/>',
    refresh: '<path d="M20 6v5h-5M4 18v-5h5"/><path d="M6.1 8.2A7.5 7.5 0 0 1 19.4 11M17.9 15.8A7.5 7.5 0 0 1 4.6 13"/>',
    file: '<path d="M6 2.5h8l4 4V21H6z"/><path d="M14 2.5V7h4M9 12h6M9 16h6"/>',
    brain: '<path d="M9.5 5.2A3 3 0 0 0 4.8 8 3.2 3.2 0 0 0 5 14a3 3 0 0 0 4.5 3.8V5.2ZM14.5 5.2A3 3 0 0 1 19.2 8a3.2 3.2 0 0 1-.2 6 3 3 0 0 1-4.5 3.8V5.2Z"/><path d="M9.5 9H7.8M14.5 9h1.7M9.5 14H7.8M14.5 14h1.7"/>',
    chevron: '<path d="m9 7 5 5-5 5"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.2"/>',
    lightbulb: '<path d="M9 18h6M10 21h4"/><path d="M8.2 14.5A6 6 0 1 1 15.8 14.5c-.8.7-1.2 1.4-1.2 2.5h-5.2c0-1.1-.4-1.8-1.2-2.5Z"/>'
  };

  function icon(name, size = 18, strokeWidth = 1.9) {
    const body = ICONS[name] || ICONS.info;
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function dateKey(date = new Date()) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function freshState() {
    return {
      version: 1,
      answers: {},
      wrong: {},
      bookmarks: {},
      lessonsDone: {},
      practice: null,
      papers: {},
      activity: {}
    };
  }

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!parsed || typeof parsed !== "object") return freshState();
      return {
        ...freshState(),
        ...parsed,
        answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
        wrong: parsed.wrong && typeof parsed.wrong === "object" ? parsed.wrong : {},
        bookmarks: parsed.bookmarks && typeof parsed.bookmarks === "object" ? parsed.bookmarks : {},
        lessonsDone: parsed.lessonsDone && typeof parsed.lessonsDone === "object" ? parsed.lessonsDone : {},
        papers: parsed.papers && typeof parsed.papers === "object" ? parsed.papers : {},
        activity: parsed.activity && typeof parsed.activity === "object" ? parsed.activity : {}
      };
    } catch {
      return freshState();
    }
  }

  let state = loadState();
  let timerHandle = null;
  let pendingModalAction = null;
  const ui = {
    mistakeTab: "wrong",
    reviewFilter: "all",
    practiceSetup: { topic: "all", count: "20", order: "random" }
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("浏览器存储空间不足，当前操作可能无法长期保存", "warn");
    }
  }

  function showToast(message, type = "") {
    const root = document.getElementById("toast-root");
    const node = document.createElement("div");
    node.className = `toast ${type}`.trim();
    node.innerHTML = `${icon(type === "error" ? "mistakes" : "check", 16)}<span>${esc(message)}</span>`;
    root.appendChild(node);
    setTimeout(() => node.remove(), 2600);
  }

  function openModal({ title, text, confirmText = "确定", confirmAction, cancelText = "取消", danger = false }) {
    pendingModalAction = confirmAction || null;
    document.getElementById("modal-root").innerHTML = `
      <div class="modal-backdrop" data-action="modal-backdrop">
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <h2 id="modal-title">${esc(title)}</h2>
          <p>${esc(text)}</p>
          <div class="modal-actions">
            <button class="btn btn-soft" type="button" data-action="close-modal">${esc(cancelText)}</button>
            <button class="btn ${danger ? "btn-danger" : "btn-primary"}" type="button" data-action="confirm-modal">${esc(confirmText)}</button>
          </div>
        </div>
      </div>`;
    document.querySelector(".modal .btn-primary, .modal .btn-danger")?.focus();
  }

  function closeModal() {
    pendingModalAction = null;
    document.getElementById("modal-root").innerHTML = "";
  }

  function getRoute() {
    const raw = location.hash.replace(/^#\/?/, "");
    if (!raw) return ["dashboard"];
    return raw.split("/").filter(Boolean).map((part) => decodeURIComponent(part));
  }

  function navigate(path) {
    const next = `#/${path}`;
    if (location.hash === next) renderApp(false);
    else location.hash = next;
  }

  function renderRoute() {
    return getRoute()[0] || "dashboard";
  }

  const NAV_ITEMS = [
    ["dashboard", "总览", "home"],
    ["learn", "速成课", "book"],
    ["practice", "刷题", "target"],
    ["methods", "题型", "layers"],
    ["exam", "模考", "clipboard"],
    ["mistakes", "错题", "mistakes"]
  ];

  function setHeader(active) {
    const todayCount = state.activity[dateKey()] || 0;
    document.getElementById("site-header").innerHTML = `
      <div class="header-inner">
        <a class="brand" href="#/dashboard" aria-label="C 冲刺舱首页">
          <span class="brand-mark">C</span>
          <span class="brand-copy"><strong>C 冲刺舱</strong><small>FINAL SPRINT</small></span>
        </a>
        <nav class="site-nav" aria-label="主导航">
          ${NAV_ITEMS.map(([id, label, iconName]) => `
            <a class="nav-link ${active === id ? "active" : ""}" href="#/${id}" title="${label}" aria-label="${label}" ${active === id ? 'aria-current="page"' : ""}>
              <span class="nav-icon">${icon(iconName, 18)}</span><span>${label}</span>
            </a>`).join("")}
        </nav>
        <div class="header-streak" title="今天完成的刷题数量">
          ${icon("flame", 15)} 今日 ${todayCount} 题
        </div>
      </div>`;
  }

  function daysUntilExam() {
    const exam = new Date(CONTENT.examDate || "2027-01-18T09:00:00+08:00");
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const examDay = new Date(exam.getFullYear(), exam.getMonth(), exam.getDate());
    return Math.max(0, Math.ceil((examDay - today) / DAY_MS));
  }

  function uniqueAnsweredCount() {
    return Object.keys(state.answers).length;
  }

  function overallAccuracy() {
    const values = Object.values(state.answers);
    if (!values.length) return 0;
    return Math.round((values.filter((a) => a.correct).length / values.length) * 100);
  }

  function activeWrongCount() {
    return Object.keys(state.wrong).filter((id) => BY_ID.has(id)).length;
  }

  function paperSubmitted(paperId) {
    return Boolean(state.papers[paperId]?.result?.submittedAt);
  }

  function readinessData() {
    const lessons = CONTENT.lessons.length || 1;
    const lessonPart = (Object.keys(state.lessonsDone).length / lessons) * 20;
    const practicePart = Math.min(uniqueAnsweredCount() / 150, 1) * 30;
    const accuracyPart = (overallAccuracy() / 100) * 20 * Math.min(uniqueAnsweredCount() / 30, 1);
    const paperPart = (paperSubmitted("past-paper") ? 15 : 0) + (paperSubmitted("new-mock") ? 15 : 0);
    const score = Math.round(Math.min(100, lessonPart + practicePart + accuracyPart + paperPart));
    let label = "先搭稳基础框架";
    let note = "把速成课前 4 节看完，再开始专项刷题，提分最快。";
    if (score >= 25) {
      label = "开始形成手感";
      note = "继续每天做 15–20 题，同时完成一套真题熟悉节奏。";
    }
    if (score >= 55) {
      label = "进入冲刺区间";
      note = "集中清理错题，并用最新结构模考检验时间分配。";
    }
    if (score >= 78) {
      label = "状态很稳";
      note = "保持题感，考前只复习错题、代码模板和易混概念。";
    }
    if (score >= 92) {
      label = "可以上考场了";
      note = "你已经完成核心准备，最后几天保持轻量复习即可。";
    }
    return { score, label, note };
  }

  function todayTask() {
    const doneLessons = CONTENT.lessons.filter((lesson) => state.lessonsDone[lesson.id]);
    if (doneLessons.length < 4) {
      const lesson = CONTENT.lessons.find((item) => !state.lessonsDone[item.id]) || CONTENT.lessons[0];
      return {
        icon: "book",
        title: `先补基础：${lesson.order} ${lesson.title}`,
        text: `只需 ${lesson.minutes} 分钟，先把概念和一道例子吃透。`,
        button: "开始这一课",
        action: "go",
        href: `learn/${lesson.id}`,
        primary: true
      };
    }
    if ((state.activity[dateKey()] || 0) < 15) {
      return {
        icon: "target",
        title: "完成 15 道专项练习",
        text: "优先选“选择结构 / 循环 / 数组 / 指针”，做完立刻看错题。",
        button: "去刷题",
        action: "go",
        href: "practice",
        primary: true
      };
    }
    if (!paperSubmitted("past-paper")) {
      return {
        icon: "file",
        title: "做一遍上次期末真题",
        text: "不追求一次满分，先熟悉老师题干风格和 120 分钟节奏。",
        button: "打开真题",
        action: "go",
        href: "exam",
        primary: false
      };
    }
    if (!paperSubmitted("new-mock")) {
      return {
        icon: "clipboard",
        title: "按最新结构做一次模考",
        text: "25 选择 + 8 结果 + 4 补全 + 1 编程，检验真实得分。",
        button: "开始模考",
        action: "go",
        href: "exam",
        primary: false
      };
    }
    return {
      icon: "mistakes",
      title: "清空今天的错题",
      text: "错题连续答对 2 次会自动移出，把没把握的题尽快消化掉。",
      button: "复习错题",
      action: "go",
      href: "mistakes",
      primary: false
    };
  }

  function dashboardView() {
    const days = daysUntilExam();
    const readiness = readinessData();
    const today = todayTask();
    const doneLessons = CONTENT.lessons.filter((lesson) => state.lessonsDone[lesson.id]).length;
    const answered = uniqueAnsweredCount();
    const accuracy = overallAccuracy();
    const wrong = activeWrongCount();
    const lastSeven = Array.from({ length: 7 }, (_, index) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - index));
      const key = dateKey(d);
      return { key, label: ["日", "一", "二", "三", "四", "五", "六"][d.getDay()], count: state.activity[key] || 0 };
    });
    const maxDay = Math.max(5, ...lastSeven.map((day) => day.count));
    const daysPercent = days === 0 ? 360 : Math.max(12, Math.min(360, ((30 - Math.min(days, 30)) / 30) * 360));
    const practiceRatio = Math.min(1, answered / 150);
    const planSteps = [
      { n: "01", title: "零基础保底", days: "第 1–5 天", desc: "看完前 6 课，掌握程序结构、输入输出、分支和循环。", done: doneLessons >= 6, current: doneLessons < 4 },
      { n: "02", title: "高频专项", days: "第 6–12 天", desc: "刷数组、函数、指针、位运算和宏，错题及时重做。", done: answered >= 80, current: doneLessons >= 4 && answered < 80 },
      { n: "03", title: "真题题型", days: "第 13–17 天", desc: "做上次真题，专项训练结果分析与程序补全。", done: paperSubmitted("past-paper"), current: answered >= 80 && !paperSubmitted("past-paper") },
      { n: "04", title: "全真冲刺", days: "最后 5 天", desc: "按最新 25+8+4+1 模考，回看错题与代码模板。", done: paperSubmitted("new-mock"), current: paperSubmitted("past-paper") && !paperSubmitted("new-mock") }
      ];
    return `
      <section class="dashboard-hero">
        <div class="hero-copy">
          <span class="hero-chip"><span class="pulse"></span> 老师题库 ${BANK.length} 题已就绪</span>
          <h1>零基础也能把 C 语言期末稳稳拿下。</h1>
          <p>不用先啃完整本书。先学考试真正会考的概念，再用老师题库形成手感，最后按最新题型全真演练。</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" type="button" data-action="go" data-href="learn">
              ${icon("spark", 18)} 从第一课开始
            </button>
            <button class="btn btn-soft btn-lg" type="button" data-action="go" data-href="practice">
              ${icon("target", 18)} 直接去刷题
            </button>
          </div>
        </div>
        <div class="countdown-box">
          <div>
            <div class="countdown-ring" style="--progress:${daysPercent}deg">
              <div class="countdown-content">
                <strong>${days}</strong>
                <span>天后考试</span>
              </div>
            </div>
            <div class="countdown-date">2027.01.18 · 距离期末</div>
          </div>
        </div>
      </section>

      <section class="stats-grid" aria-label="学习数据">
        <div class="card stat-card" style="--stat-bg:var(--primary-soft)">
          <div class="stat-label">${icon("target", 15)} 已练题库</div>
          <div class="stat-value">${answered}<small style="font-size:13px;color:var(--muted)"> / ${BANK.length}</small></div>
          <div class="stat-note">完成目标 150 题即可形成稳定手感</div>
        </div>
        <div class="card stat-card" style="--stat-bg:var(--teal-soft)">
          <div class="stat-label">${icon("chart", 15)} 当前正确率</div>
          <div class="stat-value">${answered ? `${accuracy}%` : "—"}</div>
          <div class="stat-note">${answered ? (accuracy >= 70 ? "基础掌握不错，继续巩固" : "错题要回看知识卡再重做") : "完成第一轮练习后生成"}</div>
        </div>
        <div class="card stat-card" style="--stat-bg:var(--danger-soft)">
          <div class="stat-label">${icon("mistakes", 15)} 待消化错题</div>
          <div class="stat-value">${wrong}</div>
          <div class="stat-note">同一题连续答对 2 次会自动移除</div>
        </div>
        <div class="card stat-card" style="--stat-bg:var(--yellow-soft)">
          <div class="stat-label">${icon("book", 15)} 速成课进度</div>
          <div class="stat-value">${doneLessons}<small style="font-size:13px;color:var(--muted)"> / ${CONTENT.lessons.length}</small></div>
          <div class="stat-note">每课 8–14 分钟，只讲考点</div>
        </div>
      </section>

      <div class="dashboard-grid">
        <div>
          <section class="card today-card">
            <div class="section-title-row">
              <div><h2>今天先做这一件事</h2><p>根据你的当前进度动态推荐</p></div>
              <span class="pill pill-orange">最短提分路径</span>
            </div>
            <div class="today-task">
              <div class="task-icon">${icon(today.icon, 23)}</div>
              <div><h3>${esc(today.title)}</h3><p>${esc(today.text)}</p></div>
              <button class="btn ${today.primary ? "btn-primary" : "btn-dark"}" type="button" data-action="${today.action}" data-href="${today.href}">
                ${esc(today.button)} ${icon("arrow", 16)}
              </button>
            </div>
          </section>

          <section class="card plan-card">
            <div class="section-title-row">
              <div><h2>考前冲刺路线</h2><p>按剩余时间分阶段推进，完成一项就点亮一项</p></div>
              <span class="pill pill-gray">${days} 天</span>
            </div>
            <div class="plan-steps">
              ${planSteps.map((step) => `
                <div class="plan-step ${step.current ? "is-current" : ""}">
                  <div class="plan-step-top"><span class="plan-num">${step.n}</span><span class="plan-days">${step.done ? "已完成" : step.days}</span></div>
                  <h4>${step.title}</h4><p>${step.desc}</p>
                </div>`).join("")}
            </div>
          </section>
        </div>

        <aside>
          <section class="card progress-card">
            <div class="section-title-row">
              <div><h2>备考完成度</h2><p>课程 + 刷题 + 正确率 + 两套试卷</p></div>
            </div>
            <div class="readiness-wrap">
              <div class="readiness-ring" style="--progress:${readiness.score * 3.6}deg"><strong>${readiness.score}%</strong></div>
              <div class="readiness-copy"><strong>${readiness.label}</strong><p>${readiness.note}</p></div>
            </div>
            <div class="progress-list">
              <div>
                <div class="progress-row-head"><span>题库练习（目标 150 题）</span><span>${answered}/150</span></div>
                <div class="progress-track"><div class="progress-fill orange" style="width:${practiceRatio * 100}%"></div></div>
              </div>
              <div>
                <div class="progress-row-head"><span>速成课</span><span>${doneLessons}/${CONTENT.lessons.length}</span></div>
                <div class="progress-track"><div class="progress-fill" style="width:${(doneLessons / CONTENT.lessons.length) * 100}%"></div></div>
              </div>
              <div>
                <div class="progress-row-head"><span>近 7 天练习</span><span>${lastSeven.reduce((sum, d) => sum + d.count, 0)} 题</span></div>
                <div style="display:flex;align-items:flex-end;gap:5px;height:42px;padding-top:6px">
                  ${lastSeven.map((day) => `
                    <div style="flex:1;text-align:center" title="${day.key}：${day.count} 题">
                      <div style="height:${Math.max(4, (day.count / maxDay) * 27)}px;border-radius:4px 4px 2px 2px;background:${day.count ? "var(--blue)" : "#dedbd4"}"></div>
                      <span style="font-size:9px;color:var(--muted)">${day.label}</span>
                    </div>`).join("")}
                </div>
              </div>
            </div>
          </section>

          <section class="card progress-card" style="margin-top:14px">
            <div class="section-title-row">
              <div><h2>快速入口</h2><p>按当前需求直接开始</p></div>
            </div>
            <div class="quick-links">
              <a class="quick-link" href="#/practice"><span class="quick-link-icon">${icon("target", 19)}</span><span><strong>章节专项刷题</strong><span>按知识点练 10 / 20 / 全部</span></span><span class="arrow">${icon("chevron", 17)}</span></a>
              <a class="quick-link" href="#/methods"><span class="quick-link-icon">${icon("layers", 19)}</span><span><strong>四大题型突破</strong><span>答题顺序与保分策略</span></span><span class="arrow">${icon("chevron", 17)}</span></a>
              <a class="quick-link" href="#/exam"><span class="quick-link-icon">${icon("clipboard", 19)}</span><span><strong>全真模考</strong><span>最新 25+8+4+1 结构</span></span><span class="arrow">${icon("chevron", 17)}</span></a>
              <a class="quick-link" href="#/mistakes"><span class="quick-link-icon">${icon("mistakes", 19)}</span><span><strong>错题与收藏</strong><span>${wrong} 道错题待消化</span></span><span class="arrow">${icon("chevron", 17)}</span></a>
            </div>
          </section>
        </aside>
      </div>`;
  }

  function learnView(parts) {
    const lessonId = parts[1];
    if (lessonId && LESSON_BY_ID[lessonId]) return lessonDetailView(LESSON_BY_ID[lessonId]);
    const done = Object.keys(state.lessonsDone).length;
    return `
      <div class="page-head">
        <div>
          <span class="eyebrow">${icon("spark", 14)} ZERO-BASED CRASH COURSE</span>
          <h1>零基础速成课</h1>
          <p>12 节短课覆盖完整考纲。先理解一句话概念，再看代码和易错点，每课结束可直接刷对应题目。</p>
        </div>
        <span class="pill pill-teal">${icon("check", 13)} 已学 ${done}/${CONTENT.lessons.length}</span>
      </div>
      <div class="course-grid">
        ${CONTENT.lessons.map((lesson) => {
          const isDone = Boolean(state.lessonsDone[lesson.id]);
          const levelClass = lesson.level === "必拿分" ? "pill-green" : lesson.level === "拉分" ? "pill-red" : "pill-orange";
          return `
            <article class="card lesson-card ${isDone ? "is-done" : ""}" data-action="go" data-href="learn/${lesson.id}" tabindex="0" role="link">
              <div class="lesson-card-top">
                <span class="lesson-num">LESSON ${lesson.order}</span>
                <span class="pill ${isDone ? "pill-green" : levelClass}">${isDone ? `${icon("check", 11)} 已学` : lesson.level}</span>
              </div>
              <h3>${esc(lesson.title)}</h3>
              <p class="lesson-kicker">${esc(lesson.kicker)}</p>
              <div class="lesson-meta">
                <span>${icon("clock", 14)} ${lesson.minutes} 分钟</span>
                <span>${icon("target", 14)} ${BANK_META.topics.find((t) => t.id === lesson.practiceTopic)?.count || 0} 题</span>
                <span class="lesson-open">学习 ${icon("arrow", 14)}</span>
              </div>
            </article>`;
        }).join("")}
      </div>`;
  }

  function lessonDetailView(lesson) {
    const isDone = Boolean(state.lessonsDone[lesson.id]);
    const qCount = BANK.filter((q) => q.topic === lesson.practiceTopic).length;
    const index = CONTENT.lessons.findIndex((item) => item.id === lesson.id);
    const next = CONTENT.lessons[index + 1];
    return `
      <article class="lesson-detail">
        <button class="back-link" type="button" data-action="go" data-href="learn">${icon("arrowLeft", 16)} 返回全部课程</button>
        <header class="lesson-hero">
          <div class="lesson-order">${lesson.order}</div>
          <h1>${esc(lesson.title)}</h1>
          <p>${esc(lesson.kicker)} · 本课目标：${esc(lesson.goal)}</p>
          <div class="lesson-hero-meta">
            <span class="pill">${icon("clock", 12)} 约 ${lesson.minutes} 分钟</span>
            <span class="pill">${esc(lesson.level)}</span>
            <span class="pill">对应题库 ${qCount} 题</span>
          </div>
        </header>

        <section class="card lesson-section">
          <h2><span class="step-dot">01</span> 先用一句话听懂</h2>
          <div class="concept-callout">${esc(lesson.concept)}</div>
        </section>

        <section class="card lesson-section">
          <h2><span class="step-dot">02</span> 考前必须会的要点</h2>
          <ul class="key-points">
            ${lesson.points.map((point) => `<li><span class="check-bullet">${icon("check", 12, 2.4)}</span><span>${esc(point)}</span></li>`).join("")}
          </ul>
        </section>

        <section class="card lesson-section">
          <h2><span class="step-dot">03</span> 看懂这一段代码</h2>
          <div class="code-card">
            <div class="code-card-header"><span>示例代码</span><button class="copy-btn" type="button" data-action="copy-code" data-code="${esc(lesson.code)}">${icon("copy", 13)} 复制</button></div>
            <pre><code>${esc(lesson.code)}</code></pre>
          </div>
        </section>

        <section class="card lesson-section">
          <h2><span class="step-dot">04</span> 出题老师最爱设的坑</h2>
          <div class="trap-list">
            ${lesson.traps.map((trap) => `<div class="trap-item"><span class="trap-icon">!</span><span>${esc(trap)}</span></div>`).join("")}
          </div>
        </section>

        <section class="card lesson-section">
          <h2><span class="step-dot">05</span> 记忆钩子</h2>
          <div class="memory-box">${icon("lightbulb", 21)}<span>${esc(lesson.memory)}</span></div>
        </section>

        <section class="card lesson-complete-bar">
          <div>
            <strong>${isDone ? "这一课已标记为掌握" : "看懂不等于会做，下一步马上验证"}</strong>
            <p>${isDone ? "可以继续下一课，或做对应题目巩固。" : `建议立刻完成 ${Math.min(20, qCount)} 道「${TOPIC_NAMES[lesson.practiceTopic] || lesson.title}」练习。`}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn ${isDone ? "btn-soft" : "btn-dark"}" type="button" data-action="toggle-lesson" data-id="${lesson.id}">
              ${icon(isDone ? "check" : "book", 16)} ${isDone ? "已掌握" : "标记已学"}
            </button>
            <button class="btn btn-primary" type="button" data-action="lesson-practice" data-topic="${lesson.practiceTopic}" data-count="${Math.min(20, qCount)}">
              ${icon("target", 16)} 刷对应题
            </button>
            ${next ? `<button class="btn btn-soft" type="button" data-action="go" data-href="learn/${next.id}">下一课 ${icon("arrow", 15)}</button>` : ""}
          </div>
        </section>
      </article>`;
  }

  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startPractice(topic = "all", count = "20", order = "random", explicitIds = null) {
    let ids;
    if (explicitIds) ids = explicitIds.filter((id) => BY_ID.has(id));
    else ids = BANK.filter((q) => topic === "all" || q.topic === topic).map((q) => q.id);
    if (order === "random" && !explicitIds) ids = shuffle(ids);
    const numericCount = count === "all" ? ids.length : Math.min(Number(count) || 20, ids.length);
    ids = ids.slice(0, numericCount);
    if (!ids.length) {
      showToast("这个范围内暂时没有题目", "warn");
      return;
    }
    state.practice = {
      ids,
      idx: 0,
      selected: "",
      submitted: false,
      responses: {},
      finished: false,
      startedAt: Date.now(),
      topic,
      order
    };
    saveState();
    navigate("practice/session");
  }

  function topicStats(topicId) {
    const ids = BANK.filter((q) => topicId === "all" || q.topic === topicId).map((q) => q.id);
    return {
      total: ids.length,
      practiced: ids.filter((id) => state.answers[id]).length,
      correct: ids.filter((id) => state.answers[id]?.correct).length
    };
  }

  function practiceView(parts) {
    const sub = parts[1];
    if (sub === "session") return practiceSessionView();
    if (sub === "result") return practiceResultView();

    const requestedTopic = sub && (sub === "all" || TOPIC_NAMES[sub]) ? sub : ui.practiceSetup.topic;
    ui.practiceSetup.topic = requestedTopic;
    const resume = state.practice && !state.practice.finished ? state.practice : null;

    return `
      <div class="page-head">
        <div>
          <span class="eyebrow">${icon("target", 14)} TOPIC PRACTICE</span>
          <h1>章节专项刷题</h1>
          <p>题目来自老师题库 A/B，已过滤不完整题和低质量识别结果。答错自动进入错题本，连续答对 2 次自动移出。</p>
        </div>
        <span class="pill pill-blue">${BANK.length} 道可用题</span>
      </div>
      <div class="practice-setup">
        <div>
          <div class="topic-grid">
            ${(BANK_META.topics || []).map((topic) => {
              const stats = topicStats(topic.id);
              const pct = stats.total ? (stats.practiced / stats.total) * 100 : 0;
              const active = ui.practiceSetup.topic === topic.id;
              return `
                <article class="topic-card" style="${active ? "border-color:var(--primary);box-shadow:0 0 0 2px rgba(245,101,54,.08)" : ""}">
                  <div class="topic-card-head"><span class="topic-icon">${icon(topicIcon(topic.id), 18)}</span><span class="topic-count">${stats.practiced}/${stats.total}</span></div>
                  <h3>${esc(topic.name)}</h3>
                  <div class="topic-mini-progress">
                    <div class="progress-track"><div class="progress-fill orange" style="width:${pct}%"></div></div>
                  </div>
                  <div class="topic-card-actions">
                    <small>${stats.correct ? `已答对 ${stats.correct}` : "尚未开始"}</small>
                    <button class="btn btn-soft btn-sm" type="button" data-action="choose-topic" data-topic="${topic.id}">选这个 ${icon("arrow", 13)}</button>
                  </div>
                </article>`;
            }).join("")}
          </div>
        </div>

        <aside>
          ${resume ? `
            <section class="card resume-card" style="margin-bottom:14px">
              <span class="eyebrow">${icon("play", 13)} 未完成练习</span>
              <h3>继续上次的练习</h3>
              <p>已做到第 ${resume.idx + 1} / ${resume.ids.length} 题</p>
              <button class="btn btn-dark" style="width:100%" type="button" data-action="resume-practice">${icon("play", 15)} 继续做题</button>
            </section>` : ""}
          <section class="card setup-panel">
            <h2>开始一组新练习</h2>
            <p>每组建议 15–20 分钟，做完立刻看解析。</p>
            <div class="setup-form-row">
              <div class="field-group">
                <label for="practice-topic">练习范围</label>
                <select class="select" id="practice-topic" data-setup="topic">
                  <option value="all" ${requestedTopic === "all" ? "selected" : ""}>全部题库（${BANK.length} 题）</option>
                  ${(BANK_META.topics || []).map((topic) => `<option value="${topic.id}" ${requestedTopic === topic.id ? "selected" : ""}>${esc(topic.name)}（${topic.count}）</option>`).join("")}
                </select>
              </div>
              <div class="field-group">
                <label for="practice-count">题目数量</label>
                <select class="select" id="practice-count" data-setup="count">
                  <option value="10" ${ui.practiceSetup.count === "10" ? "selected" : ""}>10 题 · 约 8 分钟</option>
                  <option value="20" ${ui.practiceSetup.count === "20" ? "selected" : ""}>20 题 · 约 15 分钟</option>
                  <option value="30" ${ui.practiceSetup.count === "30" ? "selected" : ""}>30 题 · 约 22 分钟</option>
                  <option value="all" ${ui.practiceSetup.count === "all" ? "selected" : ""}>全部题目</option>
                </select>
              </div>
            </div>
            <div class="field-group" style="margin-bottom:18px">
              <label>出题顺序</label>
              <div class="segmented">
                <button type="button" class="${ui.practiceSetup.order === "random" ? "active" : ""}" data-action="set-order" data-order="random">随机打乱</button>
                <button type="button" class="${ui.practiceSetup.order === "sequential" ? "active" : ""}" data-action="set-order" data-order="sequential">按题库顺序</button>
              </div>
            </div>
            <button class="btn btn-primary btn-lg" style="width:100%" type="button" data-action="start-practice">${icon("play", 17)} 开始专项练习</button>
          </section>
        </aside>
      </div>`;
  }

  function topicIcon(topic) {
    return ({
      basics: "code",
      data: "book",
      operators: "spark",
      branch: "layers",
      loop: "refresh",
      array: "chart",
      function: "brain",
      bit: "code",
      macro: "spark",
      pointer: "target",
      custom: "layers",
      file: "file"
    })[topic] || "book";
  }

  function renderRichText(text) {
    const raw = String(text || "");
    const lines = raw.split("\n");
    const codeStart = lines.findIndex((line) =>
      /^\s*(#include|int\s+main|void\s+main|main\s*\(|struct\s+\w+|union\s+\w+|enum\s+\w+|int\s+[A-Za-z_]\w*(?:\[[^\]]*\])?\s*(?:=|,|;)|char\s+|float\s+|double\s+|for\s*\(|while\s*\(|switch\s*\()/.test(line)
    );
    if (codeStart >= 0 && (raw.includes("{") || raw.includes(";") || raw.includes("#include"))) {
      const before = lines.slice(0, codeStart).join("\n").trim();
      const code = lines.slice(codeStart).join("\n").trim();
      return `${before ? `<span>${esc(before).replace(/\n/g, "<br>")}</span>` : ""}<pre class="code-block"><code>${esc(code)}</code></pre>`;
    }
    return `<span>${esc(raw).replace(/\n/g, "<br>")}</span>`;
  }

  function evaluatePractice(session, q, selected) {
    const normalized = selected.split("").sort().join("");
    return normalized === q.answer.split("").sort().join("");
  }

  function recordPracticeAnswer(q, correct) {
    const now = Date.now();
    const prev = state.answers[q.id] || { attempts: 0 };
    state.answers[q.id] = {
      selected: currentPracticeSelection(q.id),
      correct,
      attempts: (prev.attempts || 0) + 1,
      lastAt: now
    };
    if (correct) {
      if (state.wrong[q.id]) {
        const streak = (state.wrong[q.id].streak || 0) + 1;
        if (streak >= 2) delete state.wrong[q.id];
        else state.wrong[q.id] = { ...state.wrong[q.id], streak, lastAt: now };
      }
    } else {
      state.wrong[q.id] = {
        count: (state.wrong[q.id]?.count || 0) + 1,
        streak: 0,
        lastAt: now
      };
    }
    const key = dateKey();
    state.activity[key] = (state.activity[key] || 0) + 1;
  }

  function currentPracticeSelection(qid) {
    return state.practice?.responses?.[qid]?.selected || "";
  }

  function practiceSessionView() {
    const session = state.practice;
    if (!session || !session.ids?.length) {
      return emptyState("target", "还没有正在进行的练习", "先选一个章节，再决定做 10、20 或 30 题。", "去选择章节", "practice");
    }
    if (session.finished) return practiceResultView();
    const q = BY_ID.get(session.ids[session.idx]);
    if (!q) {
      session.idx = 0;
      saveState();
      return practiceSessionView();
    }
    const selectedSet = new Set((session.selected || "").split("").filter(Boolean));
    const response = session.responses[q.id];
    const submitted = Boolean(session.submitted && response);
    const selectedNorm = [...selectedSet].sort().join("");
    const correctNorm = q.answer.split("").sort().join("");
    const isCorrect = submitted && selectedNorm === correctNorm;
    const topicName = TOPIC_NAMES[q.topic] || "专项练习";
    const pct = ((session.idx + (submitted ? 1 : 0)) / session.ids.length) * 100;
    const bookmarked = Boolean(state.bookmarks[q.id]);
    const last = session.idx === session.ids.length - 1;
    return `
      <div class="practice-shell">
        <div class="practice-topbar">
          <button class="icon-btn" type="button" data-action="exit-practice" title="退出练习" aria-label="退出练习">${icon("arrowLeft", 18)}</button>
          <div class="progress-wrap">
            <div class="progress-row"><span>${esc(topicName)}</span><span>${session.idx + 1} / ${session.ids.length}</span></div>
            <div class="progress-track"><div class="progress-fill blue" style="width:${pct}%"></div></div>
          </div>
          <button class="icon-btn ${bookmarked ? "is-active" : ""}" type="button" data-action="toggle-bookmark" data-id="${q.id}" title="${bookmarked ? "取消收藏" : "收藏本题"}" aria-label="${bookmarked ? "取消收藏" : "收藏本题"}">${icon("star", 18)}</button>
        </div>

        <article class="card question-card">
          <div class="question-meta">
            <span class="question-index">Q${String(session.idx + 1).padStart(2, "0")}</span>
            <span class="pill pill-orange">${esc(topicName)}</span>
            <span class="pill pill-gray">${q.type === "multiple" ? "多项选择" : "单项选择"}</span>
            <span class="pill pill-blue">来源 ${esc(q.source)} · 第 ${q.sourceNo} 题</span>
          </div>
          <div class="question-stem">${renderRichText(q.stem)}</div>
          <div class="options-list">
            ${q.options.map((option) => {
              const isSelected = selectedSet.has(option.key);
              const isRightOption = submitted && q.answer.includes(option.key);
              const isWrongPick = submitted && isSelected && !q.answer.includes(option.key);
              const stateClass = isRightOption ? "correct" : isWrongPick ? "wrong" : isSelected ? "selected" : "";
              const mark = isRightOption ? icon("check", 18, 2.4) : isWrongPick ? "×" : "";
              return `
                <button class="option-btn ${stateClass}" type="button" data-action="select-option" data-key="${option.key}" ${submitted ? "disabled" : ""} aria-pressed="${isSelected}">
                  <span class="option-key">${option.key}</span>
                  <span class="option-text">${esc(option.text)}</span>
                  <span class="option-mark">${mark}</span>
                </button>`;
            }).join("")}
          </div>

          ${submitted ? `
            <div class="feedback-box ${isCorrect ? "correct" : "wrong"}">
              <div class="feedback-title">${icon(isCorrect ? "check" : "mistakes", 18)} ${isCorrect ? "回答正确" : `回答错误，正确答案是 ${q.answer}`}</div>
              <p>${esc(q.explanation || "老师题库未附文字解析。请对照正确选项，并回到对应速成课复习这一考点。")}</p>
              <span class="feedback-source">来自 ${esc(q.source)} 第 ${q.sourceNo} 题 · 题库内容经 OCR 清洗与完整性校验</span>
            </div>` : ""}

          <div class="question-actions">
            <button class="btn btn-ghost" type="button" data-action="prev-question" ${session.idx === 0 ? "disabled" : ""}>${icon("arrowLeft", 16)} 上一题</button>
            <div class="question-actions-right">
              ${!submitted
                ? `<button class="btn btn-primary btn-lg" type="button" data-action="submit-answer" ${session.selected ? "" : "disabled"}>提交答案 ${icon("check", 17)}</button>`
                : `<button class="btn btn-dark btn-lg" type="button" data-action="next-question">${last ? "查看本轮结果" : "下一题"} ${icon("arrow", 17)}</button>`}
            </div>
          </div>
          <div class="shortcut-hint">快捷键：<kbd>A</kbd> <kbd>B</kbd> <kbd>C</kbd> <kbd>D</kbd> 选择 · <kbd>Enter</kbd> ${submitted ? "下一题" : "提交"}</div>
        </article>
      </div>`;
  }

  function practiceResultView() {
    const session = state.practice;
    if (!session) return emptyState("target", "还没有练习结果", "先完成一轮章节练习，结果会显示在这里。", "去刷题", "practice");
    const total = session.ids.length;
    const responses = Object.values(session.responses || {});
    const correct = responses.filter((r) => r.correct).length;
    const answered = responses.length;
    const wrongIds = session.ids.filter((id) => session.responses[id] && !session.responses[id].correct);
    const accuracy = answered ? Math.round((correct / answered) * 100) : 0;
    const last = accuracy >= 80 ? "这一组状态很好，可以继续加量或挑战整章。" : accuracy >= 60 ? "基础已经接上，把错题再做一遍就能明显提升。" : "别急着刷更多，先回看对应速成课，再做这组错题。";
    return `
      <section class="card result-panel">
        <div class="result-badge">${icon("chart", 36)}</div>
        <h1>${accuracy >= 80 ? "这一组很稳！" : accuracy >= 60 ? "已经找到手感" : "先把错题吃透"}</h1>
        <p>${last}</p>
        <div class="result-score-row">
          <div><strong>${correct}/${total}</strong><span>答对题数</span></div>
          <div><strong>${accuracy}%</strong><span>本组正确率</span></div>
          <div><strong>${wrongIds.length}</strong><span>本组错题</span></div>
        </div>
        <div class="result-actions">
          ${wrongIds.length ? `<button class="btn btn-primary" type="button" data-action="redo-practice-wrong">${icon("refresh", 16)} 只做本组错题</button>` : ""}
          <button class="btn btn-dark" type="button" data-action="practice-new">${icon("target", 16)} 再练一组</button>
          <button class="btn btn-soft" type="button" data-action="go" data-href="mistakes">${icon("mistakes", 16)} 查看错题本</button>
        </div>
      </section>`;
  }

  function emptyState(iconName, title, text, buttonText, href) {
    return `
      <section class="card empty-state">
        <div class="empty-icon">${icon(iconName, 29)}</div>
        <h2>${esc(title)}</h2><p>${esc(text)}</p>
        ${buttonText ? `<button class="btn btn-primary" type="button" data-action="go" data-href="${esc(href)}">${icon("arrow", 16)} ${esc(buttonText)}</button>` : ""}
      </section>`;
  }

  function mistakesView() {
    const wrongIds = Object.keys(state.wrong)
      .filter((id) => BY_ID.has(id))
      .sort((a, b) => (state.wrong[b].lastAt || 0) - (state.wrong[a].lastAt || 0));
    const bookmarkIds = Object.keys(state.bookmarks).filter((id) => BY_ID.has(id));
    const list = ui.mistakeTab === "wrong" ? wrongIds : bookmarkIds;
    return `
      <div class="page-head">
        <div>
          <span class="eyebrow">${icon("mistakes", 14)} REVIEW & MASTER</span>
          <h1>错题与收藏</h1>
          <p>错题不是负担，是离提分最近的地方。同一道错题连续答对 2 次会自动移出；收藏题可随时回来复习。</p>
        </div>
        <span class="pill ${wrongIds.length ? "pill-red" : "pill-green"}">${wrongIds.length} 道错题待消化</span>
      </div>
      <div class="review-filter-row">
        <div class="mistake-tabs">
          <button class="mistake-tab ${ui.mistakeTab === "wrong" ? "active" : ""}" type="button" data-action="mistake-tab" data-tab="wrong">错题本 ${wrongIds.length}</button>
          <button class="mistake-tab ${ui.mistakeTab === "bookmarks" ? "active" : ""}" type="button" data-action="mistake-tab" data-tab="bookmarks">我的收藏 ${bookmarkIds.length}</button>
        </div>
        ${list.length ? `<div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-primary" type="button" data-action="redo-list" data-tab="${ui.mistakeTab}">${icon("play", 15)} 全部重做</button>
          ${ui.mistakeTab === "wrong" ? `<button class="btn btn-soft" type="button" data-action="clear-wrong">${icon("trash", 15)} 清空错题</button>` : ""}
        </div>` : ""}
      </div>
      ${list.length ? `<div class="mistake-list">
        ${list.map((id) => {
          const q = BY_ID.get(id);
          const answer = state.answers[id];
          const meta = state.wrong[id];
          return `
            <article class="card mistake-item">
              <div>
                <h3>${esc(q.stem.replace(/\n/g, " ").slice(0, 170))}${q.stem.length > 170 ? "…" : ""}</h3>
                <div class="mistake-meta">
                  <span class="pill pill-orange">${esc(TOPIC_NAMES[q.topic] || "综合")}</span>
                  <span>正确答案 <b>${q.answer}</b></span>
                  ${answer ? `<span>上次选择 <b>${esc(answer.selected || "未答")}</b></span>` : ""}
                  ${ui.mistakeTab === "wrong" ? `<span>错过 ${meta?.count || 1} 次</span><span>连续答对 ${meta?.streak || 0}/2</span>` : ""}
                </div>
              </div>
              <div class="mistake-actions">
                <button class="btn btn-dark btn-sm" type="button" data-action="redo-one" data-id="${id}">${icon("play", 13)} 重做</button>
                <button class="btn btn-soft btn-sm" type="button" data-action="remove-list-item" data-id="${id}" data-tab="${ui.mistakeTab}">${ui.mistakeTab === "wrong" ? "已掌握" : "取消收藏"}</button>
              </div>
            </article>`;
        }).join("")}
      </div>` : emptyState(
        ui.mistakeTab === "wrong" ? "check" : "star",
        ui.mistakeTab === "wrong" ? "错题本还是空的" : "还没有收藏题目",
        ui.mistakeTab === "wrong" ? "做错的题会自动来到这里。连续答对 2 次后会自动移出。" : "刷题时点击右上角星标，就能把重要题目收在这里。",
        "去刷题",
        "practice"
      )}`;
  }

  function methodsView() {
    return `
      <div class="page-head">
        <div>
          <span class="eyebrow">${icon("layers", 14)} EXAM PLAYBOOK</span>
          <h1>四大题型突破</h1>
          <p>老师最新通知把试卷调整为 25 + 8 + 4 + 1。先知道每部分怎么拿分，再安排答题时间。</p>
        </div>
        <button class="btn btn-primary" type="button" data-action="go" data-href="exam">${icon("clipboard", 16)} 去做全真模考</button>
      </div>

      <section class="method-score-board">
        <div class="score-overview">
          <h2>最新试卷 · 100 分</h2>
          <p>考试时间预计 120 分钟，先拿下确定性高的分数。</p>
          <div class="score-bar" aria-label="分值构成">
            <span style="width:50%"></span><span style="width:24%"></span><span style="width:16%"></span><span style="width:10%"></span>
          </div>
          <div class="score-legend">
            <div class="score-legend-item"><span class="score-legend-dot" style="background:var(--primary)"></span>选择题 50 分</div>
            <div class="score-legend-item"><span class="score-legend-dot" style="background:var(--yellow)"></span>结果分析 24 分</div>
            <div class="score-legend-item"><span class="score-legend-dot" style="background:#5b83f0"></span>程序补全 16 分</div>
            <div class="score-legend-item"><span class="score-legend-dot" style="background:#31b79f"></span>程序设计 10 分</div>
          </div>
        </div>
        <div class="card method-summary-card">
          <h3>60 分保底策略</h3>
          <p>如果现在还是零基础，先按这个优先级拿分。不要把时间耗在极难的指针综合题上，先把会做的分全部拿稳。</p>
          <div class="priority-list">
            <div class="priority-item"><b>1</b>进制、类型、输入输出</div>
            <div class="priority-item"><b>2</b>优先级、分支、循环</div>
            <div class="priority-item"><b>3</b>数组下标与字符串</div>
            <div class="priority-item"><b>4</b>宏替换与位运算</div>
            <div class="priority-item"><b>5</b>补全题：累加/最值/函数</div>
            <div class="priority-item"><b>6</b>编程题：写完整框架</div>
          </div>
        </div>
      </section>

      <section class="type-grid">
        ${CONTENT.questionTypes.map((type, index) => `
          <article class="card type-card">
            <div class="type-card-head">
              <div><h3>${esc(type.title)}</h3><span class="time-note">${esc(type.time)}</span></div>
              <span class="pill ${["pill-orange", "pill-yellow", "pill-blue", "pill-green"][index % 4]}">${esc(type.badge)}</span>
            </div>
            <p>${esc(type.summary)}</p>
            <ol class="type-steps">${type.steps.map((step) => `<li><span>${esc(step)}</span></li>`).join("")}</ol>
            <div class="sample-strip">${esc(type.sample)}</div>
          </article>`).join("")}
      </section>

      <section class="card lesson-complete-bar" style="margin-top:18px">
        <div><strong>答题顺序建议</strong><p>选择 25–30 分钟 → 结果分析 25–30 分钟 → 补全 15–20 分钟 → 程序设计 15–20 分钟 → 留 15 分钟检查。</p></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-soft" type="button" data-action="go" data-href="exam/past-paper">先看真题</button>
          <button class="btn btn-primary" type="button" data-action="go" data-href="exam/new-mock">最新结构模考</button>
        </div>
      </section>`;
  }

  function paperFacts(paper) {
    const flat = flattenPaper(paper);
    const mcq = flat.filter((item) => item.section.kind === "mcq").length;
    const text = flat.filter((item) => item.section.kind === "text").length;
    const blanks = flat
      .filter((item) => item.section.kind === "blanks")
      .reduce((sum, item) => sum + item.q.blanks.length, 0);
    const coding = flat.filter((item) => item.section.kind === "coding").length;
    return { total: flat.length, mcq, text, blanks, coding };
  }

  function examHomeView() {
    return `
      <div class="page-head">
        <div>
          <span class="eyebrow">${icon("clipboard", 14)} REAL EXAM MODE</span>
          <h1>真题与全真模考</h1>
          <p>两套卷都按 120 分钟、100 分设计。答题过程自动保存；选择题、结果题和补全题自动判分，程序设计题对照评分点自评。</p>
        </div>
        <span class="pill pill-yellow">${icon("clock", 13)} 120 分钟</span>
      </div>
      <div class="paper-grid">
        ${CONTENT.papers.map((paper) => {
          const saved = state.papers[paper.id];
          const submitted = paperSubmitted(paper.id);
          const inProgress = saved && !submitted;
          const result = saved?.result;
          const facts = paperFacts(paper);
          const totalScore = result ? Math.round((result.objectivePoints + calculateCodingScore(paper, saved)) * 10) / 10 : 0;
          return `
            <article class="card paper-card">
              <div class="paper-card-head">
                <span class="pill ${paper.id === "new-mock" ? "pill-orange" : "pill-teal"}">${esc(paper.badge)}</span>
                <span style="color:var(--muted);font-size:11px">${icon("clock", 13)} ${paper.duration} 分钟</span>
              </div>
              <h2>${esc(paper.title)}</h2>
              <p>${esc(paper.subtitle)}</p>
              <div class="paper-facts">
                <div class="paper-fact"><strong>${facts.mcq}</strong><span>选择题</span></div>
                <div class="paper-fact"><strong>${facts.text + facts.blanks}</strong><span>分析与补全</span></div>
                <div class="paper-fact"><strong>${facts.coding}</strong><span>程序设计</span></div>
              </div>
              <div class="paper-card-bottom">
                <div class="paper-status">${submitted ? "已完成 · 查看报告" : inProgress ? "正在作答 · 进度已保存" : "尚未作答"}
                  <strong>${submitted ? `${totalScore} / 100 分` : inProgress ? "继续完成试卷" : "准备就绪"}</strong>
                </div>
                ${submitted
                  ? `<button class="btn btn-dark" type="button" data-action="go" data-href="exam/result/${paper.id}">查看报告 ${icon("arrow", 15)}</button>`
                  : `<button class="btn btn-primary" type="button" data-action="start-paper" data-id="${paper.id}">${icon("play", 15)} ${inProgress ? "继续考试" : "开始考试"}</button>`}
              </div>
            </article>`;
        }).join("")}
      </div>
      <section class="card lesson-complete-bar" style="margin-top:18px">
        <div><strong>考试前确认</strong><p>开考后计时不会暂停；编程题没有在线编译器，交卷后请对照参考代码与评分点给自己打分。</p></div>
        <button class="btn btn-soft" type="button" data-action="go" data-href="methods">${icon("lightbulb", 16)} 再看题型策略</button>
      </section>`;
  }

  function flattenPaper(paper) {
    const flat = [];
    paper.sections.forEach((section, sectionIndex) => {
      section.questions.forEach((q, questionIndex) => {
        flat.push({ q, section, sectionIndex, questionIndex, index: flat.length });
      });
    });
    return flat;
  }

  function startPaper(paperId) {
    const paper = PAPER_BY_ID[paperId];
    if (!paper) return;
    state.papers[paperId] = {
      startedAt: Date.now(),
      endsAt: Date.now() + paper.duration * 60 * 1000,
      answers: {},
      flags: {},
      current: 0,
      submitted: false,
      result: null,
      selfScores: {}
    };
    saveState();
    navigate(`exam/run/${paperId}`);
  }

  function isAnsweredValue(value) {
    if (Array.isArray(value)) return value.some((item) => String(item || "").trim());
    return Boolean(String(value ?? "").trim());
  }

  function examQuestionAnswered(paperId, qId, value) {
    const item = flattenPaper(PAPER_BY_ID[paperId]).find((entry) => entry.q.id === qId);
    if (!item) return false;
    if (item.section.kind === "blanks") return Array.isArray(value) && value.some((v) => String(v || "").trim());
    return isAnsweredValue(value);
  }

  function examRunView(paperId) {
    const paper = PAPER_BY_ID[paperId];
    const exam = state.papers[paperId];
    if (!paper) return emptyState("file", "试卷不存在", "请返回试卷列表重新选择。", "返回模考", "exam");
    if (!exam) return emptyState("clipboard", "尚未开始考试", "从模考页面开始后，这里会出现计时答题界面。", "返回模考", "exam");
    if (exam.result?.submittedAt) return examResultView(paperId);
    const flat = flattenPaper(paper);
    exam.current = Math.max(0, Math.min(exam.current || 0, flat.length - 1));
    const item = flat[exam.current];
    const { q, section, questionIndex } = item;
    const value = exam.answers[q.id];
    const flagged = Boolean(exam.flags[q.id]);
    const next = flat[exam.current + 1];
    return `
      <div class="exam-shell">
        <div class="exam-main">
          <div class="exam-topbar">
            <button class="icon-btn" type="button" data-action="leave-exam" title="保存并退出" aria-label="保存并退出">${icon("arrowLeft", 18)}</button>
            <div class="progress-wrap">
              <div class="progress-row"><span>${esc(paper.title)}</span><span>${exam.current + 1} / ${flat.length}</span></div>
              <div class="progress-track"><div class="progress-fill orange" style="width:${((exam.current + 1) / flat.length) * 100}%"></div></div>
            </div>
          </div>
          <article class="card question-card" data-exam-current="${exam.current}">
            <div class="exam-question-head">
              <div>
                <h3>${esc(section.title)} · 第 ${questionIndex + 1} 题</h3>
                <div style="margin-top:5px;color:var(--muted);font-size:11px">本题 ${section.points} 分${section.kind === "blanks" ? " / 空" : ""}</div>
              </div>
              <button class="btn btn-soft btn-sm" type="button" data-action="toggle-flag" data-id="${q.id}">
                ${icon("flag", 14)} ${flagged ? "已标记" : "标记稍后检查"}
              </button>
            </div>
            <p class="exam-section-title">${esc(section.title)}</p>
            <p class="exam-section-rule">${esc(section.rule)}</p>
            <div class="question-stem">${renderRichText(q.stem)}</div>
            ${q.code && section.kind !== "blanks" ? `<div class="code-block"><code>${esc(q.code)}${q.outputLine ? `\n${q.outputLine}` : ""}</code></div>` : ""}
            ${examAnswerInput(section, q, value)}
            <div class="exam-question-actions">
              <button class="btn btn-ghost" type="button" data-action="exam-prev" ${exam.current === 0 ? "disabled" : ""}>${icon("arrowLeft", 16)} 上一题</button>
              ${next
                ? `<button class="btn btn-primary" type="button" data-action="exam-next">下一题 ${icon("arrow", 16)}</button>`
                : `<button class="btn btn-primary" type="button" data-action="submit-exam">${icon("check", 16)} 完成并交卷</button>`}
            </div>
          </article>
        </div>

        <aside class="card exam-side">
          <div class="exam-timer-row">
            <div><strong style="font-size:13px">考试计时</strong><div style="color:var(--muted);font-size:10px">自动保存作答进度</div></div>
            <div class="exam-timer" id="exam-timer">${examTimeText(exam.endsAt)}</div>
          </div>
          <div class="exam-progress-text">已完成 <b id="exam-done-count">${flat.filter((entry) => examQuestionAnswered(paperId, entry.q.id, exam.answers[entry.q.id])).length}</b> / ${flat.length} 题</div>
          <div class="progress-track" style="margin-bottom:13px"><div class="progress-fill orange" id="exam-progress-fill" style="width:${(flat.filter((entry) => examQuestionAnswered(paperId, entry.q.id, exam.answers[entry.q.id])).length / flat.length) * 100}%"></div></div>
          <div class="exam-nav-title"><strong>题目导航</strong><span>${flat.length} 题</span></div>
          <div class="exam-nav-grid">
            ${flat.map((entry, index) => {
              const answered = examQuestionAnswered(paperId, entry.q.id, exam.answers[entry.q.id]);
              const isFlagged = Boolean(exam.flags[entry.q.id]);
              return `<button class="exam-nav-btn ${index === exam.current ? "is-current" : ""} ${answered ? "is-answered" : ""} ${isFlagged && !answered ? "is-flagged" : ""}" type="button" data-action="exam-nav" data-index="${index}" aria-label="第 ${index + 1} 题">${index + 1}</button>`;
            }).join("")}
          </div>
          <div class="exam-legend">
            <span><i class="legend-dot current"></i>当前</span>
            <span><i class="legend-dot answered"></i>已答</span>
            <span><i class="legend-dot flagged"></i>标记</span>
            <span><i class="legend-dot"></i>未答</span>
          </div>
          <div class="exam-side-actions">
            <button class="btn btn-primary" type="button" data-action="submit-exam">${icon("check", 16)} 提交试卷</button>
            <button class="btn btn-soft" type="button" data-action="leave-exam">${icon("file", 15)} 保存并退出</button>
          </div>
        </aside>
      </div>`;
  }

  function examAnswerInput(section, q, value) {
    if (section.kind === "mcq") {
      return `
        <div class="exam-answer-zone" role="radiogroup" aria-label="第 ${q.id} 题选项">
          ${q.options.map((option, index) => {
            const key = "ABCD"[index];
            return `
              <label class="exam-option">
                <input type="radio" name="answer-${q.id}" value="${key}" data-exam-input="mcq" data-qid="${q.id}" ${value === key ? "checked" : ""}>
                <span class="option-key">${key}</span><span class="option-text">${esc(option)}</span>
              </label>`;
          }).join("")}
        </div>`;
    }
    if (section.kind === "text") {
      return `
        <div class="exam-text-zone">
          <label for="answer-${q.id}">填写程序输出结果（注意大小写、逗号和前缀）</label>
          <input class="text-input" id="answer-${q.id}" type="text" data-exam-input="text" data-qid="${q.id}" value="${esc(value || "")}" placeholder="输入运行结果，例如：x=8" autocomplete="off">
        </div>`;
    }
    if (section.kind === "blanks") {
      const arr = Array.isArray(value) ? value : [];
      return `
        <div class="blank-list">
          ${q.blanks.map((blank, index) => `
            <div class="blank-row">
              <span>${esc(blank.label)}</span>
              <input class="text-input" type="text" data-exam-input="blank" data-qid="${q.id}" data-blank="${index}" value="${esc(arr[index] || "")}" placeholder="填写这一空应补全的代码" autocomplete="off">
            </div>`).join("")}
        </div>
        <div class="code-card" style="margin-top:13px">
          <div class="code-card-header"><span>待补全程序</span></div>
          <pre><code>${esc(q.code)}</code></pre>
        </div>`;
    }
    return `
      <div class="exam-text-zone">
        <label for="answer-${q.id}">作答区：请写出完整 C 程序或指定函数</label>
        <textarea class="textarea-input coding-editor" id="answer-${q.id}" data-exam-input="coding" data-qid="${q.id}" spellcheck="false" placeholder="在此编写 C 代码…">${esc(value || "")}</textarea>
        <div class="coding-rubric-preview">
          <strong>参考提示：</strong>${esc(q.hint || "先写完整框架，再补核心逻辑。")}
          <ul>${(q.rubric || []).map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
        </div>
      </div>`;
  }

  function examTimeText(endsAt) {
    const remaining = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
    return `${pad(Math.floor(remaining / 60))}:${pad(remaining % 60)}`;
  }

  function updateExamComputedUi(paperId) {
    const paper = PAPER_BY_ID[paperId];
    const exam = state.papers[paperId];
    if (!paper || !exam) return;
    const flat = flattenPaper(paper);
    const done = flat.filter((entry) => examQuestionAnswered(paperId, entry.q.id, exam.answers[entry.q.id])).length;
    const countNode = document.getElementById("exam-done-count");
    if (countNode) countNode.textContent = done;
    const fill = document.getElementById("exam-progress-fill");
    if (fill) fill.style.width = `${(done / flat.length) * 100}%`;
    flat.forEach((entry, index) => {
      const button = document.querySelector(`.exam-nav-btn[data-index="${index}"]`);
      if (!button) return;
      const answered = examQuestionAnswered(paperId, entry.q.id, exam.answers[entry.q.id]);
      button.classList.toggle("is-answered", answered);
      button.classList.toggle("is-flagged", Boolean(exam.flags[entry.q.id]) && !answered);
    });
  }

  function setupExamTimer(paperId) {
    clearInterval(timerHandle);
    const exam = state.papers[paperId];
    if (!exam || exam.result?.submittedAt) return;
    const tick = () => {
      const remaining = exam.endsAt - Date.now();
      const node = document.getElementById("exam-timer");
      if (node) {
        node.textContent = examTimeText(exam.endsAt);
        node.classList.toggle("urgent", remaining <= 5 * 60 * 1000);
      }
      if (remaining <= 0) {
        clearInterval(timerHandle);
        timerHandle = null;
        submitPaper(paperId, true);
      }
    };
    tick();
    timerHandle = setInterval(tick, 1000);
  }

  function normalizeText(value) {
    return String(value ?? "")
      .replace(/␠/g, " ")
      .replace(/[，]/g, ",")
      .replace(/[：]/g, ":")
      .replace(/\s+/g, "")
      .toLowerCase();
  }

  function normalizeBlank(value) {
    let text = String(value ?? "")
      .replace(/[；;]\s*$/, "")
      .replace(/[，]/g, ",")
      .replace(/\s+/g, "")
      .toLowerCase();
    text = text.replace(/^([a-z_]\w*)=\1\+([a-z_]\w*)$/, "$1+=$2");
    return text;
  }

  function outputMatches(input, expectedList) {
    const got = normalizeText(input);
    return (expectedList || []).some((answer) => normalizeText(answer) === got);
  }

  function blankMatches(input, expectedList) {
    const got = normalizeBlank(input);
    return (expectedList || []).some((answer) => normalizeBlank(answer) === got);
  }

  function gradePaper(paper, exam) {
    const flat = flattenPaper(paper);
    const details = {};
    const sections = {};
    let objectivePoints = 0;
    let objectiveMax = 0;
    let codingMax = 0;

    flat.forEach((entry) => {
      const { q, section } = entry;
      const value = exam.answers[q.id];
      if (!sections[section.id]) sections[section.id] = { title: section.title, earned: 0, max: 0 };
      if (section.kind === "mcq") {
        const correct = String(value || "").toUpperCase() === q.answer;
        const earned = correct ? section.points : 0;
        details[q.id] = { kind: "mcq", status: value ? (correct ? "correct" : "wrong") : "unanswered", earned, max: section.points, value: value || "", correct };
        objectivePoints += earned;
        objectiveMax += section.points;
        sections[section.id].earned += earned;
        sections[section.id].max += section.points;
      } else if (section.kind === "text") {
        const correct = outputMatches(value, q.answer);
        const earned = correct ? section.points : 0;
        details[q.id] = { kind: "text", status: value ? (correct ? "correct" : "wrong") : "unanswered", earned, max: section.points, value: value || "", correct };
        objectivePoints += earned;
        objectiveMax += section.points;
        sections[section.id].earned += earned;
        sections[section.id].max += section.points;
      } else if (section.kind === "blanks") {
        const arr = Array.isArray(value) ? value : [];
        const results = q.blanks.map((blank, index) => blankMatches(arr[index], blank.answer));
        const correctCount = results.filter(Boolean).length;
        const earned = correctCount * section.points;
        const max = q.blanks.length * section.points;
        const allCorrect = correctCount === q.blanks.length;
        details[q.id] = { kind: "blanks", status: allCorrect ? "correct" : results.some(Boolean) ? "partial" : arr.some((v) => v) ? "wrong" : "unanswered", earned, max, value: arr, results, correct: allCorrect };
        objectivePoints += earned;
        objectiveMax += max;
        sections[section.id].earned += earned;
        sections[section.id].max += max;
      } else {
        const answer = String(value || "");
        details[q.id] = { kind: "coding", status: answer.trim() ? "pending" : "unanswered", earned: 0, max: section.points, value: answer, correct: false };
        codingMax += section.points;
        sections[section.id].max += section.points;
      }
    });

    return {
      submittedAt: Date.now(),
      details,
      sections,
      objectivePoints,
      objectiveMax,
      codingMax,
      totalMax: objectiveMax + codingMax
    };
  }

  function calculateCodingScore(paper, exam) {
    if (!exam?.result) return 0;
    let score = 0;
    flattenPaper(paper)
      .filter((entry) => entry.section.kind === "coding")
      .forEach(({ q, section }) => {
        const checks = exam.selfScores[q.id] || [];
        const count = checks.filter(Boolean).length;
        const total = q.rubric?.length || 1;
        score += (section.points * count) / total;
      });
    return Math.round(score * 10) / 10;
  }

  function submitPaper(paperId, auto = false) {
    const paper = PAPER_BY_ID[paperId];
    const exam = state.papers[paperId];
    if (!paper || !exam || exam.result?.submittedAt) return;
    exam.result = gradePaper(paper, exam);
    exam.submitted = true;
    exam.submittedAt = Date.now();
    exam.autoSubmitted = auto;
    saveState();
    closeModal();
    clearInterval(timerHandle);
    timerHandle = null;
    ui.reviewFilter = "all";
    navigate(`exam/result/${paperId}`);
    showToast(auto ? "考试时间已到，系统已自动交卷" : "试卷已提交，客观题已自动判分", auto ? "warn" : "success");
  }

  function requestSubmitPaper(paperId) {
    const paper = PAPER_BY_ID[paperId];
    const exam = state.papers[paperId];
    if (!paper || !exam) return;
    const flat = flattenPaper(paper);
    const unanswered = flat.filter((entry) => !examQuestionAnswered(paperId, entry.q.id, exam.answers[entry.q.id])).length;
    openModal({
      title: "确认提交试卷？",
      text: unanswered ? `还有 ${unanswered} 题未作答。提交后不能修改客观题答案。` : "所有题目都已填写。提交后无法修改答案。",
      confirmText: unanswered ? "仍然交卷" : "确认交卷",
      confirmAction: () => submitPaper(paperId, false),
      danger: Boolean(unanswered)
    });
  }

  function examResultView(paperId) {
    const paper = PAPER_BY_ID[paperId];
    const exam = state.papers[paperId];
    if (!paper || !exam?.result?.submittedAt) return emptyState("clipboard", "还没有考试报告", "完成一次全真模考后，这里会显示得分与逐题回顾。", "返回模考", "exam");
    const result = exam.result;
    const flat = flattenPaper(paper);
    const codingScore = calculateCodingScore(paper, exam);
    const totalScore = result.objectivePoints + codingScore;
    const pass = totalScore >= 60;
    const wrongItems = flat.filter(({ q }) => ["wrong", "partial", "unanswered"].includes(result.details[q.id]?.status));
    const pendingItems = flat.filter(({ q }) => result.details[q.id]?.status === "pending");
    const filters = [
      ["all", `全部 ${flat.length}`],
      ["wrong", `错题/未答 ${wrongItems.length}`],
      ["coding", `编程题 ${flat.filter((entry) => entry.section.kind === "coding").length}`]
    ];
    const visible = flat.filter(({ q }) => {
      if (ui.reviewFilter === "wrong") return ["wrong", "partial", "unanswered"].includes(result.details[q.id]?.status);
      if (ui.reviewFilter === "coding") return result.details[q.id]?.kind === "coding";
      return true;
    });
    return `
      <section class="result-hero ${pass ? "pass" : ""}">
        <div>
          <span class="hero-chip"><span class="pulse"></span> ${esc(paper.title)} · ${exam.autoSubmitted ? "到时自动交卷" : "已完成"}</span>
          <h1>${pass ? "已达到及格线，继续把细节拿稳。" : totalScore >= 40 ? "基础已出现，接下来集中补短板。" : "这次分数不是终点，按错题逐个补。"}</h1>
          <p>客观题已自动判分；程序设计题根据评分点自评。自评分数改变时，总分与本页统计会同步更新。</p>
          <div class="result-actions" style="justify-content:flex-start;margin-top:17px">
            <button class="btn btn-primary" type="button" data-action="retake-paper" data-id="${paper.id}">${icon("refresh", 16)} 重新考试</button>
            <button class="btn btn-soft" type="button" data-action="go" data-href="exam">返回试卷列表</button>
          </div>
        </div>
        <div class="result-score"><strong>${Math.round(totalScore * 10) / 10}</strong><span>总分 / ${result.totalMax}${pendingItems.length ? " · 含编程自评" : ""}</span></div>
      </section>

      <section class="result-section-grid">
        ${Object.values(result.sections).map((section) => `
          <div class="card result-section-card"><span>${esc(section.title.replace(/^[一二三四]、/, ""))}</span><strong>${section.earned + sectionCodingScore(paper, exam, section.title)} / ${section.max}</strong><small style="color:var(--muted);font-size:10px">${section.max ? "得分 / 满分" : ""}</small></div>
        `).join("")}
        <div class="card result-section-card"><span>客观题</span><strong>${result.objectivePoints} / ${result.objectiveMax}</strong><small style="color:var(--muted);font-size:10px">系统自动判分</small></div>
      </section>

      <div class="review-filter-row">
        <div><h2>逐题回顾</h2><p style="margin:4px 0 0;color:var(--muted);font-size:12px">错题已自动收入错题本；编程题需要你对照参考代码完成自评。</p></div>
        <div class="mistake-tabs">
          ${filters.map(([id, label]) => `<button class="mistake-tab ${ui.reviewFilter === id ? "active" : ""}" type="button" data-action="review-filter" data-filter="${id}">${label}</button>`).join("")}
        </div>
      </div>

      <div class="review-card-list">
        ${visible.length ? visible.map((entry) => renderExamReview(paper, exam, entry, flat.indexOf(entry))).join("") : emptyState("check", "这个分类下没有题目", "切换上方筛选查看其他题目。", "", "")}
      </div>`;
  }

  function sectionCodingScore(paper, exam, title) {
    const section = paper.sections.find((item) => item.title === title);
    if (!section || section.kind !== "coding") return 0;
    return section.questions.reduce((sum, q) => {
      const checks = exam.selfScores[q.id] || [];
      return sum + (section.points * checks.filter(Boolean).length) / (q.rubric?.length || 1);
    }, 0);
  }

  function renderExamReview(paper, exam, entry, displayIndex) {
    const { q, section } = entry;
    const detail = exam.result.details[q.id];
    const status = detail.status;
    const statusLabel = {
      correct: "正确",
      wrong: "错误",
      partial: "部分正确",
      unanswered: "未作答",
      pending: "待自评"
    }[status];
    const statusClass = status === "correct" ? "pill-green" : status === "pending" ? "pill-blue" : status === "unanswered" ? "pill-yellow" : "pill-red";

    if (section.kind === "coding") {
      const checks = exam.selfScores[q.id] || [];
      const score = (section.points * checks.filter(Boolean).length) / (q.rubric?.length || 1);
      return `
        <article class="card review-card pending">
          <div class="review-head">
            <h3>第 ${displayIndex + 1} 题 · ${esc(section.title)}</h3>
            <span class="pill pill-blue">${icon("brain", 12)} 自评 ${Math.round(score * 10) / 10} / ${section.points} 分</span>
          </div>
          <div class="question-stem" style="font-size:14px;margin-bottom:12px">${renderRichText(q.stem)}</div>
          <div class="coding-compare">
            <div><strong style="font-size:12px">你的作答</strong><div class="code-block" style="margin-top:7px;min-height:130px"><code>${esc(detail.value || "（未作答）")}</code></div></div>
            <div><strong style="font-size:12px">参考代码</strong><div class="code-block" style="margin-top:7px;min-height:130px"><code>${esc(q.reference)}</code></div></div>
          </div>
          <p style="margin:13px 0 6px;color:var(--muted);font-size:12px">对照以下评分点自评（每项等分）：</p>
          <div class="rubric-list">
            ${(q.rubric || []).map((item, index) => `
              <label class="rubric-item">
                <input type="checkbox" data-rubric-check data-paper="${paper.id}" data-qid="${q.id}" data-index="${index}" ${checks[index] ? "checked" : ""}>
                <span>${esc(item)}</span>
              </label>`).join("")}
          </div>
          <p style="margin:0;color:var(--muted);font-size:11px">勾选已经做到的点，系统会自动更新本页总分。</p>
        </article>`;
    }

    let answerHtml = "";
    if (section.kind === "mcq") {
      const correctOption = q.options["ABCD".indexOf(q.answer)] || "";
      answerHtml = `
        <div class="answer-comparison">
          <span class="answer-chip ${detail.correct ? "good" : "bad"}">你的答案：${esc(detail.value || "未答")}</span>
          <span class="answer-chip good">正确答案：${q.answer} · ${esc(correctOption)}</span>
          <span class="answer-chip neutral">得分：${detail.earned}/${detail.max}</span>
        </div>`;
    } else if (section.kind === "text") {
      answerHtml = `
        <div class="answer-comparison">
          <span class="answer-chip ${detail.correct ? "good" : "bad"}">你的答案：${esc(detail.value || "未答")}</span>
          <span class="answer-chip good">参考：${esc(q.displayAnswer || q.answer[0])}</span>
          <span class="answer-chip neutral">得分：${detail.earned}/${detail.max}</span>
        </div>`;
    } else {
      answerHtml = `
        <div class="blank-list" style="margin-top:10px">
          ${q.blanks.map((blank, index) => `
            <div class="answer-comparison" style="margin:0">
              <span class="answer-chip neutral">${esc(blank.label)}</span>
              <span class="answer-chip ${detail.results[index] ? "good" : "bad"}">你的答案：${esc(detail.value[index] || "未答")}</span>
              <span class="answer-chip good">参考：${esc(blank.display)}</span>
            </div>`).join("")}
        </div>
        <div class="answer-comparison"><span class="answer-chip neutral">得分：${detail.earned}/${detail.max}</span></div>`;
    }

    return `
      <article class="card review-card ${status}">
        <div class="review-head">
          <h3>第 ${displayIndex + 1} 题 · ${esc(section.title)}</h3>
          <span class="pill ${statusClass}">${statusLabel}</span>
        </div>
        <div style="font-weight:650;font-size:14px">${renderRichText(q.stem)}</div>
        ${q.code && section.kind !== "blanks" ? `<div class="code-block" style="margin-top:9px"><code>${esc(q.code)}${q.outputLine ? `\n${q.outputLine}` : ""}</code></div>` : ""}
        ${answerHtml}
        <p class="review-answer-line"><b>解析：</b>${esc(q.explanation || "本题来自老师题库，未附额外文字解析。")}</p>
      </article>`;
  }

  function renderRouteContent(parts) {
    const root = parts[0] || "dashboard";
    if (root === "dashboard") return dashboardView();
    if (root === "learn") return learnView(parts);
    if (root === "practice") return practiceView(parts);
    if (root === "methods") return methodsView();
    if (root === "exam") {
      if (parts[1] === "run" && parts[2]) return examRunView(parts[2]);
      if (parts[1] === "result" && parts[2]) return examResultView(parts[2]);
      return examHomeView();
    }
    if (root === "mistakes") return mistakesView();
    return emptyState("info", "页面没有找到", "这个地址不存在，回到总览继续备考吧。", "回到总览", "dashboard");
  }

  function renderApp(keepScroll = false) {
    clearInterval(timerHandle);
    timerHandle = null;
    const parts = getRoute();
    const root = parts[0] || "dashboard";
    const scrollY = window.scrollY;
    setHeader(root);
    document.getElementById("view").innerHTML = renderRouteContent(parts);
    document.title = `${routeTitle(root)} · C 冲刺舱`;

    if (root === "exam" && parts[1] === "run" && parts[2]) setupExamTimer(parts[2]);
    if (keepScroll) requestAnimationFrame(() => window.scrollTo(0, scrollY));
    else requestAnimationFrame(() => window.scrollTo(0, 0));
  }

  function routeTitle(root) {
    return ({
      dashboard: "学习总览",
      learn: "零基础速成课",
      practice: "专项刷题",
      methods: "题型突破",
      exam: "真题与模考",
      mistakes: "错题本"
    })[root] || "C 语言期末备考";
  }

  function handleClick(event) {
    const actionNode = event.target.closest("[data-action]");
    if (!actionNode) return;
    const action = actionNode.dataset.action;

    if (action === "modal-backdrop" && event.target === actionNode) return closeModal();
    if (action === "close-modal") return closeModal();
    if (action === "confirm-modal") {
      const callback = pendingModalAction;
      closeModal();
      if (typeof callback === "function") callback();
      return;
    }
    if (action === "go") {
      navigate(actionNode.dataset.href);
      return;
    }
    if (action === "copy-code") {
      const text = actionNode.dataset.code || "";
      navigator.clipboard?.writeText(text).then(
        () => showToast("代码已复制", "success"),
        () => showToast("复制失败，请手动选择代码", "warn")
      );
      return;
    }
    if (action === "toggle-lesson") {
      const id = actionNode.dataset.id;
      if (state.lessonsDone[id]) delete state.lessonsDone[id];
      else {
        state.lessonsDone[id] = Date.now();
        showToast("已标记为掌握，可以继续下一课", "success");
      }
      saveState();
      renderApp(true);
      return;
    }
    if (action === "lesson-practice") {
      startPractice(actionNode.dataset.topic, actionNode.dataset.count || "20", "random");
      return;
    }
    if (action === "choose-topic") {
      ui.practiceSetup.topic = actionNode.dataset.topic;
      renderApp(true);
      return;
    }
    if (action === "set-order") {
      ui.practiceSetup.order = actionNode.dataset.order;
      renderApp(true);
      return;
    }
    if (action === "start-practice") {
      const topicSelect = document.getElementById("practice-topic");
      const countSelect = document.getElementById("practice-count");
      ui.practiceSetup.topic = topicSelect?.value || "all";
      ui.practiceSetup.count = countSelect?.value || "20";
      startPractice(ui.practiceSetup.topic, ui.practiceSetup.count, ui.practiceSetup.order);
      return;
    }
    if (action === "resume-practice") {
      navigate("practice/session");
      return;
    }
    if (action === "exit-practice") {
      navigate("practice");
      return;
    }
    if (action === "toggle-bookmark") {
      const id = actionNode.dataset.id;
      if (state.bookmarks[id]) {
        delete state.bookmarks[id];
        showToast("已取消收藏");
      } else {
        state.bookmarks[id] = Date.now();
        showToast("已收藏本题", "success");
      }
      saveState();
      renderApp(true);
      return;
    }
    if (action === "select-option") {
      const session = state.practice;
      if (!session || session.submitted) return;
      const q = BY_ID.get(session.ids[session.idx]);
      if (!q) return;
      if (q.type === "multiple") {
        const set = new Set((session.selected || "").split("").filter(Boolean));
        const key = actionNode.dataset.key;
        if (set.has(key)) set.delete(key);
        else set.add(key);
        session.selected = [...set].sort().join("");
      } else {
        session.selected = actionNode.dataset.key;
      }
      saveState();
      renderApp(true);
      return;
    }
    if (action === "submit-answer") {
      const session = state.practice;
      if (!session || session.submitted || !session.selected) return;
      const q = BY_ID.get(session.ids[session.idx]);
      if (!q) return;
      const correct = evaluatePractice(session, q, session.selected);
      session.responses[q.id] = { selected: session.selected, correct, at: Date.now() };
      session.submitted = true;
      state.answers[q.id] = {
        selected: session.selected,
        correct,
        attempts: (state.answers[q.id]?.attempts || 0) + 1,
        lastAt: Date.now()
      };
      if (correct) {
        if (state.wrong[q.id]) {
          const streak = (state.wrong[q.id].streak || 0) + 1;
          if (streak >= 2) {
            delete state.wrong[q.id];
            showToast("连续答对 2 次，已移出错题本", "success");
          } else {
            state.wrong[q.id] = { ...state.wrong[q.id], streak, lastAt: Date.now() };
          }
        }
      } else {
        state.wrong[q.id] = {
          count: (state.wrong[q.id]?.count || 0) + 1,
          streak: 0,
          lastAt: Date.now()
        };
      }
      const key = dateKey();
      state.activity[key] = (state.activity[key] || 0) + 1;
      saveState();
      setHeader("practice");
      renderApp(true);
      return;
    }
    if (action === "prev-question") {
      const session = state.practice;
      if (!session || session.idx <= 0) return;
      session.idx -= 1;
      const qid = session.ids[session.idx];
      const response = session.responses[qid];
      session.selected = response?.selected || "";
      session.submitted = Boolean(response);
      saveState();
      renderApp(true);
      return;
    }
    if (action === "next-question") {
      const session = state.practice;
      if (!session) return;
      if (session.idx >= session.ids.length - 1) {
        session.finished = true;
        saveState();
        navigate("practice/result");
        return;
      }
      session.idx += 1;
      const qid = session.ids[session.idx];
      const response = session.responses[qid];
      session.selected = response?.selected || "";
      session.submitted = Boolean(response);
      saveState();
      renderApp(true);
      return;
    }
    if (action === "redo-practice-wrong") {
      const session = state.practice;
      if (!session) return;
      const ids = session.ids.filter((id) => session.responses[id] && !session.responses[id].correct);
      startPractice(session.topic || "all", String(ids.length), "sequential", ids);
      return;
    }
    if (action === "practice-new") {
      state.practice = null;
      saveState();
      navigate("practice");
      return;
    }
    if (action === "mistake-tab") {
      ui.mistakeTab = actionNode.dataset.tab;
      renderApp(true);
      return;
    }
    if (action === "redo-one") {
      startPractice("all", "1", "sequential", [actionNode.dataset.id]);
      return;
    }
    if (action === "redo-list") {
      const tab = actionNode.dataset.tab;
      const ids = tab === "wrong" ? Object.keys(state.wrong) : Object.keys(state.bookmarks);
      const validIds = ids.filter((id) => BY_ID.has(id));
      if (!validIds.length) return showToast("列表里没有可重做的题目", "warn");
      startPractice("all", String(validIds.length), "random", validIds);
      return;
    }
    if (action === "remove-list-item") {
      const id = actionNode.dataset.id;
      if (actionNode.dataset.tab === "wrong") delete state.wrong[id];
      else delete state.bookmarks[id];
      saveState();
      showToast(actionNode.dataset.tab === "wrong" ? "已标记为掌握并移出错题本" : "已取消收藏");
      renderApp(true);
      return;
    }
    if (action === "clear-wrong") {
      openModal({
        title: "清空全部错题？",
        text: "这会从错题本移除所有待复习题目，但不会删除做题记录。",
        confirmText: "确认清空",
        confirmAction: () => {
          state.wrong = {};
          saveState();
          showToast("错题本已清空");
          renderApp(true);
        },
        danger: true
      });
      return;
    }
    if (action === "start-paper") {
      const id = actionNode.dataset.id;
      const exam = state.papers[id];
      if (exam && !exam.result?.submittedAt) {
        navigate(`exam/run/${id}`);
      } else if (exam?.result?.submittedAt) {
        navigate(`exam/result/${id}`);
      } else {
        startPaper(id);
      }
      return;
    }
    if (action === "retake-paper") {
      const id = actionNode.dataset.id;
      openModal({
        title: "重新开始这场考试？",
        text: "当前成绩和本次作答会被新一次考试覆盖，错题本不会受影响。",
        confirmText: "重新考试",
        confirmAction: () => startPaper(id),
        danger: true
      });
      return;
    }
    if (action === "leave-exam") {
      saveState();
      navigate("exam");
      showToast("作答进度已保存，下次可继续");
      return;
    }
    if (action === "toggle-flag") {
      const route = getRoute();
      const paperId = route[2];
      const id = actionNode.dataset.id;
      const exam = state.papers[paperId];
      if (!exam) return;
      if (exam.flags[id]) delete exam.flags[id];
      else exam.flags[id] = true;
      saveState();
      renderApp(true);
      return;
    }
    if (action === "exam-nav") {
      const paperId = getRoute()[2];
      const exam = state.papers[paperId];
      if (!exam) return;
      exam.current = Number(actionNode.dataset.index) || 0;
      saveState();
      renderApp(false);
      return;
    }
    if (action === "exam-prev" || action === "exam-next") {
      const paperId = getRoute()[2];
      const exam = state.papers[paperId];
      if (!exam) return;
      const delta = action === "exam-prev" ? -1 : 1;
      exam.current = Math.max(0, Math.min(flattenPaper(PAPER_BY_ID[paperId]).length - 1, (exam.current || 0) + delta));
      saveState();
      renderApp(false);
      return;
    }
    if (action === "submit-exam") {
      requestSubmitPaper(getRoute()[2]);
      return;
    }
    if (action === "review-filter") {
      ui.reviewFilter = actionNode.dataset.filter || "all";
      renderApp(true);
      return;
    }
  }

  function handleInput(event) {
    const target = event.target;
    if (target.matches("[data-setup]")) {
      ui.practiceSetup[target.dataset.setup] = target.value;
      return;
    }
    if (!target.matches("[data-exam-input]")) return;
    const paperId = getRoute()[2];
    const exam = state.papers[paperId];
    if (!exam || exam.result?.submittedAt) return;
    const qid = target.dataset.qid;
    const kind = target.dataset.examInput;
    if (kind === "blank") {
      const arr = Array.isArray(exam.answers[qid]) ? [...exam.answers[qid]] : [];
      arr[Number(target.dataset.blank)] = target.value;
      exam.answers[qid] = arr;
    } else {
      exam.answers[qid] = target.value;
    }
    saveState();
    const inputEvent = { paperId };
    updateExamComputedUi(inputEvent.paperId);
  }

  function handleChange(event) {
    const target = event.target;
    if (target.matches("[data-exam-input='mcq']")) {
      const paperId = getRoute()[2];
      const exam = state.papers[paperId];
      if (!exam || exam.result?.submittedAt) return;
      exam.answers[target.dataset.qid] = target.value;
      saveState();
      updateExamComputedUi(paperId);
      return;
    }
    if (target.matches("[data-rubric-check]")) {
      const paperId = target.dataset.paper;
      const exam = state.papers[paperId];
      if (!exam) return;
      const qid = target.dataset.qid;
      const arr = Array.isArray(exam.selfScores[qid]) ? [...exam.selfScores[qid]] : [];
      arr[Number(target.dataset.index)] = target.checked;
      exam.selfScores[qid] = arr;
      saveState();
      renderApp(true);
    }
  }

  function handleKeydown(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
    const route = getRoute();
    if (route[0] !== "practice" || route[1] !== "session") return;
    const session = state.practice;
    if (!session || session.finished) return;
    const q = BY_ID.get(session.ids[session.idx]);
    if (!q) return;
    if (!session.submitted && /^[a-dA-D]$/.test(event.key)) {
      const key = event.key.toUpperCase();
      if (!q.options.some((option) => option.key === key)) return;
      event.preventDefault();
      if (q.type === "multiple") {
        const set = new Set((session.selected || "").split("").filter(Boolean));
        if (set.has(key)) set.delete(key);
        else set.add(key);
        session.selected = [...set].sort().join("");
      } else {
        session.selected = key;
      }
      saveState();
      renderApp(true);
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      if (!session.submitted && session.selected) {
        document.querySelector('[data-action="submit-answer"]')?.click();
      } else if (session.submitted) {
        document.querySelector('[data-action="next-question"]')?.click();
      }
    }
  }

  document.addEventListener("click", handleClick);
  document.addEventListener("input", handleInput);
  document.addEventListener("change", handleChange);
  document.addEventListener("keydown", handleKeydown);
  window.addEventListener("hashchange", () => renderApp(false));
  window.addEventListener("error", (event) => {
    if (location.protocol.startsWith("http")) console.error("C 冲刺舱运行错误", event.error || event.message);
  });

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  if (!location.hash) history.replaceState(null, "", "#/dashboard");
  renderApp(false);
})();
