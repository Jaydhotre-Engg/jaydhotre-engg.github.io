(() => {
  "use strict";

  const CONFIG = {
    githubUsername: "Jaydhotre-Engg",
    email: "jaydhotre125@gmail.com",
    showPhone: true,
    phone: "+91 8766981900",
    linkedin: "https://www.linkedin.com/in/jay-dhotre-357b33329",
    github: "https://github.com/Jaydhotre-Engg"
  };

  const PROJECTS = [
    {
      id: "securevault",
      category: "blockchain",
      badge: "Blockchain · Full-Stack",
      badgeClass: "coral",
      title: "SecureVault 2.0",
      subtitle: "Verifiable digital evidence management system",
      summary: "End-to-end chain-of-custody platform combining Fernet encryption, SHA-256 integrity hashing, Pinata/IPFS decentralized storage, and an Ethereum Sepolia Solidity smart contract (EvidenceRegistry.sol).",
      stack: ["React 18", "TypeScript 5", "Tailwind CSS 3", "FastAPI", "SQLite", "Solidity", "IPFS / Pinata"],
      highlights: [
        "Hashes and encrypts uploaded digital artifacts client/backend side before anchoring proofs on Ethereum Sepolia.",
        "Separates encrypted payload storage (Pinata/IPFS) from tamper-evident on-chain registry metadata.",
        "Paired with an IEEE-format conference manuscript draft and UML architecture diagrams."
      ],
      repoUrl: CONFIG.github,
      repoLabel: "Explore on GitHub"
    },
    {
      id: "ai-notes",
      category: "rag",
      badge: "Local RAG · LLM",
      badgeClass: "violet",
      title: "AI Notes Assistant",
      subtitle: "Private local document question-answering tool",
      summary: "Retrieval-augmented generation workflow that indexes lecture PDFs and personal notes inside ChromaDB and answers grounded queries locally via Ollama.",
      stack: ["Python", "Streamlit", "ChromaDB", "Ollama", "RAG"],
      highlights: [
        "Runs fully offline using local embeddings and Ollama models—zero third-party document exposure.",
        "Chunking + vector similarity search pipeline inside ChromaDB for course exam revision and paper reading.",
        "Lightweight Streamlit UI focused on fast upload, query, and snippet inspection."
      ],
      repoUrl: CONFIG.github,
      repoLabel: "Explore on GitHub"
    },
    {
      id: "emotion-cv",
      category: "ai-cv",
      badge: "Computer Vision",
      badgeClass: "teal",
      title: "Real-Time Face Emotion Recognition System",
      subtitle: "Landmark-driven facial expression inference",
      summary: "Low-latency computer vision pipeline using OpenCV and MediaPipe to capture webcam frames, track facial landmarks, and classify expressions in real time.",
      stack: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
      highlights: [
        "Lightweight landmark extraction suitable for standard CPU laptops without GPU bottlenecks.",
        "Visualizes real-time expression state overlays for human-computer interaction experiments."
      ],
      repoUrl: CONFIG.github,
      repoLabel: "Explore on GitHub"
    },
    {
      id: "obstacle-glasses",
      category: "ai-cv",
      badge: "Assistive AI · IoT",
      badgeClass: "amber",
      title: "Obstacle Detecting Glasses",
      subtitle: "Wearable assistive perception prototype",
      summary: "Companion hardware-software concept tied to my published research on adaptive multi-sensor fusion and context-aware feedback for visually impaired navigation.",
      stack: ["IoT Sensors", "Multi-Sensor Fusion", "Python", "Context-Aware Feedback"],
      highlights: [
        "Explores combining distance sensing with adaptive user feedback to reduce cognitive overload.",
        "Directly informed the IJCRT / ICICCT 2026 research paper on visually impaired navigation."
      ],
      repoUrl: CONFIG.github,
      repoLabel: "Explore on GitHub"
    },
    {
      id: "student-tracker",
      category: "fullstack",
      badge: "Full-Stack Web",
      badgeClass: "violet",
      title: "Student Performance Tracker",
      subtitle: "Role-based academic portal (Apr–May 2026)",
      summary: "Multi-role web application featuring dedicated student, teacher, and parent portals backed by Python and MongoDB.",
      stack: ["HTML", "CSS", "Python", "MongoDB"],
      highlights: [
        "Separates dashboards and data views across student, teacher, and parent workflows.",
        "Uses MongoDB document collections for flexible attendance and performance tracking."
      ],
      repoUrl: CONFIG.github,
      repoLabel: "Explore on GitHub"
    },
    {
      id: "mapreduce-logs",
      category: "cloud",
      badge: "Cloud Architecture",
      badgeClass: "teal",
      title: "Cloud MapReduce Log Analytics Engine",
      subtitle: "Distributed log processing mini-project (Nov 2026)",
      summary: "Architectural design and prototype study investigating MapReduce batch aggregation patterns for high-volume server and application logs.",
      stack: ["MapReduce", "Cloud Computing", "Log Analytics", "Distributed Systems"],
      highlights: [
        "Models map/shuffle/reduce stages for summarizing error distributions and latency spikes.",
        "Compares partitioning strategies for predictable throughput under bursty log volume."
      ],
      repoUrl: CONFIG.github,
      repoLabel: "Explore on GitHub"
    },
    {
      id: "ai-supervisor",
      category: "rag",
      badge: "Backend · AI Systems",
      badgeClass: "coral",
      title: "AI Supervisor Exam-Proctoring Backend",
      subtitle: "FastAPI + SQLite exploration (Nov 2026)",
      summary: "Backend API exploration for structured exam-session logging, rule-based event ingestion, and lightweight monitoring storage.",
      stack: ["FastAPI", "SQLite", "Python", "Uvicorn"],
      highlights: [
        "REST endpoints structured around session lifecycle events and timestamped anomaly records.",
        "Designed for simple local development and reproducible SQLite persistence."
      ],
      repoUrl: CONFIG.github,
      repoLabel: "Explore on GitHub"
    }
  ];

  const TIMELINE_DATA = {
    experience: [
      {
        color: "teal",
        date: "Jan 2026 – Mar 2026",
        title: "AI-ML Virtual Internship",
        org: "EduSkills Foundation (AICTE-aligned cohort)",
        body: "Worked with TensorFlow, neural networks, object detection, image classification, product image search, and predictive model evaluation."
      },
      {
        color: "coral",
        date: "Jan 2026 – Feb 2026",
        title: "Data Science with AI & ML Intern",
        org: "SANYU Infotech Pvt. Ltd., Pune",
        body: "Executed data preprocessing, feature engineering, model development, and analytical evaluation across structured datasets."
      },
      {
        color: "violet",
        date: "2025 – 2026",
        title: "Technical Intern",
        org: "StepUP Solutions PVT",
        body: "Completed technical assignments and hands-on full-stack implementation training alongside undergraduate coursework."
      },
      {
        color: "amber",
        date: "Prior Cohort",
        title: "Remote Technical Intern — Power BI & Full-Stack",
        org: "Cognifyz Technologies",
        body: "Participated in remote technical internship tracks focused on Power BI dashboards and full-stack web development."
      }
    ],
    education: [
      {
        color: "coral",
        date: "2023 – May/June 2027",
        title: "B.E. in Computer Engineering · SGPA 9.48/10",
        org: "Anantrao Pawar College of Engineering & Research (SPPU), Pune",
        body: "Top 10% academic standing. Focused on AI, ML, Deep Learning, Computer Vision, Data Science, Intelligent Systems, and Multimodal AI. Active in IEEE/LaTeX research drafting."
      },
      {
        color: "violet",
        date: "Oct 2026 · ICICCT 2026",
        title: "Published & Presented Research Paper",
        org: "IJCRT & Fourth International Conference on Innovative Computing and Cutting-edge Technologies",
        body: "“Adaptive Multi-Sensor Fusion with Context-Aware Feedback for Visually Impaired Navigation.” Also presented at ICNIEE 2026 (Ajeenkya DY Patil School of Engineering, Pune, Apr 2026)."
      },
      {
        color: "teal",
        date: "Accepted Papers",
        title: "ICAMC, ICICV & DACS-2026 (NIT Rourkela)",
        org: "Peer-reviewed conference submissions via Microsoft CMT",
        body: "Received paper acceptances across AI/ML/Cybersecurity, Computational Intelligence & Computer Vision, and Data Analytics & Cyber Security tracks."
      }
    ],
    milestones: [
      {
        color: "amber",
        date: "Dec 6, 2026",
        title: "Sat for JLPT N5 Examination",
        org: "Japanese-Language Proficiency Test",
        body: "Studies kanji, vocabulary, grammar, and reading daily with Genki, Duolingo, Anki, and Japanese-language books."
      },
      {
        color: "coral",
        date: "Jul 2026",
        title: "MSME Idea Hackathon 6.0",
        org: "Indira College of Engineering and Management, Pune",
        body: "Participated in applied innovation pitching and engineering ideation."
      },
      {
        color: "violet",
        date: "Mar 2026",
        title: "GenAI Hackathon · SparkTech PosterNova · NAV-उन्मेष 2026",
        org: "IT Symposium 2K26 · APCOER · DES Pune University",
        body: "Competed across generative AI hackathons, poster presentations, and regional technical fest tracks."
      },
      {
        color: "teal",
        date: "Certifications",
        title: "AI Agents using RAG & LangChain (Coursera) & Core CS",
        org: "Continuous learning",
        body: "Includes certifications in AI Agents using RAG and LangChain, Cybersecurity, AI Master Class, and Data Structures & Algorithms."
      }
    ]
  };

  const JP_CARDS = [
    { jp: "こんにちは", romaji: "konnichiwa", meaning: "Hello / Good afternoon" },
    { jp: "おはよう", romaji: "ohayou", meaning: "Good morning" },
    { jp: "ありがとう", romaji: "arigatou", meaning: "Thank you" },
    { jp: "がんばって", romaji: "ganbatte", meaning: "Do your best!" },
    { jp: "べんきょう", romaji: "benkyou", meaning: "Study / learning" }
  ];

  const DISTANCES = {
    tokyo: { label: "Tokyo, JP", km: 6750, mi: 4195 },
    beijing: { label: "Beijing, CN", km: 4725, mi: 2936 },
    paris: { label: "Paris, FR", km: 7240, mi: 4499 },
    london: { label: "London, UK", km: 7335, mi: 4558 },
    sf: { label: "San Francisco, US", km: 13720, mi: 8525 }
  };

  const RIG_LOGS = [
    "Ollama + ChromaDB ready · local RAG warm",
    "OpenCV + MediaPipe · 30fps landmark stream",
    "Sepolia RPC · watching EvidenceRegistry.sol",
    "pdflatex IEEEtran · 0 errors, crisp PDF"
  ];

  const BIBTEX = `@article{dhotre2026multisensor,
  title   = {Adaptive Multi-Sensor Fusion with Context-Aware Feedback for Visually Impaired Navigation},
  author  = {Dhotre, Jay Prabhakar},
  journal = {International Journal of Creative Research Thoughts (IJCRT)},
  year    = {2026},
  month   = {October},
  note    = {Also presented at ICICCT 2026. Add volume/issue/DOI after final indexing.}
}`;

  const PAD_NOTES = [
    { key: "Q", label: "Kick", kind: "kick" },
    { key: "W", label: "Hat", kind: "hat" },
    { key: "E", label: "Snare", kind: "snare" },
    { key: "R", label: "Bell", kind: "bell" }
  ];

  const LANG_COLORS = {
    Python: "#3572A5",
    TypeScript: "#3178c6",
    JavaScript: "#f1e05a",
    HTML: "#e34c26",
    CSS: "#563d7c",
    "C++": "#f34b7d",
    Java: "#b07219",
    Jupyter: "#DA5B0B",
    Solidity: "#AA6746",
    TeX: "#3D6117"
  };

  // State
  let soundOn = localStorage.getItem("jd_sound") !== "off";
  let dark = localStorage.getItem("jd_theme") === "dark" ||
    (!localStorage.getItem("jd_theme") && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  let metricUnits = true;
  let rigOn = false;
  let rigIdx = 0;
  let jpIdx = 0;
  let petCount = Number(localStorage.getItem("jd_pets") || "0");
  let activeCategory = "all";
  let searchQuery = "";
  let activeTab = "experience";
  let audioCtx = null;

  // Helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2300);
  }

  function burstSparks(originEl, symbols = ["✨", "◆", "●"]) {
    if (!originEl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ["#ff4d6d", "#5b4bfa", "#0d9488", "#f59e0b"];
    for (let i = 0; i < 6; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      s.textContent = symbols[i % symbols.length];
      s.style.left = `${cx}px`;
      s.style.top = `${cy}px`;
      s.style.color = colors[i % colors.length];
      const angle = (Math.PI * 2 * i) / 6 + (Math.random() - 0.5) * 0.4;
      const dist = 34 + Math.random() * 28;
      s.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      s.style.setProperty("--dy", `${Math.sin(angle) * dist - 14}px`);
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 780);
    }
  }

  function getAudio() {
    if (!soundOn) return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playSynth(kind) {
    const ctx = getAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (kind === "kick") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.16);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
    } else if (kind === "hat" || kind === "snare") {
      const len = ctx.sampleRate * (kind === "hat" ? 0.06 : 0.12);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = kind === "hat" ? "highpass" : "bandpass";
      filter.frequency.value = kind === "hat" ? 6500 : 1800;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(kind === "hat" ? 0.1 : 0.16, now);
      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start(now);
    } else if (kind === "bell") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(659.25, now);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.44);
    } else if (kind === "purr") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.linearRampToValueAtTime(320, now + 0.08);
      osc.frequency.linearRampToValueAtTime(260, now + 0.18);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.23);
    } else {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.05);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    }
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${label}`);
      playSynth("click");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`Copied ${label}`);
    }
  }

  // Theme & Sound
  function applyTheme() {
    document.documentElement.classList.toggle("dark", dark);
    const btn = $("#themeToggle");
    if (btn) {
      btn.setAttribute("aria-pressed", String(dark));
      btn.textContent = dark ? "☀️ Light" : "🌙 Dark";
    }
  }

  function applySound() {
    const btn = $("#soundToggle");
    if (btn) {
      btn.setAttribute("aria-pressed", String(soundOn));
      btn.textContent = soundOn ? "🔊 Sound" : "🔇 Muted";
    }
  }

  // Render Projects
  function renderProjects() {
    const grid = $("#projectsGrid");
    if (!grid) return;
    const q = searchQuery.trim().toLowerCase();
    const list = PROJECTS.filter((p) => {
      const catOk = activeCategory === "all" || p.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return `${p.title} ${p.subtitle} ${p.summary} ${p.stack.join(" ")}`.toLowerCase().includes(q);
    });

    if (list.length === 0) {
      grid.innerHTML = `<div class="card" style="padding:1.5rem;grid-column:1/-1;text-align:center;color:var(--ink-muted)">No projects match “${escapeHtml(q)}”. Try clearing your filter.</div>`;
      return;
    }

    grid.innerHTML = list.map((p) => `
      <article class="card interactive project-card">
        <div>
          <span class="badge ${p.badgeClass}">${escapeHtml(p.badge)}</span>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.summary)}</p>
          <div class="tag-row" style="margin-top:0.85rem">
            ${p.stack.slice(0, 5).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
        <div class="project-footer">
          <button type="button" class="btn btn-ghost" style="padding:0.42rem 0.8rem;font-size:0.8rem" data-open-project="${p.id}">
            Architecture &amp; Details
          </button>
          <a class="link-inline" href="${p.repoUrl}" target="_blank" rel="noreferrer">
            ${escapeHtml(p.repoLabel)} ↗
          </a>
        </div>
      </article>
    `).join("");

    $$("[data-open-project]", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const proj = PROJECTS.find((x) => x.id === btn.dataset.openProject);
        if (proj) openProjectModal(proj);
      });
    });
  }

  function renderTimeline() {
    const wrap = $("#timelineWrap");
    if (!wrap) return;
    const rows = TIMELINE_DATA[activeTab] || [];
    wrap.innerHTML = rows.map((r) => `
      <article class="card timeline-item ${r.color}">
        <div class="timeline-top">
          <h3>${escapeHtml(r.title)}</h3>
          <span class="timeline-date">${escapeHtml(r.date)}</span>
        </div>
        <div class="timeline-org">${escapeHtml(r.org)}</div>
        <p>${escapeHtml(r.body)}</p>
      </article>
    `).join("");
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  // Modals
  function openProjectModal(p) {
    const backdrop = $("#projectModalBackdrop");
    $("#projectModalBadge").textContent = p.badge;
    $("#projectModalBadge").className = `badge ${p.badgeClass}`;
    $("#projectModalTitle").textContent = p.title;
    $("#projectModalSubtitle").textContent = p.subtitle;
    $("#projectModalSummary").textContent = p.summary;
    $("#projectModalHighlights").innerHTML = p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
    $("#projectModalStack").innerHTML = p.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
    $("#projectModalLink").href = p.repoUrl;
    backdrop.classList.add("open");
    playSynth("click");
  }

  function closeModals() {
    $$(".modal-backdrop").forEach((m) => m.classList.remove("open"));
    document.body.classList.remove("printing-cv");
  }

  // Live GitHub Repo Loader (uses GitHub's public REST API directly in visitor's browser)
  async function loadGitHubRepos() {
    const grid = $("#githubGrid");
    const status = $("#githubStatus");
    const countBadge = $("#repoCountBadge");
    if (!grid) return;
    try {
      const res = await fetch(`https://api.github.com/users/${CONFIG.githubUsername}/repos?sort=updated&per_page=9`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const repos = await res.json();
      const nonFork = repos.filter((r) => !r.fork).slice(0, 6);
      const shown = nonFork.length ? nonFork : repos.slice(0, 6);
      if (!shown.length) {
        status.textContent = "Connected to GitHub — no public repositories listed yet.";
        grid.innerHTML = "";
        return;
      }
      if (countBadge) countBadge.textContent = `${repos.length}+ repos`;
      status.textContent = `Live feed from @${CONFIG.githubUsername} (most recently updated).`;
      grid.innerHTML = shown.map((r) => {
        const lang = r.language || "Code";
        const color = LANG_COLORS[lang] || "#5b4bfa";
        const updated = r.updated_at ? new Date(r.updated_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" }) : "";
        return `
          <a class="gh-repo" href="${escapeHtml(r.html_url)}" target="_blank" rel="noreferrer">
            <div>
              <div class="gh-repo-name">${escapeHtml(r.name)} ↗</div>
              <p class="gh-repo-desc">${escapeHtml(r.description || "Repository on GitHub.")}</p>
            </div>
            <div class="gh-repo-meta">
              <span><span class="lang-dot" style="background:${color}"></span>${escapeHtml(lang)}</span>
              <span>★ ${Number(r.stargazers_count || 0)} · ${escapeHtml(updated)}</span>
            </div>
          </a>
        `;
      }).join("");
    } catch {
      status.innerHTML = `Live GitHub preview is temporarily unavailable (offline or API rate limit). Visit <a class="link-inline" href="${CONFIG.github}" target="_blank" rel="noreferrer">github.com/${CONFIG.githubUsername} ↗</a> directly.`;
      grid.innerHTML = "";
    }
  }

  // Distance calculator UI
  function updateDistance() {
    const sel = $("#destSelect");
    const out = $("#distanceReadout");
    if (!sel || !out) return;
    const item = DISTANCES[sel.value] || DISTANCES.tokyo;
    out.textContent = metricUnits
      ? `~${item.km.toLocaleString()} km`
      : `~${item.mi.toLocaleString()} mi`;
  }

  function updateJpCard() {
    const c = JP_CARDS[jpIdx % JP_CARDS.length];
    $("#jpWord").textContent = c.jp;
    $("#jpRomaji").textContent = c.romaji;
    $("#jpMeaning").textContent = c.meaning;
  }

  // Bind events
  function init() {
    applyTheme();
    applySound();
    renderProjects();
    renderTimeline();
    updateDistance();
    updateJpCard();
    loadGitHubRepos();

    $("#catCount").textContent = petCount > 0 ? `Purred ${petCount}×` : "Pet the Lab Cat";
    if (!CONFIG.showPhone) {
      const pRow = $("#phoneRow");
      if (pRow) pRow.style.display = "none";
    }

    $("#themeToggle").addEventListener("click", () => {
      dark = !dark;
      localStorage.setItem("jd_theme", dark ? "dark" : "light");
      applyTheme();
      playSynth("click");
    });

    $("#soundToggle").addEventListener("click", () => {
      soundOn = !soundOn;
      localStorage.setItem("jd_sound", soundOn ? "on" : "off");
      applySound();
      if (soundOn) playSynth("bell");
    });

    $("#menuToggle").addEventListener("click", () => {
      const drawer = $("#mobileDrawer");
      const open = drawer.classList.toggle("open");
      $("#menuToggle").setAttribute("aria-expanded", String(open));
    });
    $$("#mobileDrawer a").forEach((a) => a.addEventListener("click", () => {
      $("#mobileDrawer").classList.remove("open");
      $("#menuToggle").setAttribute("aria-expanded", "false");
    }));

    // Pronunciation
    $("#pronounceBtn").addEventListener("click", (e) => {
      playSynth("click");
      if ("speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance("Jay Prabhakar Dhotre");
        u.rate = 0.94;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
      }
      burstSparks(e.currentTarget, ["♪", "♫", "✨"]);
      showToast("Jay Dhotre (dʒeɪ dɔːtreɪ)");
    });

    // Distance
    $("#destSelect").addEventListener("change", () => {
      updateDistance();
      playSynth("click");
    });
    $("#unitToggle").addEventListener("click", () => {
      metricUnits = !metricUnits;
      $("#unitToggle").textContent = metricUnits ? "mi" : "km";
      updateDistance();
      playSynth("click");
    });

    // Sound pad buttons + keyboard
    const padBtns = $$(".pad-btn");
    padBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        playSynth(btn.dataset.kind);
        btn.classList.add("active");
        $("#padLast").textContent = `Triggered: ${btn.dataset.label}`;
        setTimeout(() => btn.classList.remove("active"), 130);
      });
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModals();
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
      const match = PAD_NOTES.find((n) => n.key.toLowerCase() === e.key.toLowerCase());
      if (match) {
        playSynth(match.kind);
        const btn = $(`.pad-btn[data-kind="${match.kind}"]`);
        if (btn) {
          btn.classList.add("active");
          $("#padLast").textContent = `Triggered: ${match.label}`;
          setTimeout(() => btn.classList.remove("active"), 130);
        }
      }
    });

    // Lab rig toggle
    $("#rigToggle").addEventListener("click", () => {
      rigOn = !rigOn;
      const box = $("#rigBox");
      box.classList.toggle("on", rigOn);
      if (rigOn) {
        $("#rigStatus").textContent = RIG_LOGS[rigIdx % RIG_LOGS.length];
        rigIdx++;
        $("#rigToggle").textContent = "Power Off Rig";
        playSynth("bell");
      } else {
        $("#rigStatus").textContent = "Standby · drafting LaTeX paper...";
        $("#rigToggle").textContent = "Power On Rig";
        playSynth("click");
      }
    });

    // Pet the Lab Cat
    $("#catBtn").addEventListener("click", (e) => {
      petCount += 1;
      localStorage.setItem("jd_pets", String(petCount));
      $("#catCount").textContent = `Purred ${petCount}×`;
      e.currentTarget.classList.remove("purring");
      void e.currentTarget.offsetWidth;
      e.currentTarget.classList.add("purring");
      playSynth("purr");
      burstSparks(e.currentTarget, ["♥", "✨", "🐾"]);
    });

    // Japanese card
    $("#jpNextBtn").addEventListener("click", () => {
      jpIdx += 1;
      updateJpCard();
      playSynth("click");
    });

    // BibTeX toggle + copy
    $("#toggleBibtex").addEventListener("click", () => {
      const box = $("#bibtexDrawer");
      const open = box.classList.toggle("open");
      $("#toggleBibtex").textContent = open ? "Hide BibTeX" : "View BibTeX";
      playSynth("click");
    });
    $("#copyBibtex").addEventListener("click", () => copyText(BIBTEX, "BibTeX citation"));
    $("#bibtexCode").textContent = BIBTEX;

    // CV modal
    $("#openCvBtn").addEventListener("click", () => {
      $("#cvModalBackdrop").classList.add("open");
      playSynth("click");
    });
    $("#printCvBtn").addEventListener("click", () => {
      document.body.classList.add("printing-cv");
      window.print();
      setTimeout(() => document.body.classList.remove("printing-cv"), 400);
    });

    // Project filters
    $$(".pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeCategory = pill.dataset.cat;
        $$(".pill").forEach((p) => p.classList.toggle("active", p === pill));
        renderProjects();
        playSynth("click");
      });
    });
    $("#projectSearch").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProjects();
    });

    // Timeline tabs
    $$(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        $$(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderTimeline();
        playSynth("click");
      });
    });

    // Copy buttons
    $("#copyEmailHero").addEventListener("click", (e) => {
      copyText(CONFIG.email, CONFIG.email);
      burstSparks(e.currentTarget, ["✉", "✓"]);
    });
    $("#copyEmailBtn").addEventListener("click", () => copyText(CONFIG.email, CONFIG.email));
    $("#copyPhoneBtn").addEventListener("click", () => copyText(CONFIG.phone, "phone number"));

    // Close modals
    $$("[data-close-modal]").forEach((btn) => btn.addEventListener("click", closeModals));
    $$(".modal-backdrop").forEach((bd) => bd.addEventListener("click", (e) => {
      if (e.target === bd) closeModals();
    }));

    // Contact mailto / copy builder
    function buildMessage() {
      const name = $("#cName").value.trim() || "Visitor";
      const topic = $("#cTopic").value;
      const msg = $("#cMessage").value.trim();
      const subject = `[Portfolio] ${topic} — from ${name}`;
      const lines = [
        "Hi Jay,",
        "",
        msg || "I came across your portfolio and would love to connect.",
        "",
        "Best,",
        name
      ];
      const body = lines.join("\n");
      return { subject, body, plain: `Subject: ${subject}\n\n${body}` };
    }

    $("#contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if ($("#humanTrap").checked) {
        showToast("Bot check tripped — please uncheck the box!");
        return;
      }
      const { subject, body } = buildMessage();
      playSynth("bell");
      burstSparks(e.submitter || $("#contactForm"), ["✨", "✉"]);
      window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast("Opening your email app...");
    });

    $("#copyDraftBtn").addEventListener("click", () => {
      const { plain } = buildMessage();
      copyText(plain, "message draft");
    });

    // Footer year
    $("#year").textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", init);
})();
