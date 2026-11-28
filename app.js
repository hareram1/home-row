(() => {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const esc = (c) => String(c).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const WORDS = {
    easy: (
      "the be to of and a in that have it for not on with he as you do at this but his by from they we say her she or an will my one all would there their what so up out if about who get which go me when make can like time no just him know take people into year your good some could them see other than then now look only come its over think also back after use two how our work first well way even new want because any these give day most us"
    ).split(" "),
    hard: (
      "architecture algorithm bandwidth encryption vulnerability authentication framework synchronize experience particular necessary environment development comfortable knowledge throughout restaurant communicate temperature government responsibility opportunity challenge difficulty exercise beautiful absolutely mysterious extraordinary imagination adventure discipline concentrate rhythm perspective procedure consequence independent laboratory magnificent neighborhood parallel quarantine schedule technique unnecessary vocabulary wholesome yesterday"
    ).split(" ")
  };

  const QUOTES = [
    "The quick brown fox jumps over the lazy dog.",
    "Practice a little every day and the speed will follow.",
    "Keep your eyes on the screen and let your fingers find the keys.",
    "Slow is smooth, and smooth is fast.",
    "A good habit is built one small step at a time.",
    "Don't rush, because mistakes cost more time than careful typing.",
    "Rest your fingers on the home row and reach out from there.",
    "Every expert was once a beginner who kept going.",
    "Clear rhythm beats sudden bursts of speed.",
    "It's fine to be slow today, as long as you're better tomorrow.",
    "Precision comes first; velocity is simply precision practiced until effortless.",
    "Touch typing frees your mind to focus on thoughts rather than keys."
  ];

  const CODE = [
    "const sum = (a, b) => a + b;",
    "for (let i = 0; i < 10; i++) {",
    "if (user.age >= 18) { grant(); }",
    "let total = items.length * 2;",
    "const name = user.name ?? 'guest';",
    "function add(x, y) { return x + y; }",
    "while (count > 0) { count--; }",
    "console.log('Done: ' + total);",
    "import { useState } from 'react';",
    "const ok = a === b && c !== d;",
    "const sq = [1, 2, 3].map(n => n * n);",
    "document.querySelector('#app');",
    "if (!ready) return null;",
    "export default async function load() {"
  ];

  const LESSONS = [
    {
      id: "l1",
      num: "Lesson 1",
      name: "Home Row Anchors",
      keys: "a s d f j k l ;",
      desc: "Anchor all eight fingers on the home row and build steady rhythm.",
      chars: "asdfjkl;",
      targetWpm: 22,
      words: ["as", "sad", "lad", "fall", "ask", "dad", "all", "salad", "flask", "lass", "jak", "fad", "add", "shall", "jask"]
    },
    {
      id: "l2",
      num: "Lesson 2",
      name: "Index Finger Reach",
      keys: "g h + home row",
      desc: "Stretch your left and right index fingers inward for G and H.",
      chars: "asdfghjkl;",
      targetWpm: 26,
      words: ["had", "has", "half", "glad", "flash", "dash", "flag", "hash", "glass", "shall", "laugh", "gash", "hall", "lash", "hag"]
    },
    {
      id: "l3",
      num: "Lesson 3",
      name: "Top Row Flow",
      keys: "q w e r t y u i o p",
      desc: "Reach upward cleanly from the home row without lifting your wrists.",
      chars: "qwertyuiopasdfghjkl",
      targetWpm: 30,
      words: ["quiet", "power", "write", "their", "water", "light", "other", "start", "earth", "point", "float", "trail", "super", "daily", "story"]
    },
    {
      id: "l4",
      num: "Lesson 4",
      name: "Bottom Row Reach",
      keys: "z x c v b n m , . /",
      desc: "Curl downward smoothly for bottom-row letters and common punctuation.",
      chars: "zxcvbnm,./asdfghjkl",
      targetWpm: 32,
      words: ["calm", "mind", "move", "back", "next", "zero", "climb", "voice", "mixed", "cabin", "exact", "amber", "blank", "focus", "civic"]
    },
    {
      id: "l5",
      num: "Lesson 5",
      name: "Capitals & Shift",
      keys: "Shift + A-Z",
      desc: "Use the opposite Shift key to capitalize cleanly without breaking flow.",
      chars: "AaSsDdFfJjKkLl",
      targetWpm: 34,
      words: ["Home", "Row", "Friday", "London", "Tokyo", "March", "Alice", "David", "North", "South", "Spring", "River", "Summit", "Beacon", "Craft"]
    },
    {
      id: "l6",
      num: "Lesson 6",
      name: "Numbers Row",
      keys: "1 2 3 4 5 6 7 8 9 0",
      desc: "Master the top number row stretch while keeping your eyes on the text.",
      chars: "1234567890",
      targetWpm: 28,
      words: ["104", "250", "389", "412", "506", "678", "731", "845", "920", "1998", "2026", "404", "8080", "100%", "50/50"]
    },
    {
      id: "l7",
      num: "Lesson 7",
      name: "Symbols & Brackets",
      keys: "( ) { } [ ] = + - ;",
      desc: "Essential punctuation and bracket pairs for clean coding and writing.",
      chars: "(){}[]=+=-;",
      targetWpm: 25,
      words: ["(a+b)", "[0..9]", "{ok:1}", "x=10;", "fn()", "a!==b", "i+=2;", "map()", "id='x'", "v2.4", "10-3", "(x,y)", "sum=0", "arr[i]"]
    },
    {
      id: "l8",
      num: "Lesson 8",
      name: "Speed Bigrams",
      keys: "th he in er an re on",
      desc: "Drill the highest-frequency English letter pairs to unlock fluid speed.",
      chars: "abcdefghijklmnopqrstuvwxyz",
      targetWpm: 45,
      words: ["there", "other", "think", "where", "under", "never", "great", "first", "after", "world", "point", "every", "thing", "enter", "order"]
    },
    {
      id: "l9",
      num: "Lesson 9",
      name: "Coding Syntax",
      keys: "=> {} [] === ?? ()",
      desc: "Practice modern JavaScript operators, brackets, and arrow syntax fluently.",
      chars: "=>{}[]()?:",
      targetWpm: 28,
      words: ["() =>", "{ id }", "a === b", "x ?? 0", "arr[i]", "fn(x)", "let i=0;", "map(n)", "if(!ok)", "=> null;", "{...res}", "a !== b"]
    },
    {
      id: "l10",
      num: "Lesson 10",
      name: "Rhythm & Endurance",
      keys: "Full keyboard flow",
      desc: "Maintain steady accuracy and posture across longer multi-syllable words.",
      chars: "abcdefghijklmnopqrstuvwxyz",
      targetWpm: 50,
      words: ["architecture", "synchronize", "discipline", "perspective", "environment", "comfortable", "experience", "concentrate", "imagination", "development", "framework", "rhythm"]
    }
  ];

  const SH = {
    "!": "1", "@": "2", "#": "3", "$": "4", "%": "5", "^": "6", "&": "7", "*": "8", "(": "9", ")": "0",
    "_": "-", "+": "=", "{": "[", "}": "]", ":": ";", "\"": "'", "<": ",", ">": ".", "?": "/", "~": "`"
  };

  const LAYOUTS = {
    qwerty: [
      ["`1234567890-=".split(""), [0, 0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 7, 7]],
      ["qwertyuiop[]".split(""), [0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 7, 7]],
      ["asdfghjkl;'".split(""), [0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 7]],
      [["shift", "z", "x", "c", "v", "b", "n", "m", ",", ".", "/"], [0, 0, 1, 2, 3, 3, 4, 4, 5, 6, 7]],
      [["space"], [8]]
    ],
    dvorak: [
      ["`1234567890[]".split(""), [0, 0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 7, 7]],
      ["',.pyfgcrl/=".split(""), [0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 7, 7]],
      ["aoeuidhtns-".split(""), [0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 7]],
      [["shift", ";", "q", "j", "k", "x", "b", "m", "w", "v", "z"], [0, 0, 1, 2, 3, 3, 4, 4, 5, 6, 7]],
      [["space"], [8]]
    ],
    colemak: [
      ["`1234567890-=".split(""), [0, 0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 7, 7]],
      ["qwfpgjluy;[]".split(""), [0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 7, 7]],
      ["arstdhneio'".split(""), [0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 7]],
      [["shift", "z", "x", "c", "v", "b", "k", "m", ",", ".", "/"], [0, 0, 1, 2, 3, 3, 4, 4, 5, 6, 7]],
      [["space"], [8]]
    ]
  };
  const currentRows = () => LAYOUTS[S.layout] || LAYOUTS.qwerty;

  const FN = [
    "left pinky", "left ring finger", "left middle finger", "left index finger",
    "right index finger", "right middle finger", "right ring finger", "right pinky", "thumb"
  ];
  const HUE = [340, 20, 45, 140, 190, 225, 265, 300, 0];
  const THEMES = [
    ["ocean", "Ocean", "#365ef0"],
    ["moss", "Moss", "#2c7a4b"],
    ["paper", "Paper", "#b8532c"],
    ["sakura", "Sakura", "#d64174"],
    ["frost", "Frost", "#0284c7"],
    ["midnight", "Midnight", "#7b9bff"],
    ["plum", "Plum", "#ff8fb8"],
    ["carbon", "Carbon", "#f59e0b"],
    ["aurora", "Aurora", "#2dd4bf"],
    ["neon", "Neon", "#22d3ee"]
  ];
  const MODES = [
    ["easy", "Common"],
    ["hard", "Long words"],
    ["sent", "Quotes"],
    ["code", "Code"],
    ["num", "Numbers"],
    ["drill", "Weak keys"],
    ["daily", "Daily"],
    ["custom", "Custom"],
    ["zen", "Zen"]
  ];

  const DEFAULT_CUSTOM = "Typing smoothly is about rhythm, posture, and trusting muscle memory rather than rushing every keystroke.";

  const ls = (k, d) => {
    try {
      const raw = localStorage.getItem(k);
      return raw ? JSON.parse(raw) : d;
    } catch {
      return d;
    }
  };
  const lsSet = (k, v) => {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  };

  let S = {
    theme: matchMedia("(prefers-color-scheme:dark)").matches ? "midnight" : "ocean",
    mode: "easy",
    unit: "time", // "time" | "words"
    time: 30,
    wordsCount: 25,
    soundProfile: "soft", // "off" | "soft" | "mech" | "typewriter"
    soundVol: 1, // 0.5 | 1 | 1.7
    layout: "qwerty", // "qwerty" | "dvorak" | "colemak"
    paceWpm: 0, // 0 | 40 | 60 | 80 | 100
    kb: true,
    strict: false,
    punct: false,
    caretStyle: "line", // "line" | "block" | "underline"
    textSize: "normal", // "compact" | "normal" | "large"
    fontFamily: "mono", // "mono" | "serif" | "sans"
    dailyGoal: 5,
    dimUi: true,
    liveWpm: true,
    showGhost: true,
    highlightWord: true,
    streakPitch: false,
    showLegend: true,
    cust: "",
    custLoop: false
  };
  try {
    const saved = JSON.parse(localStorage.getItem("homerow-s") || "{}");
    if (typeof saved.sound === "boolean" && !saved.soundProfile) {
      saved.soundProfile = saved.sound ? "soft" : "off";
    }
    Object.assign(S, saved);
  } catch {}
  const save = () => lsSet("homerow-s", S);

  // Typing session state
  let text = "", spans = [], idx = 0, okc = 0, total = 0, good = 0;
  let started = false, done = false, paused = false;
  let t0 = 0, pauseStart = 0, pausedMs = 0, timer = null;
  let lastS = 0, samples = [], rawSamples = [], errs = [], miss = {};
  let streak = 0, bestStreak = 0, prevNext = [], prevWordHi = [];
  let activeLesson = null;
  let practiceWordsOverride = null;
  let currentWordErr = false;
  let missedWords = new Set();
  let pbWpmForRun = 0;

  const wordsEl = $("#words");
  const caret = document.createElement("div");
  caret.id = "caret";
  const ghostCaret = document.createElement("div");
  ghostCaret.id = "ghostCaret";
  ghostCaret.hidden = true;
  let keyEls = {};
  let keyF = {};

  // View & Game globals
  let V = "test", G = null, gs = null, raf = 0, gt = null;

  /* ---------- Utilities ---------- */
  const shuffle = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const today = () => new Date().toLocaleDateString("sv");
  const TOT = () => ls("hr-tot", { runs: 0, secs: 0, wsum: 0, asum: 0, days: [], dayCounts: {}, todayDate: "", todayRuns: 0 });

  function dayStreak() {
    const d = TOT().days || [];
    let n = 0, c = new Date();
    if (!d.includes(today())) c.setDate(c.getDate() - 1);
    while (d.includes(c.toLocaleDateString("sv"))) {
      n++;
      c.setDate(c.getDate() - 1);
    }
    return n;
  }

  function todayRunsCount() {
    const t = TOT();
    return t.todayDate === today() ? (t.todayRuns || 0) : 0;
  }

  function logRun(w, a, rawWpm, durationSec, label) {
    const t = TOT();
    const d = today();
    if (!t.dayCounts) t.dayCounts = {};
    if (t.todayDate !== d) {
      t.todayDate = d;
      t.todayRuns = 0;
    }
    if (w != null) {
      t.runs++;
      t.secs += Math.max(1, Math.round(durationSec || 0));
      t.wsum += w;
      t.asum += a;
      t.todayRuns++;
      t.dayCounts[d] = (t.dayCounts[d] || 0) + 1;

      const runs = ls("hr-runs", []);
      runs.push({
        ts: Date.now(),
        mode: label || S.mode,
        wpm: w,
        raw: rawWpm || w,
        acc: a,
        sec: Math.round(durationSec || S.time)
      });
      lsSet("hr-runs", runs.slice(-50));
    }
    if (!t.days.includes(d)) t.days.push(d);
    t.days = t.days.slice(-120);
    lsSet("hr-tot", t);
    nav();
  }

  const weakKeys = () =>
    Object.entries(ls("homerow-weak", {}))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map((e) => e[0])
      .filter((c) => /[a-z]/.test(c));

  /* ---------- Audio Synthesis (100% Offline Web Audio) ---------- */
  let ac = null;
  function getAC() {
    if (!ac) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) ac = new Ctx();
    }
    if (ac && ac.state === "suspended") ac.resume().catch(() => {});
    return ac;
  }

  function beep(ok) {
    if (S.soundProfile === "off") return;
    try {
      const ctx = getAC();
      if (!ctx) return;
      const t = ctx.currentTime;
      const vol = S.soundVol || 1;
      const pent = [1, 1.125, 1.25, 1.5, 1.667, 2];
      const mul = S.streakPitch ? pent[Math.min(5, (streak / 6) | 0)] : 1;
      const g = ctx.createGain();
      g.connect(ctx.destination);

      if (!ok) {
        const o = ctx.createOscillator();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(165, t);
        o.frequency.exponentialRampToValueAtTime(110, t + 0.08);
        g.gain.setValueAtTime(0.06 * vol, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
        o.connect(g);
        o.start(t);
        o.stop(t + 0.09);
        return;
      }

      if (S.soundProfile === "soft") {
        const o = ctx.createOscillator();
        o.type = "triangle";
        o.frequency.setValueAtTime((520 + Math.random() * 25) * mul, t);
        g.gain.setValueAtTime(0.045 * vol, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
        o.connect(g);
        o.start(t);
        o.stop(t + 0.06);
      } else if (S.soundProfile === "mech") {
        const o = ctx.createOscillator();
        o.type = "sine";
        o.frequency.setValueAtTime((210 + Math.random() * 25) * (0.9 + mul * 0.1), t);
        o.frequency.exponentialRampToValueAtTime(85, t + 0.04);
        g.gain.setValueAtTime(0.09 * vol, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
        o.connect(g);
        o.start(t);
        o.stop(t + 0.05);

        const o2 = ctx.createOscillator();
        const g2 = ctx.createGain();
        o2.type = "triangle";
        o2.frequency.setValueAtTime(1750 + Math.random() * 200, t);
        g2.gain.setValueAtTime(0.025 * vol, t);
        g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.018);
        o2.connect(g2);
        g2.connect(ctx.destination);
        o2.start(t);
        o2.stop(t + 0.02);
      } else if (S.soundProfile === "typewriter") {
        const o = ctx.createOscillator();
        o.type = "square";
        o.frequency.setValueAtTime((920 + Math.random() * 120) * (0.9 + mul * 0.1), t);
        o.frequency.exponentialRampToValueAtTime(320, t + 0.028);
        g.gain.setValueAtTime(0.04 * vol, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);
        o.connect(g);
        o.start(t);
        o.stop(t + 0.035);
      }
    } catch {}
  }

  /* ---------- Controls & Preferences ---------- */
  function seg(el, opts, key, onChange) {
    el.innerHTML = "";
    opts.forEach(([v, l]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = l;
      b.className = S[key] === v ? "on" : "";
      b.onclick = () => {
        S[key] = v;
        save();
        b.blur();
        seg(el, opts, key, onChange);
        if (onChange) onChange(v);
      };
      el.append(b);
    });
  }

  function renderModeControls() {
    seg($("#modes"), MODES, "mode", () => {
      activeLesson = null;
      practiceWordsOverride = null;
      reset();
    });
    seg($("#unitSeg"), [["time", "Time"], ["words", "Words"]], "unit", () => {
      renderLengthControls();
      reset();
    });
    renderLengthControls();
  }

  function renderLengthControls() {
    const timesEl = $("#times");
    if (S.unit === "time") {
      seg(timesEl, [[15, "15s"], [30, "30s"], [60, "60s"], [120, "120s"]], "time", () => reset());
    } else {
      seg(timesEl, [[10, "10w"], [25, "25w"], [50, "50w"], [100, "100w"]], "wordsCount", () => reset());
    }
  }

  function toggles() {
    const el = $("#tgs");
    el.innerHTML = "";
    const list = [
      ["kb", "Keyboard", "Show interactive keyboard guide"],
      ["strict", "Strict", "A wrong key must be corrected before advancing"],
      ["punct", "Punctuation", "Include capitalization and punctuation"]
    ];
    list.forEach(([k, l, tip]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "tg";
      b.textContent = l;
      b.title = tip;
      b.setAttribute("aria-pressed", String(S[k]));
      b.onclick = () => {
        S[k] = !S[k];
        save();
        b.blur();
        toggles();
        applyVisualPrefs();
        if (k === "strict" || k === "punct") reset();
      };
      el.append(b);
    });
  }

  function themes() {
    const el = $("#themes");
    el.innerHTML = "";
    document.documentElement.dataset.theme = S.theme;
    THEMES.forEach(([v, l, color]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "sw" + (S.theme === v ? " on" : "");
      b.title = l + " theme";
      b.setAttribute("aria-label", l + " theme");
      b.style.background = color;
      b.onclick = () => {
        S.theme = v;
        save();
        themes();
      };
      el.append(b);
    });
  }

  function applyVisualPrefs() {
    $("#kbWrap").hidden = !S.kb;
    $("#fingerLegend").hidden = !S.showLegend;
    document.body.dataset.size = S.textSize;
    document.body.dataset.font = S.fontFamily;
    document.body.classList.toggle("dim-ui", !!S.dimUi);
    $("#wpmStat").classList.toggle("masked", started && !done && !S.liveWpm);
    caret.classList.remove("style-line", "style-block", "style-underline");
    caret.classList.add("style-" + S.caretStyle);
    if (!S.showGhost || isZen()) ghostCaret.hidden = true;
    if (spans[idx]) mark();
  }

  /* ---------- Build Keyboard ---------- */
  function refreshKbTooltips() {
    const ks = ls("homerow-keystats", {});
    Object.entries(keyEls).forEach(([k, e]) => {
      const fName = FN[keyF[k]] || "finger";
      const st = ks[k];
      if (st && st[0] + st[1] > 0) {
        const accPct = Math.round((st[0] / (st[0] + st[1])) * 100);
        e.title = `${k.toUpperCase()} · ${fName} · ${accPct}% accuracy (${st[0]}/${st[0] + st[1]})`;
      } else {
        e.title = `${k.toUpperCase()} · ${fName}`;
      }
    });
  }

  function buildKeyboard() {
    const kbEl = $("#kb");
    kbEl.innerHTML = "";
    keyEls = {};
    keyF = {};
    currentRows().forEach(([ks, fs], rowIdx) => {
      const d = document.createElement("div");
      d.className = "row";
      ks.forEach((k, i) => {
        const e = document.createElement("div");
        const isHome = rowIdx === 2 && (i === 3 || i === 6);
        e.className = "k" + (k.length > 1 ? " " + k : "") + (isHome ? " home" : "");
        e.textContent = k === "space" ? "space" : k;
        e.style.setProperty("--h", HUE[fs[i]]);
        e.onclick = () => {
          flash(k === "space" ? " " : k, true);
          beep(true);
        };
        keyEls[k] = e;
        keyF[k] = fs[i];
        d.append(e);
      });
      kbEl.append(d);
    });
    refreshKbTooltips();
  }
  buildKeyboard();

  /* ---------- Text Generation ---------- */
  const dress = (s) => {
    let cap = 1;
    return s
      .split(" ")
      .map((w, i, a) => {
        if (!w) return w;
        if (cap || Math.random() < 0.08) w = w[0].toUpperCase() + w.slice(1);
        const q = Math.random();
        const c = i === a.length - 1 || q > 0.88 ? "." : q > 0.78 ? "," : "";
        cap = c === "." ? 1 : 0;
        return w + c;
      })
      .join(" ");
  };

  const isZen = () => !activeLesson && !practiceWordsOverride && S.mode === "zen";
  const isDaily = () => !activeLesson && !practiceWordsOverride && S.mode === "daily";

  function seededRand(seedStr) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return () => {
      h += 0x6d2b79f5;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function dailyText() {
    const rng = seededRand("homerow-" + today());
    const q1 = QUOTES[(rng() * QUOTES.length) | 0];
    let q2 = QUOTES[(rng() * QUOTES.length) | 0];
    if (q2 === q1) q2 = QUOTES[((QUOTES.indexOf(q1) + 1) % QUOTES.length)];
    return q1 + " " + q2;
  }

  function isFiniteRun() {
    if (isZen()) return false;
    if (isDaily()) return true;
    if (activeLesson) return true;
    if (practiceWordsOverride && practiceWordsOverride.length) return true;
    if (S.mode === "custom") return !S.custLoop;
    return S.unit === "words";
  }

  function genWordsFromList(list, count) {
    const o = [];
    let p = "", w;
    for (let i = 0; i < count; i++) {
      do {
        w = list[(Math.random() * list.length) | 0];
      } while (w === p && list.length > 1);
      o.push(w);
      p = w;
    }
    return o.join(" ");
  }

  function gen() {
    if (practiceWordsOverride && practiceWordsOverride.length) {
      return genWordsFromList(practiceWordsOverride, Math.max(20, practiceWordsOverride.length * 3));
    }
    if (activeLesson) {
      const count = S.unit === "words" ? S.wordsCount : 30;
      return genWordsFromList(activeLesson.words, count);
    }

    const count = S.unit === "words" ? S.wordsCount : 40;
    const raw = gen0(count);
    return S.punct && ["easy", "hard", "drill"].includes(S.mode) ? dress(raw) : raw;
  }

  function gen0(count) {
    const m = S.mode;
    if (m === "daily") return dailyText();
    if (m === "custom") {
      return (S.cust || DEFAULT_CUSTOM).replace(/\s+/g, " ").trim();
    }
    if (m === "sent") {
      if (S.unit === "words") {
        const picked = [];
        let wc = 0;
        for (const q of shuffle(QUOTES)) {
          picked.push(q);
          wc += q.split(/\s+/).length;
          if (wc >= count) break;
        }
        return picked.join(" ").split(/\s+/).slice(0, count).join(" ");
      }
      return shuffle(QUOTES).slice(0, 4).join(" ");
    }
    if (m === "code") {
      return shuffle(CODE).slice(0, S.unit === "words" ? Math.max(2, Math.ceil(count / 6)) : 5).join(" ");
    }
    if (m === "num") {
      const o = [], n = () => (Math.random() * 900 + 100) | 0;
      for (let i = 0; i < count; i++) {
        const r = Math.random();
        o.push(
          r < 0.48 ? "" + n()
            : r < 0.65 ? n() + "." + ((Math.random() * 90 + 10) | 0)
            : r < 0.8 ? "$" + n()
            : r < 0.9 ? (n() % 100) + "%"
            : "(" + n() + ")"
        );
      }
      return o.join(" ");
    }

    let l = m === "hard" ? WORDS.hard : WORDS.easy;
    if (m === "drill") {
      const k = weakKeys();
      const p = WORDS.easy.concat(WORDS.hard).filter((w) => k.some((c) => w.includes(c)));
      if (p.length) l = p;
    }
    return genWordsFromList(l, count);
  }

  function addText(s) {
    for (const c of s) {
      const e = document.createElement("span");
      e.textContent = c;
      wordsEl.append(e);
      spans.push(e);
    }
    text += s;
  }

  /* ---------- Caret, Hints & Telemetry ---------- */
  function mark() {
    prevWordHi.forEach((s) => s.classList.remove("word-cur"));
    prevWordHi = [];

    if (isZen()) {
      const last = spans[spans.length - 1];
      if (last) {
        const yOff = S.caretStyle === "underline" ? last.offsetHeight - 3 : 0;
        caret.style.transform = `translate(${last.offsetLeft + last.offsetWidth}px, ${last.offsetTop + yOff}px)`;
        caret.style.height = last.offsetHeight + "px";
        caret.style.width = S.caretStyle === "line" ? "3px" : "12px";
        const L = parseFloat(getComputedStyle(wordsEl).lineHeight) || 44;
        const lineIdx = Math.floor(last.offsetTop / L);
        wordsEl.style.transform = `translateY(${-Math.max(0, lineIdx - 1) * L}px)`;
      } else {
        caret.style.transform = "translate(0px, 0px)";
        caret.style.height = "1.8rem";
        caret.style.width = "3px";
        wordsEl.style.transform = "";
      }
      prevNext.forEach((e) => e.classList.remove("next"));
      prevNext = [];
      return;
    }

    const cur = spans[idx];
    if (!cur) return;
    const yOff = S.caretStyle === "underline" ? cur.offsetHeight - 3 : 0;
    caret.style.transform = `translate(${cur.offsetLeft}px, ${cur.offsetTop + yOff}px)`;
    caret.style.height = cur.offsetHeight + "px";
    caret.style.width = S.caretStyle === "line" ? "3px" : Math.max(10, cur.offsetWidth) + "px";

    if (S.highlightWord && text[idx] !== " ") {
      let a = idx, b = idx;
      while (a > 0 && text[a - 1] !== " ") a--;
      while (b < spans.length && text[b] !== " ") b++;
      for (let k = a; k < b; k++) {
        if (spans[k]) {
          spans[k].classList.add("word-cur");
          prevWordHi.push(spans[k]);
        }
      }
    }

    const L = parseFloat(getComputedStyle(wordsEl).lineHeight) || 44;
    const lineIdx = Math.floor(cur.offsetTop / L);
    wordsEl.style.transform = `translateY(${-Math.max(0, lineIdx - 1) * L}px)`;

    prevNext.forEach((e) => e.classList.remove("next"));
    prevNext = [];
    const c = text[idx];
    if (!c) return;
    const base = c === " " ? "space" : SH[c] || c.toLowerCase();
    const k = keyEls[base];
    const shifted = Boolean(SH[c] || (c !== c.toLowerCase() && c === c.toUpperCase()));
    if (k) {
      k.classList.add("next");
      prevNext.push(k);
    }
    if (shifted && keyEls.shift) {
      keyEls.shift.classList.add("next");
      prevNext.push(keyEls.shift);
    }
    if (started && !done) {
      const finger = FN[keyF[base]] || "any finger";
      $("#hint").textContent = "Next: " + finger + (shifted ? " (hold Shift)" : "");
    }
  }

  function updateGhostCaret(el) {
    const targetWpm = S.paceWpm > 0 ? S.paceWpm : (S.showGhost ? pbWpmForRun : 0);
    if (!started || paused || done || isZen() || targetWpm <= 0 || !spans.length) {
      ghostCaret.hidden = true;
      return;
    }
    ghostCaret.dataset.tag = S.paceWpm > 0 ? `${S.paceWpm}w` : "PB";
    const charsPerSec = (targetWpm * 5) / 60;
    const gIdx = Math.min(spans.length - 1, Math.floor(el * charsPerSec));
    const gSpan = spans[gIdx];
    if (!gSpan) return;
    ghostCaret.hidden = false;
    ghostCaret.style.transform = `translate(${gSpan.offsetLeft}px, ${gSpan.offsetTop}px)`;
    ghostCaret.style.height = gSpan.offsetHeight + "px";
  }

  function flash(key, ok) {
    const base = key === " " ? "space" : SH[key] || key.toLowerCase();
    const e = keyEls[base];
    if (!e) return;
    const cls = ok ? "hit" : "miss";
    e.classList.add(cls);
    setTimeout(() => e.classList.remove(cls), 140);
  }

  function elapsedSec() {
    if (!started) return 0;
    const now = paused ? pauseStart : performance.now();
    return Math.max(0, (now - t0 - pausedMs) / 1000);
  }

  function updateLiveStats(el) {
    const net = el > 0.5 ? Math.round(okc / 5 / (el / 60)) : 0;
    $("#wpm").textContent = net;
    $("#acc").textContent = (total ? Math.round((good / total) * 100) : 100) + "%";
    $("#streakLive").textContent = streak;
  }

  function updateProgress(el) {
    if (isZen()) {
      const wc = text.trim() ? text.trim().split(/\s+/).length : 0;
      $("#time").textContent = wc;
      $("#timeLbl").textContent = "words written";
      $("#bar").style.transform = "scaleX(1)";
      return;
    }
    if (isFiniteRun()) {
      const doneWords = text.slice(0, idx).trim() ? text.slice(0, idx).trim().split(/\s+/).length : 0;
      const totalWords = text.trim() ? text.trim().split(/\s+/).length : 1;
      const pct = Math.min(1, idx / Math.max(1, text.length));
      $("#time").textContent = Math.max(0, totalWords - doneWords);
      $("#timeLbl").textContent = "words left";
      $("#bar").style.transform = `scaleX(${1 - pct})`;
    } else {
      const left = Math.max(0, S.time - el);
      $("#time").textContent = Math.ceil(left);
      $("#timeLbl").textContent = "seconds left";
      $("#bar").style.transform = `scaleX(${left / S.time})`;
    }
  }

  function tick() {
    if (paused || done) return;
    const el = elapsedSec();
    updateProgress(el);
    updateLiveStats(el);
    updateGhostCaret(el);

    const s = Math.floor(el);
    if (s > lastS) {
      lastS = s;
      const net = Math.round(okc / 5 / (el / 60));
      const raw = Math.round(total / 5 / (el / 60));
      samples.push(net);
      rawSamples.push(raw);
    }
    if (!isZen() && !isFiniteRun() && el >= S.time) {
      finish();
    }
  }

  function start() {
    started = true;
    t0 = performance.now();
    pausedMs = 0;
    timer = setInterval(tick, 100);
    caret.classList.remove("idle");
    document.body.classList.add("typing");
    $("#pauseBtn").hidden = false;
    $("#wpmStat").classList.toggle("masked", !S.liveWpm);
  }

  function setPaused(val) {
    if (!started || done || paused === val) return;
    paused = val;
    if (paused) {
      pauseStart = performance.now();
      clearInterval(timer);
      document.body.classList.remove("typing");
      $("#pauseOv").hidden = false;
      $("#pauseBtn").textContent = "Resume";
      caret.classList.add("idle");
    } else {
      pausedMs += performance.now() - pauseStart;
      timer = setInterval(tick, 100);
      document.body.classList.add("typing");
      $("#pauseOv").hidden = true;
      $("#pauseBtn").textContent = "Pause";
      caret.classList.remove("idle");
      mark();
    }
  }

  /* ---------- Results & Chart ---------- */
  function calcConsistency(arr) {
    if (arr.length < 2) return 100;
    const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
    if (avg <= 0) return 0;
    const variance = arr.reduce((s, v) => s + (v - avg) ** 2, 0) / arr.length;
    const cv = Math.sqrt(variance) / avg;
    return Math.max(0, Math.min(100, Math.round((1 - cv) * 100)));
  }

  function renderChart(durSec) {
    const svg = $("#chart");
    const tip = $("#chartTip");
    tip.hidden = true;
    const W = 640, H = 165, p = 32;
    const pts = samples.length ? samples : [0];
    const rPts = rawSamples.length ? rawSamples : pts;
    const top = Math.max(15, ...pts, ...rPts);
    const mx = top * 1.15;
    const spanT = Math.max(1, durSec, pts.length);
    const X = (t) => p + (t / spanT) * (W - 2 * p);
    const Y = (v) => H - p - (v / mx) * (H - 2 * p);

    let s = "";
    [0, 0.5, 1].forEach((f) => {
      const v = top * f;
      const y = Y(v);
      s += `<line class="ln" x1="${p}" x2="${W - p}" y1="${y}" y2="${y}"/>`;
      s += `<text class="tx" x="${p - 6}" y="${y + 4}" text-anchor="end">${Math.round(v)}</text>`;
    });

    const netPoints = pts.map((v, i) => `${X(i + 1)},${Y(v)}`).join(" ");
    const rawPoints = rPts.map((v, i) => `${X(i + 1)},${Y(v)}`).join(" ");
    const areaPoints = `${X(1)},${Y(0)} ${netPoints} ${X(pts.length)},${Y(0)}`;

    s += `<polygon class="pl-area" points="${areaPoints}"/>`;
    s += `<polyline class="pl-raw" points="${rawPoints}"/>`;
    s += `<polyline class="pl" points="${netPoints}"/>`;

    errs.forEach((t) => {
      s += `<circle class="er" cx="${X(Math.min(spanT, t + 0.5))}" cy="${H - p + 12}" r="3.5"/>`;
    });

    s += `<text class="tx" x="${p}" y="${H - 2}">0s</text>`;
    s += `<text class="tx" x="${W - p}" y="${H - 2}" text-anchor="end">${Math.round(spanT)}s</text>`;
    svg.innerHTML = s;

    svg.onmousemove = (e) => {
      if (!pts.length) return;
      const rect = svg.getBoundingClientRect();
      const relX = ((e.clientX - rect.left) / rect.width) * W;
      const frac = Math.max(0, Math.min(1, (relX - p) / (W - 2 * p)));
      const secIdx = Math.min(pts.length - 1, Math.max(0, Math.round(frac * (pts.length - 1))));
      const errHere = errs.filter((t) => t === secIdx).length;
      tip.hidden = false;
      tip.textContent = `${secIdx + 1}s · ${pts[secIdx]} net · ${rPts[secIdx] ?? pts[secIdx]} raw` + (errHere ? ` · ${errHere} err` : "");
    };
    svg.onmouseleave = () => { tip.hidden = true; };
  }

  function currentSetupKey() {
    if (activeLesson) return "lesson-" + activeLesson.id;
    if (isDaily()) return "daily-" + today();
    const len = S.unit === "time" ? S.time + "s" : S.wordsCount + "w";
    return `homerow-best-${S.mode}-${len}`;
  }

  function launchConfetti() {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const canvas = $("#confetti");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const W = (canvas.width = window.innerWidth * dpr);
    const H = (canvas.height = window.innerHeight * dpr);
    const colors = ["#3b63f0", "#2dd4bf", "#f59e0b", "#ff8fb8", "#4ade80", "#a78bfa"];
    const parts = Array.from({ length: 68 }, () => ({
      x: Math.random() * W,
      y: -20 * dpr - Math.random() * H * 0.25,
      vx: (Math.random() - 0.5) * 6 * dpr,
      vy: (3 + Math.random() * 5) * dpr,
      r: (4 + Math.random() * 5) * dpr,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25,
      c: colors[(Math.random() * colors.length) | 0],
      a: 1
    }));
    let frame = 0;
    const draw = () => {
      frame++;
      ctx.clearRect(0, 0, W, H);
      let alive = false;
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.11 * dpr;
        p.rot += p.vr;
        if (frame > 75) p.a = Math.max(0, p.a - 0.025);
        if (p.a > 0 && p.y < H + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.a;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.c;
          ctx.fillRect(-p.r / 2, -p.r / 3, p.r, p.r * 0.65);
          ctx.restore();
        }
      }
      if (alive && frame < 140) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, W, H);
    };
    requestAnimationFrame(draw);
  }

  function finish() {
    clearInterval(timer);
    done = true;
    paused = false;
    document.body.classList.remove("typing");
    $("#pauseBtn").hidden = true;
    $("#finishZenBtn").hidden = true;
    $("#pauseOv").hidden = true;
    ghostCaret.hidden = true;
    $("#wpmStat").classList.remove("masked");

    const dur = Math.max(1, isZen() || isFiniteRun() ? elapsedSec() : S.time);
    const wpm = Math.round(okc / 5 / (dur / 60));
    const rawWpm = Math.round(total / 5 / (dur / 60));
    const acc = total ? Math.round((good / total) * 100) : 100;
    const cons = calcConsistency(samples);

    $("#rate").textContent =
      wpm < 20 ? "Warming up"
        : wpm < 40 ? "Steady hands"
        : wpm < 60 ? "Quick fingers"
        : wpm < 80 ? "Fast & fluid"
        : "Blazing speed";

    $("#rWpm").textContent = wpm;
    $("#rRaw").textContent = rawWpm;
    $("#rAcc").textContent = acc + "%";
    $("#rCons").textContent = cons + "%";
    $("#rErr").textContent = total - good;
    $("#rChars").textContent = `${okc}/${total}`;
    $("#rStreak").textContent = bestStreak;

    const label = activeLesson
      ? activeLesson.name
      : practiceWordsOverride
        ? "Missed words"
        : isZen()
          ? "Zen freewrite"
          : `${MODES.find((m) => m[0] === S.mode)?.[1] || S.mode} (${S.unit === "time" ? S.time + "s" : S.wordsCount + "w"})`;

    logRun(wpm, acc, rawWpm, dur, label);
    renderChart(dur);

    const key = currentSetupKey();
    const bests = ls("homerow-bests", {});
    const prev = bests[key] || 0;
    const isPb = !isZen() && wpm > prev;
    if (isPb) {
      bests[key] = wpm;
      lsSet("homerow-bests", bests);
    }

    const badges = [];
    if (isPb) badges.push(`<span class="res-badge pb">New Personal Best</span>`);
    if (acc === 100 && total > 10) badges.push(`<span class="res-badge pb">Flawless 100%</span>`);
    let gotThreeStars = false;
    if (activeLesson) {
      const stars = acc >= 96 && wpm >= activeLesson.targetWpm ? 3 : acc >= 90 && wpm >= Math.round(activeLesson.targetWpm * 0.75) ? 2 : 1;
      gotThreeStars = stars === 3;
      const lp = ls("hr-lessons", {});
      lp[activeLesson.id] = Math.max(lp[activeLesson.id] || 0, stars);
      lsSet("hr-lessons", lp);
      badges.push(`<span class="res-badge">${"★".repeat(stars)}${"☆".repeat(3 - stars)} Lesson</span>`);
    }
    $("#resBadges").innerHTML = badges.join("");
    if (isPb || gotThreeStars || (acc === 100 && total >= 25)) launchConfetti();

    $("#best").textContent = isZen()
      ? `Zen session completed (${Math.round(dur)}s · ${text.trim() ? text.trim().split(/\s+/).length : 0} words).`
      : isPb
        ? prev
          ? `New personal best for this setup (previous: ${prev} wpm).`
          : "First score saved for this setup."
        : `Your best for this setup is ${prev} wpm.`;

    const m = Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const w = ls("homerow-weak", {});
    Object.entries(miss).forEach(([c, n]) => (w[c] = (w[c] || 0) + n));
    lsSet("homerow-weak", w);

    $("#weak").innerHTML = m.length
      ? '<span class="tip">Keys missed most:</span>' + m.map(([c, n]) => `<kbd>${c === " " ? "space" : esc(c)} ×${n}</kbd>`).join("")
      : '<span class="tip">Zero missed keys — clean run!</span>';

    $("#drill").hidden = !m.some((e) => /[a-z]/.test(e[0]));
    const mwList = [...missedWords].filter((word) => word.length > 1);
    $("#drillWordsBtn").hidden = mwList.length === 0;
    $("#drillWordsBtn").onclick = () => {
      practiceWordsOverride = mwList;
      activeLesson = null;
      reset();
    };

    if (activeLesson) {
      const idxL = LESSONS.findIndex((l) => l.id === activeLesson.id);
      const hasNext = idxL >= 0 && idxL < LESSONS.length - 1;
      $("#nextLessonBtn").hidden = !hasNext;
      if (hasNext) {
        $("#nextLessonBtn").onclick = () => startLesson(LESSONS[idxL + 1]);
      }
    } else {
      $("#nextLessonBtn").hidden = true;
    }

    const h = ls("homerow-hist", []);
    h.push(wpm);
    lsSet("homerow-hist", h.slice(-14));
    const mxh = Math.max(...h.slice(-14), 1);
    $("#hist").innerHTML = h
      .slice(-14)
      .map((v) => `<i style="height:${Math.max(8, (v / mxh) * 100)}%" title="${v} wpm"></i>`)
      .join("");

    $("#copyResBtn").textContent = "Copy summary";
    $("#copyResBtn").onclick = () => {
      const txt = `Home Row — ${wpm} WPM (${rawWpm} raw) · ${acc}% acc · ${cons}% consistency · ${label}`;
      navigator.clipboard?.writeText(txt).then(() => {
        $("#copyResBtn").textContent = "Copied!";
        setTimeout(() => ($("#copyResBtn").textContent = "Copy summary"), 1500);
      }).catch(() => {});
    };

    $("#saveCardBtn").onclick = () => {
      const cs = getComputedStyle(document.documentElement);
      const bg = cs.getPropertyValue("--bg").trim() || "#0d1323";
      const card = cs.getPropertyValue("--card").trim() || "#151d34";
      const ink = cs.getPropertyValue("--ink").trim() || "#e8ecf8";
      const mute = cs.getPropertyValue("--mute").trim() || "#8d9abb";
      const accCol = cs.getPropertyValue("--acc").trim() || "#7b9bff";
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="380" viewBox="0 0 760 380">
  <rect width="760" height="380" rx="24" fill="${bg}"/>
  <rect x="24" y="24" width="712" height="332" rx="20" fill="${card}" stroke="${accCol}" stroke-opacity="0.35" stroke-width="2"/>
  <rect x="48" y="48" width="42" height="42" rx="12" fill="${accCol}"/>
  <text x="69" y="76" font-family="Georgia,serif" font-size="22" font-weight="700" fill="${bg}" text-anchor="middle">H</text>
  <text x="104" y="68" font-family="Georgia,serif" font-size="22" font-weight="700" fill="${ink}">Home Row</text>
  <text x="104" y="88" font-family="system-ui,sans-serif" font-size="13" fill="${mute}">${esc(label)} · ${today()}</text>
  <text x="48" y="195" font-family="Georgia,serif" font-size="86" font-weight="700" fill="${accCol}">${wpm}</text>
  <text x="48" y="224" font-family="system-ui,sans-serif" font-size="18" fill="${mute}">NET WORDS PER MINUTE</text>
  <text x="48" y="295" font-family="system-ui,sans-serif" font-size="15" fill="${mute}">Accuracy</text>
  <text x="48" y="324" font-family="Georgia,serif" font-size="28" font-weight="700" fill="${ink}">${acc}%</text>
  <text x="200" y="295" font-family="system-ui,sans-serif" font-size="15" fill="${mute}">Raw WPM</text>
  <text x="200" y="324" font-family="Georgia,serif" font-size="28" font-weight="700" fill="${ink}">${rawWpm}</text>
  <text x="360" y="295" font-family="system-ui,sans-serif" font-size="15" fill="${mute}">Consistency</text>
  <text x="360" y="324" font-family="Georgia,serif" font-size="28" font-weight="700" fill="${ink}">${cons}%</text>
  <text x="530" y="295" font-family="system-ui,sans-serif" font-size="15" fill="${mute}">Best Streak</text>
  <text x="530" y="324" font-family="Georgia,serif" font-size="28" font-weight="700" fill="${ink}">${bestStreak}</text>
</svg>`;
      const blob = new Blob([svg], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `homerow-${wpm}wpm-${today()}.svg`;
      a.click();
      URL.revokeObjectURL(url);
    };

    $("#play").hidden = true;
    $("#result").hidden = false;
  }

  /* ---------- Reset & Core Input ---------- */
  function reset() {
    clearInterval(timer);
    document.body.classList.remove("typing");
    text = "";
    spans = [];
    idx = okc = total = good = streak = bestStreak = 0;
    started = done = paused = false;
    pausedMs = lastS = 0;
    samples = [];
    rawSamples = [];
    errs = [];
    miss = {};
    missedWords = new Set();
    currentWordErr = false;

    wordsEl.innerHTML = "";
    wordsEl.style.transform = "";
    wordsEl.append(ghostCaret, caret);
    caret.classList.add("idle");
    ghostCaret.hidden = true;
    prevWordHi = [];

    if (!isZen()) addText(gen());
    applyVisualPrefs();
    mark();

    updateProgress(0);
    $("#wpm").textContent = "0";
    $("#acc").textContent = "100%";
    $("#streakLive").textContent = "0";
    $("#pauseBtn").hidden = true;
    $("#finishZenBtn").hidden = true;
    $("#shuffleBtn").hidden = isZen() || isDaily();
    $("#pauseBtn").textContent = "Pause";
    $("#pauseOv").hidden = true;

    const b = ls("homerow-bests", {})[currentSetupKey()];
    pbWpmForRun = isZen() ? 0 : (b || 0);
    $("#bst").textContent = isZen() ? "–" : (b || "–");

    const hideLen = isZen() || isDaily();
    $("#unitSeg").hidden = hideLen;
    $("#times").hidden = hideLen;
    $("#streakStat").classList.remove("hot");
    $("#flowToast").hidden = true;
    refreshKbTooltips();

    if (activeLesson) {
      $("#lessonBanner").hidden = false;
      $("#lbBadge").textContent = activeLesson.num;
      $("#lbTitle").textContent = activeLesson.name + " (" + activeLesson.keys + ")";
      $("#lbDesc").textContent = activeLesson.desc;
      $("#tctl").hidden = true;
    } else {
      $("#lessonBanner").hidden = true;
      $("#tctl").hidden = V !== "test";
    }

    $("#custBox").hidden = activeLesson || S.mode !== "custom";
    updateCustomCount();

    $("#hint").textContent =
      isZen()
        ? "Zen freewrite: type anything at your own pace. Press Finish (or Ctrl+Enter) when done."
        : isDaily()
          ? `Daily Challenge (${today()}) — same sprint for everyone today!`
          : S.mode === "drill" && !weakKeys().length && !activeLesson && !practiceWordsOverride
            ? "No weak keys saved yet — practicing common words for now."
            : practiceWordsOverride
              ? "Drilling words you missed in your last run."
              : "Start typing anywhere to begin.";

    $("#play").hidden = false;
    $("#result").hidden = true;
  }

  function currentWordRange(pos) {
    let a = pos, b = pos;
    while (a > 0 && text[a - 1] !== " ") a--;
    while (b < text.length && text[b] !== " ") b++;
    return text.slice(a, b).replace(/[^a-zA-Z0-9'-]/g, "");
  }

  function recordKeyStat(baseKey, ok) {
    const ks = ls("homerow-keystats", {});
    const cur = ks[baseKey] || [0, 0]; // [hits, misses]
    if (ok) cur[0]++;
    else cur[1]++;
    ks[baseKey] = cur;
    lsSet("homerow-keystats", ks);
  }

  function handleCharInput(ch) {
    if (paused) setPaused(false);
    if (done) return;

    if (isZen()) {
      if (!started) {
        start();
        $("#finishZenBtn").hidden = false;
      }
      total++;
      good++;
      okc++;
      streak++;
      bestStreak = Math.max(bestStreak, streak);
      beep(true);
      flash(ch, true);
      const sp = document.createElement("span");
      sp.textContent = ch;
      sp.className = "ok";
      wordsEl.append(sp);
      spans.push(sp);
      text += ch;
      idx = spans.length;
      updateLiveStats(elapsedSec());
      updateProgress(elapsedSec());
      mark();
      return;
    }

    if (idx >= text.length) return;
    if (!started) start();

    const want = text[idx];
    const ok = ch === want;
    total++;
    beep(ok);
    flash(ch, ok);

    const targetBase = want === " " ? "space" : SH[want] || want.toLowerCase();
    recordKeyStat(targetBase, ok);

    if (ok) {
      good++;
      okc++;
      streak++;
      bestStreak = Math.max(bestStreak, streak);
      $("#streakStat").classList.toggle("hot", streak >= 20);
      if ([20, 40, 60, 100].includes(streak)) {
        const ft = $("#flowToast");
        ft.textContent = streak >= 100 ? `${streak}× Godlike!` : streak >= 60 ? `${streak}× Unstoppable!` : `${streak}× Flow!`;
        ft.hidden = false;
        clearTimeout(ft._t);
        ft._t = setTimeout(() => { ft.hidden = true; }, 1600);
      }
    } else {
      streak = 0;
      $("#streakStat").classList.remove("hot");
      currentWordErr = true;
      const w = currentWordRange(idx);
      if (w) missedWords.add(w);
      errs.push(Math.floor(elapsedSec()));
      miss[targetBase] = (miss[targetBase] || 0) + 1;
    }

    updateLiveStats(elapsedSec());

    if (!ok && S.strict) {
      const s = spans[idx];
      if (s) {
        s.classList.add("bad");
        setTimeout(() => s.classList.remove("bad"), 180);
      }
      return;
    }

    spans[idx].className = ok ? "ok" : want === " " ? "bad sp" : "bad";
    idx++;

    if (want === " ") currentWordErr = false;

    if (idx >= text.length) {
      if (isFiniteRun()) {
        finish();
        return;
      }
      addText(" " + gen());
    } else if (!isFiniteRun() && text.length - idx < 90) {
      addText(" " + gen());
    }

    updateProgress(elapsedSec());
    mark();
  }

  function handleBackspace() {
    if (paused || done || idx <= 0) return;
    if (isZen()) {
      const last = spans.pop();
      if (last) last.remove();
      text = text.slice(0, -1);
      idx = spans.length;
      okc = Math.max(0, okc - 1);
      updateProgress(elapsedSec());
      mark();
      return;
    }
    idx--;
    if (spans[idx].className === "ok") okc--;
    spans[idx].className = "";
    updateProgress(elapsedSec());
    mark();
  }

  function handleCtrlBackspace() {
    if (paused || done || idx <= 0) return;
    while (idx > 0 && text[idx - 1] === " ") handleBackspace();
    while (idx > 0 && text[idx - 1] !== " ") handleBackspace();
  }

  function updateCaps(e) {
    if (e.getModifierState) {
      $("#capsPill").hidden = !e.getModifierState("CapsLock");
    }
  }

  document.addEventListener("keyup", updateCaps);
  document.addEventListener("keydown", (e) => {
    updateCaps(e);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if ($("#cmdModal").hidden) openCmd();
      else closeCmd();
      return;
    }
    if (!$("#cmdModal").hidden) {
      handleCmdKey(e);
      return;
    }
    if (!$("#settingsModal").hidden) {
      if (e.key === "Escape") closeSettings();
      return;
    }
    if (e.target.tagName === "TEXTAREA") return;
    if (V === "game") return gameKey(e);
    if (V !== "test") return;

    if (isZen() && started && !done && (e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      finish();
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      reset();
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      if (started && !done) setPaused(!paused);
      else reset();
      return;
    }
    if (done) {
      if (e.key === "Enter") {
        e.preventDefault();
        reset();
      }
      return;
    }
    if (e.key === "Backspace" && (e.ctrlKey || e.metaKey || e.altKey)) {
      e.preventDefault();
      handleCtrlBackspace();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Backspace") {
      e.preventDefault();
      handleBackspace();
      return;
    }
    if (e.key === "Enter") {
      if (paused) {
        e.preventDefault();
        setPaused(false);
        return;
      }
      if (isZen()) {
        e.preventDefault();
        handleCharInput("\n");
        return;
      }
    }
    if (e.key.length === 1) {
      e.preventDefault();
      handleCharInput(e.key);
    }
  });

  // Touch / Mobile Virtual Keyboard fallback (works in both Practice and Games)
  $("#win").addEventListener("click", () => {
    $("#mobileInput").focus({ preventScroll: true });
    if (paused) setPaused(false);
  });
  $("#arena").addEventListener("click", () => {
    if (V === "game") $("#mobileInput").focus({ preventScroll: true });
  });
  $("#mobileInput").addEventListener("beforeinput", (e) => {
    if (e.inputType === "deleteContentBackward") {
      if (V === "test") {
        e.preventDefault();
        handleBackspace();
      } else if (V === "game" && G && !gs.over) {
        e.preventDefault();
        G.key({ key: "Backspace", preventDefault() {} });
      }
    }
  });
  $("#mobileInput").addEventListener("input", (e) => {
    const val = e.target.value;
    e.target.value = "";
    if (!val) return;
    if (V === "test") {
      for (const ch of val) handleCharInput(ch);
    } else if (V === "game" && G) {
      for (const ch of val) {
        gameKey({ key: ch === "\n" ? "Enter" : ch, preventDefault() {} });
      }
    }
  });

  /* ---------- Custom Text Tools ---------- */
  function updateCustomCount() {
    const raw = ($("#cust").value || "").trim();
    const wc = raw ? raw.split(/\s+/).length : 0;
    $("#custCount").textContent = `${wc} word${wc === 1 ? "" : "s"} · ${raw.length} chars`;
  }
  $("#cust").value = S.cust || "";
  $("#cust").addEventListener("input", (e) => {
    S.cust = e.target.value;
    save();
    updateCustomCount();
    reset();
  });
  $("#custLoopBtn").setAttribute("aria-pressed", String(S.custLoop));
  $("#custLoopBtn").onclick = () => {
    S.custLoop = !S.custLoop;
    save();
    $("#custLoopBtn").setAttribute("aria-pressed", String(S.custLoop));
    reset();
  };
  $("#custSampleBtn").onclick = () => {
    S.cust = DEFAULT_CUSTOM;
    $("#cust").value = S.cust;
    save();
    reset();
  };
  $("#custClearBtn").onclick = () => {
    S.cust = "";
    $("#cust").value = "";
    save();
    reset();
  };

  /* ---------- Navigation & Views ---------- */
  const NAV_ICONS = {
    test: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/></svg>`,
    lessons: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    games: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    stats: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`
  };

  function typistRank(t) {
    const xp = t.runs * 50 + Math.round((t.secs || 0) / 2);
    if (xp >= 4000) return "Grandmaster";
    if (xp >= 2200) return "Maestro";
    if (xp >= 1100) return "Artisan";
    if (xp >= 500) return "Swift";
    if (xp >= 150) return "Apprentice";
    return "Novice";
  }

  function nav() {
    const el = $("#nav");
    el.innerHTML = "";
    [
      ["test", "Practice"],
      ["lessons", "Lessons"],
      ["games", "Games"],
      ["stats", "Stats"]
    ].forEach(([v, l]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.innerHTML = `${NAV_ICONS[v] || ""}<span>${l}</span>`;
      b.className = V === v || (v === "games" && V === "game") ? "on" : "";
      b.onclick = () => {
        b.blur();
        go(v);
      };
      el.append(b);
    });

    const t = TOT();
    const rk = $("#rankPill");
    if (rk) {
      rk.textContent = typistRank(t);
      rk.title = `Typist Rank · ${t.runs} tests completed`;
    }

    const n = dayStreak();
    const chip = $("#chip");
    if (n > 0) {
      chip.hidden = false;
      chip.textContent = `${n} day${n > 1 ? "s" : ""} streak`;
    } else {
      chip.hidden = true;
    }

    const doneToday = todayRunsCount();
    const gp = $("#goalPill");
    gp.hidden = false;
    gp.classList.toggle("done", doneToday >= S.dailyGoal);
    $("#goalTxt").textContent = `${doneToday}/${S.dailyGoal} today`;
  }

  function animateView(el) {
    if (!el || !el.classList) return;
    el.classList.remove("view-pop");
    void el.offsetWidth;
    el.classList.add("view-pop");
  }

  function go(v) {
    stopG();
    clearInterval(timer);
    document.body.classList.remove("typing");
    ["menu", "game", "stats", "play", "result", "lessons"].forEach((id) => ($("#" + id).hidden = true));
    V = v;
    if (v === "test") {
      reset();
      animateView($("#play"));
    } else {
      $("#tctl").hidden = true;
      $("#custBox").hidden = true;
      $("#lessonBanner").hidden = true;
      if (v === "lessons") {
        renderLessons();
        $("#lessons").hidden = false;
        animateView($("#lessons"));
      } else if (v === "games") {
        menu();
        $("#menu").hidden = false;
        animateView($("#menu"));
      } else {
        showStats();
        $("#stats").hidden = false;
        animateView($("#stats"));
      }
    }
    nav();
  }

  /* ---------- Guided Lessons ---------- */
  function startLesson(lesson) {
    activeLesson = lesson;
    practiceWordsOverride = null;
    V = "test";
    ["menu", "game", "stats", "lessons", "result"].forEach((id) => ($("#" + id).hidden = true));
    reset();
    nav();
  }

  function renderLessons() {
    const lp = ls("hr-lessons", {});
    const mastered = LESSONS.filter((l) => (lp[l.id] || 0) >= 2).length;
    $("#lessonProgPill").textContent = `${mastered} / ${LESSONS.length} mastered`;

    $("#lessonsGrid").innerHTML = LESSONS.map((l) => {
      const stars = lp[l.id] || 0;
      const best = ls("homerow-bests", {})["lesson-" + l.id];
      return `
        <button class="lc" data-l="${l.id}" type="button">
          <div>
            <div class="lc-top">
              <span class="lc-num">${l.num}</span>
              <span class="lc-stars" title="Mastery">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
            </div>
            <h3>${esc(l.name)}</h3>
            <p>${esc(l.desc)}</p>
          </div>
          <div>
            <span class="lc-keys">${esc(l.keys)}</span>
          </div>
          <div class="lc-foot">${best ? `Best: ${best} wpm · Goal: ${l.targetWpm} wpm` : `Target: ${l.targetWpm} wpm`}</div>
        </button>`;
    }).join("");
  }

  $("#lessonsGrid").onclick = (e) => {
    const btn = e.target.closest("[data-l]");
    if (!btn) return;
    const lesson = LESSONS.find((l) => l.id === btn.dataset.l);
    if (lesson) startLesson(lesson);
  };
  $("#lbExit").onclick = () => {
    activeLesson = null;
    go("lessons");
  };

  /* ---------- Stats & Analytics ---------- */
  function renderHeatmapHTML() {
    const ks = ls("homerow-keystats", {});
    return `<div class="hm-kb">${currentRows().map(([keys]) =>
      `<div class="row">${keys.map((k) => {
        const st = ks[k];
        let cls = "";
        let title = `${k}: no data yet`;
        if (st && st[0] + st[1] > 0) {
          const tot = st[0] + st[1];
          const errRate = st[1] / tot;
          cls = errRate === 0 || errRate < 0.04 ? "lvl1" : errRate < 0.12 ? "lvl2" : "lvl3";
          title = `${k}: ${st[0]} hits, ${st[1]} misses (${Math.round((1 - errRate) * 100)}% acc)`;
        }
        return `<div class="hm-k${k.length > 1 ? " " + k : ""} ${cls}" title="${esc(title)}">${k === "space" ? "space" : esc(k)}</div>`;
      }).join("")}</div>`
    ).join("")}</div>`;
  }

  function renderTrendHTML(allRuns) {
    const list = allRuns.slice(-24);
    if (list.length < 2) return `<p class="tip">Finish at least 2 tests to see your WPM progression curve.</p>`;
    const W = 620, H = 120, p = 24;
    const maxW = Math.max(30, ...list.map((r) => r.wpm));
    const X = (i) => p + (i / (list.length - 1)) * (W - 2 * p);
    const Y = (v) => H - p - (v / (maxW * 1.12)) * (H - 2 * p);
    const pts = list.map((r, i) => `${X(i)},${Y(r.wpm)}`).join(" ");
    const dots = list.map((r, i) => `<circle cx="${X(i)}" cy="${Y(r.wpm)}" r="3.2" fill="var(--acc)"><title>${esc(r.mode)}: ${r.wpm} WPM (${r.acc}%)</title></circle>`).join("");
    return `<svg class="trend-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="WPM progression">
      <line class="ln" x1="${p}" x2="${W - p}" y1="${Y(maxW / 2)}" y2="${Y(maxW / 2)}"/>
      <text class="tx" x="${p - 5}" y="${Y(maxW / 2) + 4}" text-anchor="end">${Math.round(maxW / 2)}</text>
      <text class="tx" x="${p - 5}" y="${Y(maxW) + 4}" text-anchor="end">${maxW}</text>
      <polyline class="pl" points="${pts}"/>
      ${dots}
    </svg>`;
  }

  function renderModeBestsHTML(bests) {
    const modeKeys = [
      ["easy", "Common"], ["hard", "Long words"], ["sent", "Quotes"],
      ["code", "Code"], ["num", "Numbers"], ["drill", "Weak keys"]
    ];
    return `<div class="pb-grid">${modeKeys.map(([k, label]) => {
      const vals = Object.entries(bests).filter(([bk]) => bk.startsWith(`homerow-best-${k}-`)).map(([, v]) => v);
      const top = vals.length ? Math.max(...vals) : 0;
      return `<div class="pb-tile"><span>${label}</span><strong>${top ? top + " wpm" : "–"}</strong></div>`;
    }).join("")}</div>`;
  }

  function renderCalendarHTML(t) {
    const counts = t.dayCounts || {};
    const daysSet = new Set(t.days || []);
    const cols = [];
    const end = new Date();
    // Align to 12 weeks (84 days) ending today
    for (let w = 11; w >= 0; w--) {
      const cells = [];
      for (let d = 6; d >= 0; d--) {
        const dt = new Date(end);
        dt.setDate(end.getDate() - (w * 7 + d));
        const key = dt.toLocaleDateString("sv");
        const c = counts[key] || (daysSet.has(key) ? 1 : 0);
        const cls = c >= 6 ? "c4" : c >= 3 ? "c3" : c >= 2 ? "c2" : c >= 1 ? "c1" : "";
        cells.push(`<div class="cal-cell ${cls}" title="${key}: ${c} run${c === 1 ? "" : "s"}"></div>`);
      }
      cols.push(`<div class="cal-col">${cells.join("")}</div>`);
    }
    return `<div class="cal-grid">${cols.join("")}</div>`;
  }

  function computeAchievements(t, bestEver) {
    const lp = ls("hr-lessons", {});
    const mastered = LESSONS.filter((l) => (lp[l.id] || 0) >= 2).length;
    const gameTotal = GAMES.reduce((s, g) => s + GB(g.id), 0);
    const runs = ls("hr-runs", []);
    const has100 = runs.some((r) => r.acc === 100);
    return [
      { ico: "✦", name: "First Steps", desc: "Complete your 1st test", ok: t.runs >= 1 },
      { ico: "⚡", name: "Quick Hands", desc: "Reach 60+ WPM", ok: bestEver >= 60 },
      { ico: "★", name: "Centurion", desc: "Reach 100+ WPM", ok: bestEver >= 100 },
      { ico: "◎", name: "Clean Sweep", desc: "Finish a 100% run", ok: has100 },
      { ico: "🔥", name: "7-Day Habit", desc: "Keep a 7-day streak", ok: dayStreak() >= 7 },
      { ico: "⌨", name: "Curriculum Pro", desc: "Master 4+ lessons", ok: mastered >= 4 },
      { ico: "◆", name: "Dedicated", desc: "Finish 25+ tests", ok: t.runs >= 25 },
      { ico: "▲", name: "Arcade Player", desc: "Score 500+ total in games", ok: gameTotal >= 500 }
    ];
  }

  function showStats() {
    const t = TOT();
    const w = ls("homerow-weak", {});
    const b = ls("homerow-bests", {});
    const runs = ls("hr-runs", []).slice().reverse().slice(0, 12);
    const m = Object.entries(w).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const bestEver = Math.max(0, ...Object.values(b));
    const achs = computeAchievements(t, bestEver);

    $("#stats").innerHTML = `
      <div class="res-head">
        <div>
          <p class="tier-pill">Lifetime Progress</p>
          <h2 class="hero-wpm">${t.runs ? Math.round(t.wsum / t.runs) : 0}<small>average wpm</small></h2>
        </div>
        <div class="res-badges">
          <span class="res-badge">${todayRunsCount()} / ${S.dailyGoal} daily goal</span>
          <span class="res-badge">${dayStreak()} day streak</span>
        </div>
      </div>

      <dl>
        <div><dt>Tests finished</dt><dd>${t.runs}</dd></div>
        <div><dt>Best speed</dt><dd>${bestEver} wpm</dd></div>
        <div><dt>Avg accuracy</dt><dd>${t.runs ? Math.round(t.asum / t.runs) : 100}%</dd></div>
        <div><dt>Time typing</dt><dd>${Math.max(0, Math.round(t.secs / 60))} min</dd></div>
      </dl>

      <div class="cal-wrap">
        <p class="tip" style="margin:0 0 .5rem">12-Week Practice Activity</p>
        ${renderCalendarHTML(t)}
      </div>

      <div class="trend-wrap">
        <p class="tip" style="margin:0 0 .5rem">Speed Progression (last 24 runs)</p>
        ${renderTrendHTML(ls("hr-runs", []))}
      </div>

      <div>
        <p class="tip" style="margin:0 0 .35rem">Best Speed by Mode</p>
        ${renderModeBestsHTML(b)}
      </div>

      <div>
        <p class="tip" style="margin:0 0 .4rem">Milestones (${achs.filter((a) => a.ok).length}/${achs.length} unlocked)</p>
        <div class="ach-grid">
          ${achs.map((a) => `
            <div class="ach-card${a.ok ? " unlocked" : ""}">
              <div class="ach-ico">${a.ico}</div>
              <div><strong>${esc(a.name)}</strong><span>${esc(a.desc)}</span></div>
            </div>`).join("")}
        </div>
      </div>

      <div class="heatmap-wrap">
        <p class="tip" style="margin:0 0 .5rem">Keyboard Accuracy Heatmap <span style="opacity:.7">(hover any key for hits & misses)</span></p>
        ${renderHeatmapHTML()}
      </div>

      <p class="tip" style="margin-top:1rem">Top missed keys</p>
      <div style="display:flex;flex-wrap:wrap;gap:.45rem;margin-bottom:1rem">
        ${m.length ? m.map(([c, n]) => `<kbd style="padding:.2rem .55rem;border-radius:6px;background:color-mix(in srgb,var(--bad) 15%,transparent);color:var(--bad);font:.9rem ui-monospace,monospace">${c === " " ? "space" : esc(c)} ×${n}</kbd>`).join("") : '<span class="tip">No misses recorded yet.</span>'}
      </div>

      <p class="tip" style="margin-top:1.1rem">Game High Scores</p>
      <dl>${GAMES.map((g) => `<div><dt>${esc(g.name)}</dt><dd>${GB(g.id)}</dd></div>`).join("")}</dl>

      ${runs.length ? `
        <p class="tip" style="margin-top:1rem">Recent Runs</p>
        <table class="runs-table">
          <thead><tr><th>Mode</th><th>Net WPM</th><th>Raw</th><th>Accuracy</th><th>When</th></tr></thead>
          <tbody>
            ${runs.map((r) => `
              <tr>
                <td>${esc(r.mode)}</td>
                <td><strong>${r.wpm}</strong></td>
                <td>${r.raw}</td>
                <td>${r.acc}%</td>
                <td class="tip">${new Date(r.ts).toLocaleDateString()}</td>
              </tr>`).join("")}
          </tbody>
        </table>` : ""}

      <div class="btns" style="margin-top:1.4rem">
        <button class="ghost" id="exportBtn" type="button">Export backup</button>
        <button class="ghost" id="importBtn" type="button">Import backup</button>
        <input id="importFile" type="file" accept="application/json" hidden>
        <button class="ghost" id="wipe" type="button" style="border-color:var(--bad);color:var(--bad)">Reset all data</button>
      </div>`;

    $("#exportBtn").onclick = () => {
      const payload = {};
      Object.keys(localStorage)
        .filter((k) => /^(homerow-|hr-)/.test(k))
        .forEach((k) => { payload[k] = localStorage.getItem(k); });
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `homerow-backup-${today()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    };

    $("#importBtn").onclick = () => $("#importFile").click();
    $("#importFile").onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result));
          Object.entries(data).forEach(([k, v]) => {
            if (/^(homerow-|hr-)/.test(k) && typeof v === "string") {
              localStorage.setItem(k, v);
            }
          });
          location.reload();
        } catch {
          alert("Could not import that JSON file.");
        }
      };
      reader.readAsText(file);
    };

    $("#wipe").onclick = (e) => {
      const x = e.currentTarget;
      if (!x.dataset.s) {
        x.dataset.s = "1";
        x.textContent = "Click again to erase everything";
        return;
      }
      try {
        Object.keys(localStorage)
          .filter((k) => /^(homerow-|hr-)/.test(k))
          .forEach((k) => localStorage.removeItem(k));
      } catch {}
      go("stats");
    };
  }

  /* ---------- Preferences Modal ---------- */
  function openSettings() {
    seg($("#soundSeg"), [["off", "Off"], ["soft", "Soft"], ["mech", "Mechanical"], ["typewriter", "Typewriter"]], "soundProfile", () => beep(true));
    seg($("#volSeg"), [[0.5, "Quiet"], [1, "Medium"], [1.7, "Loud"]], "soundVol", () => beep(true));
    seg($("#layoutSeg"), [["qwerty", "QWERTY"], ["dvorak", "Dvorak"], ["colemak", "Colemak"]], "layout", () => { buildKeyboard(); mark(); });
    seg($("#paceSeg"), [[0, "Off"], [40, "40w"], [60, "60w"], [80, "80w"], [100, "100w"]], "paceWpm", applyVisualPrefs);
    seg($("#caretSeg"), [["line", "Line"], ["block", "Block"], ["underline", "Underline"]], "caretStyle", applyVisualPrefs);
    seg($("#sizeSeg"), [["compact", "Compact"], ["normal", "Normal"], ["large", "Large"]], "textSize", applyVisualPrefs);
    seg($("#fontSeg"), [["mono", "Mono"], ["serif", "Serif"], ["sans", "Sans"]], "fontFamily", applyVisualPrefs);
    seg($("#goalSeg"), [[3, "3"], [5, "5"], [10, "10"], [15, "15"]], "dailyGoal", nav);

    const bindPrefToggle = (id, key) => {
      const btn = $(id);
      btn.setAttribute("aria-pressed", String(S[key]));
      btn.onclick = () => {
        S[key] = !S[key];
        save();
        btn.setAttribute("aria-pressed", String(S[key]));
        applyVisualPrefs();
      };
    };
    bindPrefToggle("#prefFade", "dimUi");
    bindPrefToggle("#prefLiveWpm", "liveWpm");
    bindPrefToggle("#prefGhost", "showGhost");
    bindPrefToggle("#prefWordHi", "highlightWord");
    bindPrefToggle("#prefPitch", "streakPitch");
    bindPrefToggle("#prefLegend", "showLegend");

    $("#settingsModal").hidden = false;
  }

  function closeSettings() {
    $("#settingsModal").hidden = true;
  }

  $("#settingsBtn").onclick = openSettings;
  $("#closeSettings").onclick = closeSettings;
  $("#settingsModal").onclick = (e) => {
    if (e.target === $("#settingsModal")) closeSettings();
  };

  /* ---------- Command Palette ---------- */
  let cmdItems = [], cmdSel = 0;
  function buildCmdActions() {
    const acts = [
      { cat: "Navigate", label: "Go to Practice", fn: () => { activeLesson = null; practiceWordsOverride = null; go("test"); } },
      { cat: "Navigate", label: "Go to Lessons", fn: () => go("lessons") },
      { cat: "Navigate", label: "Go to Arcade Games", fn: () => go("games") },
      { cat: "Navigate", label: "Go to Stats & Heatmap", fn: () => go("stats") },
      { cat: "Settings", label: "Open Studio Preferences", fn: openSettings },
      { cat: "Settings", label: "Toggle Keyboard Guide", fn: () => { S.kb = !S.kb; save(); toggles(); applyVisualPrefs(); } },
      { cat: "Settings", label: "Toggle Strict Mode", fn: () => { S.strict = !S.strict; save(); toggles(); reset(); } },
      { cat: "Settings", label: "Toggle Punctuation", fn: () => { S.punct = !S.punct; save(); toggles(); reset(); } }
    ];
    MODES.forEach(([v, l]) =>
      acts.push({
        cat: "Mode",
        label: `Switch mode: ${l}`,
        fn: () => {
          S.mode = v;
          activeLesson = null;
          practiceWordsOverride = null;
          save();
          renderModeControls();
          go("test");
        }
      })
    );
    THEMES.forEach(([v, l]) =>
      acts.push({
        cat: "Theme",
        label: `Theme: ${l}`,
        fn: () => { S.theme = v; save(); themes(); }
      })
    );
    [["qwerty", "QWERTY"], ["dvorak", "Dvorak"], ["colemak", "Colemak"]].forEach(([v, l]) =>
      acts.push({
        cat: "Layout",
        label: `Keyboard layout: ${l}`,
        fn: () => { S.layout = v; save(); buildKeyboard(); mark(); }
      })
    );
    LESSONS.forEach((l) =>
      acts.push({
        cat: "Lesson",
        label: `${l.num}: ${l.name}`,
        fn: () => startLesson(l)
      })
    );
    GAMES.forEach((g) =>
      acts.push({
        cat: "Game",
        label: `Play ${g.name}`,
        fn: () => play(g.id)
      })
    );
    return acts;
  }

  function renderCmdList(q = "") {
    const term = q.trim().toLowerCase();
    const all = buildCmdActions();
    cmdItems = term ? all.filter((a) => (a.cat + " " + a.label).toLowerCase().includes(term)) : all;
    cmdSel = Math.min(cmdSel, Math.max(0, cmdItems.length - 1));
    const list = $("#cmdList");
    if (!cmdItems.length) {
      list.innerHTML = `<p class="tip" style="padding:.8rem 1rem;margin:0">No matching commands.</p>`;
      return;
    }
    list.innerHTML = cmdItems
      .map((a, i) => `<button class="cmd-item${i === cmdSel ? " sel" : ""}" data-ci="${i}" type="button"><span>${esc(a.label)}</span><span class="cmd-cat">${esc(a.cat)}</span></button>`)
      .join("");
  }

  function openCmd() {
    cmdSel = 0;
    $("#cmdInput").value = "";
    renderCmdList("");
    $("#cmdModal").hidden = false;
    $("#cmdInput").focus();
  }

  function closeCmd() {
    $("#cmdModal").hidden = true;
  }

  function runCmd(i) {
    const item = cmdItems[i];
    closeCmd();
    if (item) item.fn();
  }

  function handleCmdKey(e) {
    if (e.key === "Escape") { e.preventDefault(); closeCmd(); return; }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cmdItems.length) { cmdSel = (cmdSel + 1) % cmdItems.length; renderCmdList($("#cmdInput").value); }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdItems.length) { cmdSel = (cmdSel - 1 + cmdItems.length) % cmdItems.length; renderCmdList($("#cmdInput").value); }
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      runCmd(cmdSel);
    }
  }

  $("#cmdBtn").onclick = openCmd;
  $("#cmdModal").onclick = (e) => { if (e.target === $("#cmdModal")) closeCmd(); };
  $("#cmdInput").addEventListener("input", (e) => { cmdSel = 0; renderCmdList(e.target.value); });
  $("#cmdList").onclick = (e) => {
    const btn = e.target.closest("[data-ci]");
    if (btn) runCmd(Number(btn.dataset.ci));
  };

  /* ---------- Mini Games ---------- */
  const GB = (id) => ls("hr-g-" + id, 0);
  const GAME_ICONS = {
    rain: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 16.2A4.5 4.5 0 0 0 17.5 8h-1.8A7 7 0 1 0 4 14.9"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>`,
    keys: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    scr: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`,
    race: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
    fuse: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="7"/><path d="M12 7V3"/><path d="M15 4l2-2"/></svg>`,
    echo: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    astro: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L15 8l6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z"/></svg>`,
    rhythm: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    blitz: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    chain: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    boss: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    siege: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    sniper: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/></svg>`,
    hero: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="8" y1="4" x2="8" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="16" y1="4" x2="16" y2="20"/></svg>`,
    duel: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    blank: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>`,
    bug: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    ladder: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="16" y2="21"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="14" x2="16" y2="14"/></svg>`,
    cats: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`
  };

  const GAMES = [
    {
      id: "rain",
      tag: "Arcade",
      name: "Word Rain",
      d: "Words fall from the sky. Type them cleanly before they touch the red line. 3 lives, escalating speed."
    },
    {
      id: "keys",
      tag: "Reflex",
      name: "Key Rush",
      d: "Hit the highlighted key as fast as possible. Build combos for huge multipliers in 30 seconds."
    },
    {
      id: "scr",
      tag: "Puzzle",
      name: "Unscramble",
      d: "Letters arrive scrambled. Type the real word! Press ? for a hint or Enter to skip. 45 seconds."
    },
    {
      id: "race",
      tag: "Speed",
      name: "Bot Race",
      d: "Sprint a full sentence against three bots calibrated to your personal average speed."
    },
    {
      id: "fuse",
      tag: "Survival",
      name: "Sudden Death",
      d: "Type each word before the fuse burns down. Zero mistakes allowed — every clear adds bonus time!"
    },
    {
      id: "echo",
      tag: "Memory",
      name: "Echo Type",
      d: "Memorize each flashed word before it blurs away, then type it cleanly from memory. 45 seconds."
    },
    {
      id: "astro",
      tag: "Defense",
      name: "Asteroid Defense",
      d: "Lock on to incoming word-asteroids and fire your turret laser to shatter them before impact."
    },
    {
      id: "rhythm",
      tag: "Rhythm",
      name: "Rhythm Pulse",
      d: "Strike the approaching key tiles right inside the hit zone on the beat for Perfect combos."
    },
    {
      id: "blitz",
      tag: "Brain",
      name: "Brain Blitz",
      d: "Solve rapid mental math and word opposites by typing the answer as fast as you can. 45 seconds."
    },
    {
      id: "chain",
      tag: "Speed",
      name: "Word Chain",
      d: "Every next word starts with the previous word's final letter! Ride the chain for 45 seconds."
    },
    {
      id: "boss",
      tag: "Action",
      name: "Boss Battle",
      d: "Defeat RPG typing bosses by striking attack words and typing Shield words to block strikes."
    },
    {
      id: "siege",
      tag: "Defense",
      name: "3-Lane Siege",
      d: "Hold 3 horizontal lanes against marching words; type golden Freeze or Blast power-ups!"
    },
    {
      id: "sniper",
      tag: "Reflex",
      name: "Target Sniper",
      d: "Lock onto shrinking bullseye word targets and clear them fast for big precision bonuses."
    },
    {
      id: "hero",
      tag: "Rhythm",
      name: "Home-Row Hero",
      d: "8-column tile waterfall aligned to your home-row fingers. Strike tiles inside the key row!"
    },
    {
      id: "duel",
      tag: "Speed",
      name: "Ghost Duel",
      d: "Race side-by-side against an exact recorded replay of your own fastest duel run."
    },
    {
      id: "blank",
      tag: "Puzzle",
      name: "Fill-the-Blank",
      d: "Words appear with missing underscores. Complete the full word from context in 45 seconds."
    },
    {
      id: "bug",
      tag: "Brain",
      name: "Bug Hunter",
      d: "Spot the typo in each code snippet and type the corrected keyword to patch the bug!"
    },
    {
      id: "ladder",
      tag: "Puzzle",
      name: "Word Ladder",
      d: "Morph one 4-letter word into the target word one letter at a time across each rung."
    },
    {
      id: "cats",
      tag: "Brain",
      name: "Category Sprint",
      d: "A category flashes — type as many matching words as you can without repeating! 45 seconds."
    }
  ];

  let activeGameTag = "All";
  function menu() {
    const fEl = $("#gameFilters");
    const tags = ["All", ...new Set(GAMES.map((g) => g.tag))];
    fEl.innerHTML = "";
    tags.forEach((tag) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = tag;
      b.className = activeGameTag === tag ? "on" : "";
      b.onclick = () => {
        activeGameTag = tag;
        menu();
      };
      fEl.append(b);
    });
    const list = activeGameTag === "All" ? GAMES : GAMES.filter((g) => g.tag === activeGameTag);
    $("#gm").innerHTML = list.map((g) => `
      <button class="gc" data-g="${g.id}" type="button">
        <div>
          <div class="gc-head">
            <span class="gc-ico">${GAME_ICONS[g.id] || ""}</span>
            <span class="gc-tag">${esc(g.tag || "Game")}</span>
          </div>
          <h3>${esc(g.name)}</h3>
          <p>${esc(g.d)}</p>
        </div>
        <div class="gc-foot">
          <span>Best: ${GB(g.id)}</span>
          <span>Play →</span>
        </div>
      </button>`).join("");
  }

  $("#gm").onclick = (e) => {
    const b = e.target.closest("[data-g]");
    if (b) play(b.dataset.g);
  };
  $("#gAgain").onclick = () => play(G.id);
  $("#gBack").onclick = () => go("games");

  const hud = (l, ll) => {
    $("#gS").textContent = gs.score;
    if (l != null) {
      $("#gL").textContent = l;
      $("#gLl").textContent = ll;
    }
  };

  function stopG() {
    cancelAnimationFrame(raf);
    clearInterval(gt);
    if (gs) gs.over = true;
    if (G && G.cleanup) G.cleanup();
    G = null;
  }

  const setGameTip = (html) => {
    const el = $("#gTip");
    if (el) el.innerHTML = html;
  };
  const keyHintText = (ch) => {
    if (!ch) return "Keep typing!";
    const base = ch === " " ? "space" : SH[ch] || ch.toLowerCase();
    const finger = FN[keyF[base]] || "any finger";
    return `Hint: press <b>${esc(ch === " " ? "Space" : ch)}</b> (${finger})`;
  };
  function triggerGameHint() {
    if (!G || gs.over) return;
    if (G.hint) G.hint();
  }
  $("#gHintBtn").onclick = (e) => {
    e.currentTarget.blur();
    triggerGameHint();
    $("#arena").focus({ preventScroll: true });
  };

  function play(id) {
    stopG();
    G = GAMES.find((g) => g.id === id);
    V = "game";
    if (document.activeElement) document.activeElement.blur();
    ["menu", "stats", "play", "result", "lessons"].forEach((i) => ($("#" + i).hidden = true));
    $("#game").hidden = false;
    $("#tctl").hidden = true;
    $("#custBox").hidden = true;
    $("#lessonBanner").hidden = true;

    gs = { score: 0, over: false };
    $("#gT").textContent = G.name;
    $("#gB").textContent = GB(id);
    hud("–", " ");
    setGameTip(esc(G.d) + ' · Click <b>Hint (?)</b> anytime.');
    G.hint = null;
    G.cleanup = null;
    const ar = $("#arena");
    ar.className = "";
    ar.innerHTML = "";
    G.init();
    ar.focus({ preventScroll: true });
    nav();
  }

  function end(msg) {
    cancelAnimationFrame(raf);
    clearInterval(gt);
    gs.over = true;
    const b = GB(G.id);
    const nb = gs.score > b;
    if (nb) lsSet("hr-g-" + G.id, gs.score);
    logRun();
    $("#gB").textContent = Math.max(b, gs.score);
    const o = document.createElement("div");
    o.className = "ov";
    o.innerHTML = `<div><h2>${gs.score}</h2><p>${esc(msg)}${nb ? " <strong>New best!</strong>" : ""}</p><p class="tip">Press Enter to play again · Esc for menu</p></div>`;
    $("#arena").append(o);
  }

  function clock(sec, msg) {
    const e0 = performance.now() + sec * 1000;
    gt = setInterval(() => {
      const l = Math.max(0, Math.ceil((e0 - performance.now()) / 1000));
      hud(l, "seconds left");
      if (l <= 0) end(msg());
    }, 100);
  }

  function gameKey(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      go("games");
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey || !G || e.key === "Tab") return;
    if (gs.over) {
      if (e.key === "Enter") {
        e.preventDefault();
        play(G.id);
      }
      return;
    }
    if (e.key === "?") {
      e.preventDefault();
      triggerGameHint();
      return;
    }
    if (e.key.length === 1 || e.key === "Backspace" || e.key === "Enter") {
      e.preventDefault();
      G.key(e);
    }
  }

  /* 1. Word Rain */
  GAMES[0].init = () => {
    const ar = $("#arena");
    const H = ar.clientHeight || 340;
    const W = ar.clientWidth || 700;
    const E = WORDS.easy.filter((w) => w.length > 2 && w.length < 6);
    let ws = [], tg = null, lives = 3, kill = 0, sp = 0, last = performance.now();
    const lvl = () => 1 + ((kill / 8) | 0);
    const lh = () => hud("♥".repeat(lives) || "0", "lives · level " + lvl());
    ar.className = "rain";
    lh();

    const popScore = (x, y, pts) => {
      const p = document.createElement("div");
      p.className = "pop";
      p.textContent = "+" + pts;
      p.style.left = x + "px";
      p.style.top = y + "px";
      ar.append(p);
      setTimeout(() => p.remove(), 550);
    };

    const loop = (t) => {
      const dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      sp -= dt;
      if (sp <= 0) {
        sp = Math.max(0.75, 2.35 - lvl() * 0.18);
        const w =
          lvl() > 3 && Math.random() < 0.35
            ? WORDS.hard[(Math.random() * WORDS.hard.length) | 0]
            : E[(Math.random() * E.length) | 0];
        const e = document.createElement("div");
        e.className = "fw";
        e.textContent = w;
        ar.append(e);
        const maxX = Math.max(12, W - e.offsetWidth - 14);
        let x = Math.random() * maxX;
        // Avoid spawning directly on top of another high word
        for (let tries = 0; tries < 5; tries++) {
          const clash = ws.some((o) => o.y < 55 && Math.abs(o.x - x) < 90);
          if (!clash) break;
          x = Math.random() * maxX;
        }
        ws.push({ w, i: 0, e, x, y: -28 });
      }
      for (const o of ws.slice()) {
        o.y += dt * (35 + lvl() * 8.5);
        o.e.style.transform = `translate(${o.x}px,${o.y}px)`;
        if (o.y > H - 36) {
          o.e.remove();
          ws.splice(ws.indexOf(o), 1);
          if (tg === o) tg = null;
          lives--;
          beep(false);
          lh();
          if (lives <= 0) return end(`Out of lives at level ${lvl()} (${kill} words cleared).`);
        }
      }
      raf = requestAnimationFrame(loop);
    };

    G.key = (e) => {
      const c = e.key.toLowerCase();
      if (c.length !== 1) return;
      if (!tg) {
        tg = ws.filter((o) => o.w[0] === c).sort((a, b) => b.y - a.y)[0];
        if (!tg) { beep(false); return; }
        tg.e.classList.add("t");
      }
      if (c !== tg.w[tg.i]) { beep(false); return; }
      beep(true);
      tg.i++;
      tg.e.innerHTML = `<b>${esc(tg.w.slice(0, tg.i))}</b>${esc(tg.w.slice(tg.i))}`;
      if (tg.i === tg.w.length) {
        const pts = tg.w.length * 10 + lvl() * 5;
        gs.score += pts;
        kill++;
        popScore(tg.x + 12, tg.y, pts);
        tg.e.remove();
        ws.splice(ws.indexOf(tg), 1);
        tg = null;
        lh();
      }
    };
    G.hint = () => {
      const target = tg || ws.slice().sort((a, b) => b.y - a.y)[0];
      setGameTip(target ? `${keyHintText(target.w[target.i])} for "<b>${esc(target.w)}</b>"` : "Wait for the next falling word!");
    };
    raf = requestAnimationFrame(loop);
  };

  /* 2. Key Rush */
  GAMES[1].init = () => {
    const ar = $("#arena");
    let hits = 0, combo = 0, maxCombo = 0, cur = "", t0 = 0, rt = [];
    const pool = () => (hits < 10 ? "asdfjkl;" : hits < 25 ? "asdfghjklqweruiop" : "abcdefghijklmnopqrstuvwxyz");
    const draw = () => {
      const avgRt = rt.length ? Math.round(rt.reduce((a, b) => a + b, 0) / rt.length) + " ms avg" : "ready";
      ar.innerHTML = `
        <div class="big">${esc(cur)}</div>
        <p class="cen">${FN[keyF[cur]] || ""}</p>
        <p class="cen tip">Multiplier x${1 + ((combo / 5) | 0)} · Streak ${combo} · ${avgRt}</p>`;
    };
    const nx = () => {
      const p = pool();
      let k;
      do { k = p[(Math.random() * p.length) | 0]; } while (k === cur);
      cur = k;
      t0 = performance.now();
      draw();
    };
    G.key = (e) => {
      if (e.key.length !== 1) return;
      if (e.key.toLowerCase() === cur) {
        const r = performance.now() - t0;
        rt.push(r);
        hits++;
        combo++;
        maxCombo = Math.max(maxCombo, combo);
        gs.score += 10 * (1 + ((combo / 5) | 0)) + Math.max(0, Math.round((800 - r) / 40));
        beep(true);
        hud();
        nx();
      } else {
        combo = 0;
        beep(false);
        ar.classList.add("shk");
        setTimeout(() => ar.classList.remove("shk"), 150);
        draw();
      }
    };
    nx();
    G.hint = () => setGameTip(keyHintText(cur));
    clock(30, () => `${hits} hits · best streak ${maxCombo} · ${rt.length ? Math.round(rt.reduce((a, b) => a + b, 0) / rt.length) : 0} ms avg.`);
  };

  /* 3. Unscramble */
  GAMES[2].init = () => {
    const ar = $("#arena");
    const L = WORDS.easy.filter((w) => w.length > 3).concat(WORDS.hard.filter((w) => w.length < 9));
    let w = "", s = "", typed = "", n = 0, hintUsed = false;
    const draw = (bad) => {
      ar.innerHTML = `
        <div class="big" style="letter-spacing:.16em">${esc(s)}</div>
        <div class="ans${bad ? " bad" : ""}">${esc(typed) || "&nbsp;"}</div>
        <p class="cen tip">${hintUsed ? `Starts with "${w[0].toUpperCase()}" · ` : "Press ? for hint · "}Backspace edits · Enter skips</p>`;
    };
    const nx = () => {
      const p = w;
      do { w = L[(Math.random() * L.length) | 0]; } while (w === p);
      do { s = shuffle(w.split("")).join(""); } while (s === w);
      typed = "";
      hintUsed = false;
      draw();
    };
    G.key = (e) => {
      if (e.key === "Enter") { nx(); return; }
      if (e.key === "?") {
        hintUsed = true;
        if (!typed) typed = w[0];
        draw();
        return;
      }
      if (e.key === "Backspace") typed = typed.slice(0, -1);
      else if (/^[a-z]$/i.test(e.key)) typed += e.key.toLowerCase();
      else return;

      if (typed.length === w.length) {
        if (typed === w) {
          n++;
          gs.score += w.length * (hintUsed ? 7 : 12);
          beep(true);
          hud();
          nx();
          return;
        }
        beep(false);
        typed = "";
        draw(true);
        return;
      }
      draw();
    };
    nx();
    G.hint = () => {
      hintUsed = true;
      const revealLen = Math.min(w.length, typed.length + 1);
      typed = w.slice(0, revealLen);
      setGameTip(`Hint: starts with "<b>${esc(typed)}</b>" (${w.length} letters)`);
      draw();
    };
    clock(45, () => `${n} word${n === 1 ? "" : "s"} unscrambled.`);
  };

  /* 4. Bot Race */
  GAMES[3].init = () => {
    const ar = $("#arena");
    const T = QUOTES[(Math.random() * QUOTES.length) | 0];
    const h = ls("homerow-hist", []);
    const base = h.length ? h.reduce((a, b) => a + b, 0) / h.length : 35;
    const me = { n: "You", p: 0 };
    const bots = [["Ava", 0.82], ["Kit", 1.0], ["Bolt", 1.24]].map(([n, f]) => ({
      n,
      v: (Math.max(14, base * f) * 5) / 60,
      p: 0
    }));
    const all = [me, ...bots];
    let i = 0, t0 = 0, fin = 0;

    ar.innerHTML = `
      <div style="padding-top:.65rem">${all.map((r, k) => `<div class="lane"><span>${r.n}</span><div><i id="ln${k}"></i></div></div>`).join("")}</div>
      <div class="rt" id="rt"></div>
      <p class="cen tip" id="rh">Start typing to begin the race!</p>`;

    const sp = [...T].map((c) => {
      const e = document.createElement("span");
      e.textContent = c;
      return e;
    });
    $("#rt").append(...sp);
    sp[0].className = "cur";

    const bars = () => all.forEach((r, k) => ($("#ln" + k).style.width = Math.min(100, (r.p / T.length) * 100) + "%"));
    const loop = () => {
      const el = (performance.now() - t0) / 1000;
      bots.forEach((b) => {
        if (b.p < T.length) {
          b.p = Math.min(T.length, el * b.v);
          if (b.p >= T.length) fin++;
        }
      });
      bars();
      raf = requestAnimationFrame(loop);
    };

    G.key = (e) => {
      if (e.key.length !== 1) return;
      if (!t0) {
        t0 = performance.now();
        $("#rh").textContent = "";
        raf = requestAnimationFrame(loop);
      }
      if (e.key !== T[i]) {
        beep(false);
        const s = sp[i];
        s.classList.add("bad");
        setTimeout(() => s.classList.remove("bad"), 150);
        return;
      }
      beep(true);
      sp[i].className = "ok";
      i++;
      me.p = i;
      bars();
      const el = (performance.now() - t0) / 1000;
      const wpm = Math.round(i / 5 / (Math.max(el, 0.5) / 60));
      const rank = 1 + bots.filter((b) => b.p > me.p).length;
      hud(wpm, `wpm · ${["1st", "2nd", "3rd", "4th"][rank - 1]}`);
      if (i < T.length) {
        sp[i].className = "cur";
        return;
      }
      const place = fin + 1;
      gs.score = wpm + (5 - place) * 25;
      end(`You finished ${["1st", "2nd", "3rd", "4th"][place - 1]} at ${wpm} WPM.`);
    };
    G.hint = () => setGameTip(keyHintText(T[i]));
  };

  /* 5. Sudden Death (NEW) */
  GAMES[4].init = () => {
    const ar = $("#arena");
    const pool = WORDS.easy.filter((w) => w.length >= 3).concat(WORDS.hard);
    let w = "", pos = 0, cleared = 0, maxFuse = 5.5, fuse = 5.5, last = performance.now(), active = false;

    const render = () => {
      ar.innerHTML = `
        <div class="fuse-track"><div class="fuse-fill${fuse < 1.8 ? " low" : ""}" id="fuseBar" style="width:${Math.max(0, (fuse / maxFuse) * 100)}%"></div></div>
        <p class="cen tip" id="fuseTxt">${active ? `${fuse.toFixed(1)}s left` : "Type the first letter to ignite the fuse"}</p>
        <div class="big" style="padding-top:1.5rem;font-size:3.6rem"><span style="color:var(--acc)">${esc(w.slice(0, pos))}</span>${esc(w.slice(pos))}</div>
        <p class="cen tip">Zero mistakes allowed · Words cleared: ${cleared}</p>`;
    };

    const nextWord = () => {
      const prev = w;
      const list = cleared < 6 ? WORDS.easy.filter((x) => x.length >= 3 && x.length <= 6) : pool;
      do { w = list[(Math.random() * list.length) | 0]; } while (w === prev);
      pos = 0;
      maxFuse = Math.max(2.2, 5.5 - cleared * 0.12);
      fuse = Math.min(maxFuse, fuse + Math.max(1.2, w.length * 0.35));
      hud(cleared, "words cleared");
      render();
    };

    const loop = (t) => {
      const dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      if (active) {
        fuse -= dt;
        const bar = $("#fuseBar");
        const txt = $("#fuseTxt");
        if (bar) {
          bar.style.width = Math.max(0, (fuse / maxFuse) * 100) + "%";
          bar.classList.toggle("low", fuse < 1.8);
        }
        if (txt) txt.textContent = `${Math.max(0, fuse).toFixed(1)}s left`;
        if (fuse <= 0) {
          beep(false);
          return end(`Fuse burned out after ${cleared} word${cleared === 1 ? "" : "s"}.`);
        }
      }
      raf = requestAnimationFrame(loop);
    };

    G.key = (e) => {
      const c = e.key.toLowerCase();
      if (c.length !== 1) return;
      if (!active) {
        active = true;
        last = performance.now();
      }
      if (c !== w[pos]) {
        beep(false);
        return end(`Missed "${w[pos]}" on "${w}" after ${cleared} word${cleared === 1 ? "" : "s"}.`);
      }
      beep(true);
      pos++;
      if (pos === w.length) {
        cleared++;
        gs.score += w.length * 15;
        nextWord();
      } else {
        render();
      }
    };

    nextWord();
    fuse = maxFuse;
    render();
    G.hint = () => setGameTip(keyHintText(w[pos]));
    raf = requestAnimationFrame(loop);
  };

  /* 6. Echo Type (Memory Flash) */
  GAMES[5].init = () => {
    const ar = $("#arena");
    const pool = WORDS.easy.filter((w) => w.length >= 4).concat(WORDS.hard.filter((w) => w.length <= 10));
    let w = "", typed = "", hidden = false, solved = 0, streakMem = 0, memTimer = null;

    const render = (bad) => {
      ar.innerHTML = `
        <div class="echo-word${hidden ? " hidden-mem" : ""}">${esc(w)}</div>
        <div class="ans${bad ? " bad" : ""}">${esc(typed) || "&nbsp;"}</div>
        <p class="cen tip">${hidden ? "Type from memory!" : "Memorize it..."} · Streak ${streakMem} · Enter skips</p>`;
    };

    const next = () => {
      clearTimeout(memTimer);
      const prev = w;
      do { w = pool[(Math.random() * pool.length) | 0]; } while (w === prev);
      typed = "";
      hidden = false;
      render(false);
      const showMs = Math.max(850, Math.min(1800, w.length * 190));
      memTimer = setTimeout(() => {
        if (gs.over) return;
        hidden = true;
        render(false);
      }, showMs);
    };

    G.key = (e) => {
      if (e.key === "Enter") { streakMem = 0; next(); return; }
      if (e.key === "Backspace") { typed = typed.slice(0, -1); render(false); return; }
      if (!/^[a-z]$/i.test(e.key)) return;
      if (!hidden) hidden = true;
      typed += e.key.toLowerCase();
      if (typed.length === w.length) {
        if (typed === w) {
          solved++;
          streakMem++;
          gs.score += w.length * 12 + streakMem * 5;
          beep(true);
          hud();
          next();
          return;
        }
        streakMem = 0;
        beep(false);
        typed = "";
        hidden = false;
        render(true);
        clearTimeout(memTimer);
        memTimer = setTimeout(() => { if (!gs.over) { hidden = true; render(false); } }, 800);
        return;
      }
      render(false);
    };

    next();
    G.hint = () => {
      hidden = false;
      render(false);
      setGameTip(`Hint: flashing "<b>${esc(w)}</b>" briefly — ${w.length} letters`);
      clearTimeout(memTimer);
      memTimer = setTimeout(() => { if (!gs.over) { hidden = true; render(false); } }, 750);
    };
    G.cleanup = () => clearTimeout(memTimer);
    clock(45, () => {
      clearTimeout(memTimer);
      return `${solved} word${solved === 1 ? "" : "s"} recalled from memory.`;
    });
  };

  /* 7. Asteroid Defense */
  GAMES[6].init = () => {
    const ar = $("#arena");
    const H = ar.clientHeight || 340;
    const W = ar.clientWidth || 700;
    const pool = WORDS.easy.filter((w) => w.length >= 3 && w.length <= 6);
    let rocks = [], tg = null, shields = 3, wave = 1, kills = 0, sp = 0.2, last = performance.now();

    const turret = document.createElement("div");
    turret.className = "astro-turret";
    turret.textContent = "▶";
    ar.append(turret);

    const upd = () => hud("◆".repeat(shields) || "0", `shields · wave ${wave}`);
    upd();

    const fireLaser = (tx, ty) => {
      const dx = tx - 32;
      const dy = ty - H / 2;
      const len = Math.hypot(dx, dy);
      const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
      const beam = document.createElement("div");
      beam.className = "astro-laser";
      beam.style.width = len + "px";
      beam.style.transform = `rotate(${ang}deg)`;
      ar.append(beam);
      setTimeout(() => beam.remove(), 95);
    };

    const loop = (t) => {
      const dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      sp -= dt;
      if (sp <= 0) {
        sp = Math.max(0.75, 2.1 - wave * 0.16);
        const w = wave > 2 && Math.random() < 0.3 ? WORDS.hard[(Math.random() * WORDS.hard.length) | 0] : pool[(Math.random() * pool.length) | 0];
        const e = document.createElement("div");
        e.className = "fw astro";
        e.textContent = w;
        ar.append(e);
        const y = 26 + Math.random() * Math.max(40, H - 72);
        rocks.push({ w, i: 0, e, x: W + 10, y });
      }
      for (const r of rocks.slice()) {
        r.x -= dt * (48 + wave * 12);
        r.e.style.transform = `translate(${r.x}px, ${r.y}px)`;
        if (r.x <= 46) {
          r.e.remove();
          rocks.splice(rocks.indexOf(r), 1);
          if (tg === r) tg = null;
          shields--;
          beep(false);
          ar.classList.add("shk");
          setTimeout(() => ar.classList.remove("shk"), 150);
          upd();
          if (shields <= 0) return end(`Turret breached on wave ${wave} (${kills} asteroids shattered).`);
        }
      }
      raf = requestAnimationFrame(loop);
    };

    G.key = (e) => {
      const c = e.key.toLowerCase();
      if (c.length !== 1) return;
      if (!tg) {
        tg = rocks.filter((r) => r.w[0] === c).sort((a, b) => a.x - b.x)[0];
        if (!tg) { beep(false); return; }
        tg.e.classList.add("t");
      }
      if (c !== tg.w[tg.i]) { beep(false); return; }
      beep(true);
      fireLaser(tg.x + 16, tg.y + 14);
      tg.i++;
      tg.e.innerHTML = `<b>${esc(tg.w.slice(0, tg.i))}</b>${esc(tg.w.slice(tg.i))}`;
      if (tg.i === tg.w.length) {
        gs.score += tg.w.length * 12 + wave * 5;
        kills++;
        wave = 1 + ((kills / 7) | 0);
        tg.e.remove();
        rocks.splice(rocks.indexOf(tg), 1);
        tg = null;
        upd();
      }
    };
    G.hint = () => {
      const target = tg || rocks.slice().sort((a, b) => a.x - b.x)[0];
      setGameTip(target ? `${keyHintText(target.w[target.i])} for "<b>${esc(target.w)}</b>"` : "Wait for incoming asteroids!");
    };
    raf = requestAnimationFrame(loop);
  };

  /* 8. Rhythm Pulse */
  GAMES[7].init = () => {
    const ar = $("#arena");
    const keys = "asdfjkl;";
    ar.innerHTML = `
      <div class="rhythm-stage">
        <div class="judge-pop" id="rJudge">Hit keys inside the dashed zone!</div>
        <div class="rhythm-track" id="rTrack">
          <div class="hit-zone">HIT</div>
        </div>
        <p class="cen tip" id="rInfo">Combo: 0 · 30 seconds</p>
      </div>`;
    const track = $("#rTrack");
    const judge = $("#rJudge");
    const info = $("#rInfo");
    const W = track.clientWidth || 640;
    let notes = [], sp = 0.25, combo = 0, perfects = 0, last = performance.now();

    const loop = (t) => {
      const dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      sp -= dt;
      if (sp <= 0) {
        sp = Math.max(0.48, 0.92 - Math.min(0.35, combo * 0.01));
        const ch = keys[(Math.random() * keys.length) | 0];
        const el = document.createElement("div");
        el.className = "beat-note";
        el.textContent = ch;
        track.append(el);
        notes.push({ ch, x: W + 10, el });
      }
      for (const n of notes.slice()) {
        n.x -= dt * 215;
        n.el.style.transform = `translateX(${n.x}px)`;
        if (n.x < 24) {
          n.el.remove();
          notes.splice(notes.indexOf(n), 1);
          combo = 0;
          judge.textContent = "Missed!";
          info.textContent = `Combo: 0 · Perfects: ${perfects}`;
        }
      }
      raf = requestAnimationFrame(loop);
    };

    G.key = (e) => {
      const c = e.key.toLowerCase();
      if (c.length !== 1) return;
      // Hit zone spans roughly x = 64..128 (center ~96)
      const cand = notes.filter((n) => n.ch === c && n.x >= 44 && n.x <= 150).sort((a, b) => Math.abs(a.x - 86) - Math.abs(b.x - 86))[0];
      if (!cand) {
        combo = 0;
        beep(false);
        judge.textContent = "Off-beat";
        info.textContent = `Combo: 0 · Perfects: ${perfects}`;
        return;
      }
      const dist = Math.abs(cand.x - 82);
      const perf = dist <= 18;
      cand.el.remove();
      notes.splice(notes.indexOf(cand), 1);
      combo++;
      if (perf) perfects++;
      gs.score += (perf ? 30 : 15) + Math.min(25, combo * 2);
      beep(true);
      hud();
      judge.textContent = perf ? `PERFECT! ×${combo}` : `GOOD ×${combo}`;
      info.textContent = `Combo: ${combo} · Perfects: ${perfects}`;
    };

    G.hint = () => {
      const nextNote = notes.slice().sort((a, b) => a.x - b.x)[0];
      setGameTip(nextNote ? keyHintText(nextNote.ch) : "Watch the right side of the track for incoming key tiles.");
    };
    raf = requestAnimationFrame(loop);
    clock(30, () => `${perfects} Perfect hits!`);
  };

  /* 9. Brain Blitz */
  GAMES[8].init = () => {
    const ar = $("#arena");
    const OPP = [
      ["fast", "slow"], ["hot", "cold"], ["dark", "light"], ["up", "down"],
      ["open", "close"], ["hard", "soft"], ["early", "late"], ["true", "false"],
      ["big", "small"], ["loud", "quiet"], ["start", "stop"], ["high", "low"]
    ];
    let prompt = "", ans = "", typed = "", solved = 0;

    const genQ = () => {
      if (Math.random() < 0.6) {
        const a = 2 + ((Math.random() * 18) | 0);
        const b = 2 + ((Math.random() * 15) | 0);
        const sub = Math.random() < 0.4 && a > b;
        prompt = sub ? `${a} - ${b} = ?` : `${a} + ${b} = ?`;
        ans = String(sub ? a - b : a + b);
      } else {
        const [k, v] = OPP[(Math.random() * OPP.length) | 0];
        prompt = `Opposite of "${k}"`;
        ans = v;
      }
      typed = "";
      draw(false);
    };

    const draw = (bad) => {
      ar.innerHTML = `
        <div class="blitz-q">${esc(prompt)}</div>
        <div class="ans${bad ? " bad" : ""}">${esc(typed) || "&nbsp;"}</div>
        <p class="cen tip">Type the answer · Backspace edits · Enter skips · Solved: ${solved}</p>`;
    };

    G.key = (e) => {
      if (e.key === "Enter") { genQ(); return; }
      if (e.key === "Backspace") { typed = typed.slice(0, -1); draw(false); return; }
      if (!/^[a-z0-9]$/i.test(e.key)) return;
      typed += e.key.toLowerCase();
      if (typed === ans) {
        solved++;
        gs.score += 25 + ans.length * 5;
        beep(true);
        hud();
        genQ();
        return;
      }
      if (typed.length >= ans.length && typed !== ans) {
        beep(false);
        typed = "";
        draw(true);
        return;
      }
      draw(false);
    };

    genQ();
    G.hint = () => setGameTip(`Hint: answer has <b>${ans.length}</b> characters and starts with "<b>${esc(ans[0])}</b>"`);
    clock(45, () => `${solved} challenge${solved === 1 ? "" : "s"} solved.`);
  };

  /* 10. Word Chain */
  GAMES[9].init = () => {
    const ar = $("#arena");
    const bank = WORDS.easy.concat(WORDS.hard).filter((w) => w.length >= 3);
    const pickNext = (startChar, prevW) => {
      const matches = bank.filter((w) => w[0] === startChar && w !== prevW);
      const pool = matches.length ? matches : bank;
      return pool[(Math.random() * pool.length) | 0];
    };
    let prev = "", cur = bank[(Math.random() * bank.length) | 0];
    let nxt = pickNext(cur[cur.length - 1], cur);
    let pos = 0, links = 0, combo = 0;

    const render = () => {
      const linkInfo = prev
        ? `Linked from "${esc(prev.slice(0, -1))}<b>${esc(prev.slice(-1))}</b>"`
        : "Type the word to start the chain!";
      ar.innerHTML = `
        <div class="chain-prev">${linkInfo}</div>
        <div class="big" style="padding-top:1.1rem;font-size:3.5rem"><span style="color:var(--acc)">${esc(cur.slice(0, pos))}</span>${esc(cur.slice(pos))}</div>
        <p class="cen tip">Up next: <strong>${esc(nxt)}</strong> · Links: ${links} · Streak: ×${combo}</p>`;
    };

    G.key = (e) => {
      const c = e.key.toLowerCase();
      if (c.length !== 1) return;
      if (c !== cur[pos]) {
        combo = 0;
        beep(false);
        ar.classList.add("shk");
        setTimeout(() => ar.classList.remove("shk"), 150);
        render();
        return;
      }
      beep(true);
      pos++;
      if (pos === cur.length) {
        links++;
        combo++;
        gs.score += cur.length * 10 + combo * 4;
        prev = cur;
        cur = nxt;
        nxt = pickNext(cur[cur.length - 1], cur);
        pos = 0;
        hud();
      }
      render();
    };

    render();
    G.hint = () => setGameTip(keyHintText(cur[pos]));
    clock(45, () => `${links} chained word${links === 1 ? "" : "s"}.`);
  };

  /* 11. Boss Battle */
  GAMES[10].init = () => {
    const ar = $("#arena");
    const BOSSES = [
      { name: "Goblin Typist", hp: 100 },
      { name: "Syntax Serpent", hp: 140 },
      { name: "Iron Keyboard", hp: 180 },
      { name: "Quantum Core", hp: 230 }
    ];
    let stage = 0, hp = 100, maxHp = 100, lives = 3, atk = 0, streakB = 0;
    let word = "", pos = 0, isShield = false, last = performance.now();

    const nextWord = () => {
      isShield = atk > 65 && Math.random() < 0.6;
      const pool = isShield ? ["block", "guard", "parry", "shield", "dodge"] : WORDS.easy.filter((w) => w.length >= 4).concat(WORDS.hard.slice(0, 12));
      word = pool[(Math.random() * pool.length) | 0];
      pos = 0;
    };

    const render = () => {
      const b = BOSSES[Math.min(stage, BOSSES.length - 1)];
      ar.innerHTML = `
        <div class="boss-wrap">
          <div class="boss-hud">
            <strong>${esc(b.name)} (Lv.${stage + 1})</strong>
            <span>${hp} / ${maxHp} HP</span>
          </div>
          <div class="boss-bar-bg"><div class="boss-bar-fill" style="width:${Math.max(0, (hp / maxHp) * 100)}%"></div></div>
          <div class="boss-hud" style="font-size:.8rem;color:var(--mute)">
            <span>Boss Attack Charge</span>
            <span>Your HP: ${"♥".repeat(lives)}</span>
          </div>
          <div class="boss-bar-bg" style="height:6px"><div class="boss-atk-fill" id="bAtk" style="width:${Math.min(100, atk)}%"></div></div>
          <div class="boss-word${isShield ? " shield" : ""}">
            <span style="color:var(--acc)">${esc(word.slice(0, pos))}</span>${esc(word.slice(pos))}
          </div>
          <p class="cen tip">${isShield ? "SHIELD WORD — complete to reset boss attack!" : `Combo ×${streakB} · Type to deal damage`}</p>
        </div>`;
    };

    const loop = (t) => {
      const dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      atk += dt * (11 + stage * 2.2);
      const ab = $("#bAtk");
      if (ab) ab.style.width = Math.min(100, atk) + "%";
      if (atk >= 100) {
        atk = 0;
        lives--;
        streakB = 0;
        beep(false);
        ar.classList.add("shk");
        setTimeout(() => ar.classList.remove("shk"), 160);
        hud("♥".repeat(lives) || "0", `boss Lv.${stage + 1}`);
        if (lives <= 0) return end(`Fallen against ${BOSSES[Math.min(stage, BOSSES.length - 1)].name} (Lv.${stage + 1}).`);
        render();
      }
      raf = requestAnimationFrame(loop);
    };

    G.key = (e) => {
      const c = e.key.toLowerCase();
      if (c.length !== 1) return;
      if (c !== word[pos]) { streakB = 0; beep(false); render(); return; }
      beep(true);
      pos++;
      if (pos === word.length) {
        streakB++;
        if (isShield) {
          atk = 0;
          gs.score += 35;
        } else {
          const dmg = word.length * 6 + Math.min(20, streakB * 2);
          hp -= dmg;
          gs.score += dmg * 2;
        }
        if (hp <= 0) {
          stage++;
          const nb = BOSSES[Math.min(stage, BOSSES.length - 1)];
          maxHp = nb.hp + Math.max(0, stage - BOSSES.length + 1) * 40;
          hp = maxHp;
          atk = 0;
          gs.score += 100;
        }
        hud("♥".repeat(lives), `boss Lv.${stage + 1}`);
        nextWord();
      }
      render();
    };

    nextWord();
    hud("♥".repeat(lives), "boss Lv.1");
    render();
    G.hint = () => setGameTip(`${keyHintText(word[pos])} ${isShield ? "to block the boss!" : `for "<b>${esc(word)}</b>"`}`);
    raf = requestAnimationFrame(loop);
  };

  /* 12. 3-Lane Siege */
  GAMES[11].init = () => {
    const ar = $("#arena");
    ar.innerHTML = `<div class="siege-lanes" id="sLanes"><div class="siege-wall"></div><div class="siege-lane"></div><div class="siege-lane"></div><div class="siege-lane"></div></div>`;
    const lanes = [...ar.querySelectorAll(".siege-lane")];
    const W = ar.clientWidth || 700;
    const pool = WORDS.easy.filter((w) => w.length >= 3 && w.length <= 6);
    let mobs = [], tg = null, hp = 4, kills = 0, sp = 0.2, freezeUntil = 0, last = performance.now();
    const upd = () => hud("♥".repeat(hp) || "0", `wall · ${kills} cleared`);
    upd();

    const loop = (t) => {
      const dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      const frozen = t < freezeUntil;
      sp -= dt;
      if (sp <= 0) {
        sp = Math.max(0.75, 2.0 - kills * 0.03);
        const pwr = Math.random() < 0.14 ? (Math.random() < 0.5 ? "freeze" : "blast") : "";
        const w = pwr || pool[(Math.random() * pool.length) | 0];
        const ln = (Math.random() * 3) | 0;
        const el = document.createElement("div");
        el.className = "fw" + (pwr ? " pwr" : "");
        el.textContent = w;
        lanes[ln].append(el);
        mobs.push({ w, i: 0, el, x: W - 10, y: 26 + Math.random() * 30, pwr });
      }
      for (const m of mobs.slice()) {
        if (!frozen) m.x -= dt * (42 + kills * 1.1);
        m.el.style.transform = `translate(${m.x}px, ${m.y}px)`;
        if (m.x <= 24) {
          m.el.remove();
          mobs.splice(mobs.indexOf(m), 1);
          if (tg === m) tg = null;
          hp--;
          beep(false);
          upd();
          if (hp <= 0) return end(`Wall breached after ${kills} enemies cleared.`);
        }
      }
      raf = requestAnimationFrame(loop);
    };

    G.key = (e) => {
      const c = e.key.toLowerCase();
      if (c.length !== 1) return;
      if (!tg) {
        tg = mobs.filter((m) => m.w[0] === c).sort((a, b) => a.x - b.x)[0];
        if (!tg) { beep(false); return; }
        tg.el.classList.add("t");
      }
      if (c !== tg.w[tg.i]) { beep(false); return; }
      beep(true);
      tg.i++;
      tg.el.innerHTML = `<b>${esc(tg.w.slice(0, tg.i))}</b>${esc(tg.w.slice(tg.i))}`;
      if (tg.i === tg.w.length) {
        kills++;
        gs.score += tg.w.length * 12;
        const pwr = tg.pwr;
        tg.el.remove();
        mobs.splice(mobs.indexOf(tg), 1);
        tg = null;
        if (pwr === "freeze") freezeUntil = performance.now() + 2600;
        if (pwr === "blast") {
          const victims = mobs.slice().sort((a, b) => a.x - b.x).slice(0, 3);
          victims.forEach((v) => { v.el.remove(); mobs.splice(mobs.indexOf(v), 1); kills++; gs.score += 20; });
        }
        upd();
      }
    };
    G.hint = () => {
      const target = tg || mobs.slice().sort((a, b) => a.x - b.x)[0];
      setGameTip(target ? `${keyHintText(target.w[target.i])} for "<b>${esc(target.w)}</b>"` : "Watch all 3 lanes!");
    };
    raf = requestAnimationFrame(loop);
  };

  /* 13. Target Sniper */
  GAMES[12].init = () => {
    const ar = $("#arena");
    const H = ar.clientHeight || 340, W = ar.clientWidth || 700;
    const pool = WORDS.easy.filter((w) => w.length >= 3 && w.length <= 5);
    let targets = [], tg = null, hits = 0, misses = 0, sp = 0.2, last = performance.now();

    const loop = (t) => {
      const dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      sp -= dt;
      if (sp <= 0 && targets.length < 4) {
        sp = Math.max(0.65, 1.45 - hits * 0.02);
        const w = pool[(Math.random() * pool.length) | 0];
        const el = document.createElement("div");
        el.className = "sniper-tg";
        el.textContent = w;
        ar.append(el);
        const x = 24 + Math.random() * Math.max(60, W - 150);
        const y = 24 + Math.random() * Math.max(60, H - 80);
        el.style.left = x + "px";
        el.style.top = y + "px";
        targets.push({ w, i: 0, el, life: 4.0, max: 4.0 });
      }
      for (const o of targets.slice()) {
        o.life -= dt;
        const sc = Math.max(0.55, 0.55 + (o.life / o.max) * 0.55);
        o.el.style.transform = `scale(${sc})`;
        o.el.style.opacity = String(Math.max(0.25, o.life / o.max));
        if (o.life <= 0) {
          o.el.remove();
          targets.splice(targets.indexOf(o), 1);
          if (tg === o) tg = null;
          misses++;
        }
      }
      raf = requestAnimationFrame(loop);
    };

    G.key = (e) => {
      const c = e.key.toLowerCase();
      if (c.length !== 1) return;
      if (!tg) {
        tg = targets.filter((o) => o.w[0] === c).sort((a, b) => a.life - b.life)[0];
        if (!tg) { beep(false); return; }
        tg.el.classList.add("t");
      }
      if (c !== tg.w[tg.i]) { beep(false); return; }
      beep(true);
      tg.i++;
      tg.el.innerHTML = `<b>${esc(tg.w.slice(0, tg.i))}</b>${esc(tg.w.slice(tg.i))}`;
      if (tg.i === tg.w.length) {
        hits++;
        gs.score += Math.round(tg.w.length * 10 * (1 + tg.life / tg.max));
        tg.el.remove();
        targets.splice(targets.indexOf(tg), 1);
        tg = null;
        hud();
      }
    };

    G.hint = () => {
      const target = tg || targets.slice().sort((a, b) => a.life - b.life)[0];
      setGameTip(target ? `${keyHintText(target.w[target.i])} for "<b>${esc(target.w)}</b>"` : "Targets appear across the arena!");
    };
    raf = requestAnimationFrame(loop);
    clock(35, () => `${hits} bullseyes (${misses} escaped).`);
  };

  /* 14. Home-Row Hero */
  GAMES[13].init = () => {
    const ar = $("#arena");
    const row = currentRows()[2][0];
    const keys8 = [row[0], row[1], row[2], row[3], row[6], row[7], row[8], row[9]];
    ar.innerHTML = `<div class="hero-board">${keys8.map((k, i) => `<div class="hero-col" data-hc="${i}"><div class="hero-key-cap" id="hk${i}">${esc(k)}</div></div>`).join("")}</div>`;
    const cols = [...ar.querySelectorAll(".hero-col")];
    const H = ar.clientHeight || 340;
    let tiles = [], sp = 0.25, combo = 0, hits = 0, last = performance.now();

    const loop = (t) => {
      const dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      sp -= dt;
      if (sp <= 0) {
        sp = Math.max(0.36, 0.78 - Math.min(0.32, combo * 0.008));
        const col = (Math.random() * 8) | 0;
        const el = document.createElement("div");
        el.className = "hero-tile";
        el.textContent = keys8[col];
        cols[col].append(el);
        tiles.push({ col, ch: keys8[col], y: -28, el });
      }
      for (const tile of tiles.slice()) {
        tile.y += dt * (155 + Math.min(90, combo * 2));
        tile.el.style.transform = `translateY(${tile.y}px)`;
        if (tile.y > H - 14) {
          tile.el.remove();
          tiles.splice(tiles.indexOf(tile), 1);
          combo = 0;
        }
      }
      raf = requestAnimationFrame(loop);
    };

    G.key = (e) => {
      const c = e.key.toLowerCase();
      const colIdx = keys8.indexOf(c);
      if (colIdx < 0) return;
      const cap = $("#hk" + colIdx);
      if (cap) { cap.classList.add("hit"); setTimeout(() => cap.classList.remove("hit"), 110); }
      const cand = tiles.filter((t) => t.col === colIdx && t.y >= H - 95 && t.y <= H - 18).sort((a, b) => b.y - a.y)[0];
      if (!cand) { combo = 0; beep(false); return; }
      cand.el.remove();
      tiles.splice(tiles.indexOf(cand), 1);
      combo++;
      hits++;
      gs.score += 20 + Math.min(30, combo * 2);
      beep(true);
      hud();
    };

    G.hint = () => {
      const nxtTile = tiles.slice().sort((a, b) => b.y - a.y)[0];
      setGameTip(nxtTile ? keyHintText(nxtTile.ch) : `Home-row keys: <b>${esc(keys8.join(" "))}</b>`);
    };
    raf = requestAnimationFrame(loop);
    clock(35, () => `${hits} notes nailed.`);
  };

  /* 15. Ghost Duel */
  GAMES[14].init = () => {
    const ar = $("#arena");
    const T = QUOTES[0] + " " + QUOTES[1];
    const savedGhost = ls("hr-duel-ghost", null);
    const ghostEvents = savedGhost && savedGhost.text === T ? savedGhost.events : null;
    let i = 0, t0 = 0, ghostPos = 0, rec = [];

    ar.innerHTML = `
      <div style="padding-top:.7rem">
        <div class="lane"><span>You</span><div><i id="dYou"></i></div></div>
        <div class="lane"><span>${ghostEvents ? "PB Ghost" : "45w Ghost"}</span><div><i id="dGhost"></i></div></div>
      </div>
      <div class="rt" id="dRt"></div>
      <p class="cen tip" id="dHint">Type to start the Ghost Duel!</p>`;

    const sp = [...T].map((c) => { const s = document.createElement("span"); s.textContent = c; return s; });
    $("#dRt").append(...sp);
    sp[0].className = "cur";

    const updateBars = () => {
      $("#dYou").style.width = Math.min(100, (i / T.length) * 100) + "%";
      $("#dGhost").style.width = Math.min(100, (ghostPos / T.length) * 100) + "%";
    };

    const loop = () => {
      const el = performance.now() - t0;
      if (ghostEvents) {
        while (ghostPos < ghostEvents.length && ghostEvents[ghostPos] <= el) ghostPos++;
      } else {
        ghostPos = Math.min(T.length, Math.floor((el / 1000) * ((45 * 5) / 60)));
      }
      updateBars();
      raf = requestAnimationFrame(loop);
    };

    G.key = (e) => {
      if (e.key.length !== 1) return;
      if (!t0) { t0 = performance.now(); $("#dHint").textContent = ""; raf = requestAnimationFrame(loop); }
      if (e.key !== T[i]) {
        beep(false);
        const s = sp[i];
        s.classList.add("bad");
        setTimeout(() => s.classList.remove("bad"), 150);
        return;
      }
      beep(true);
      rec.push(Math.round(performance.now() - t0));
      sp[i].className = "ok";
      i++;
      updateBars();
      const elSec = (performance.now() - t0) / 1000;
      const wpm = Math.round(i / 5 / (Math.max(elSec, 0.4) / 60));
      hud(wpm, "wpm");
      if (i < T.length) { sp[i].className = "cur"; return; }
      const won = ghostPos < T.length;
      gs.score = wpm + (won ? 50 : 0);
      if (won || !ghostEvents) lsSet("hr-duel-ghost", { text: T, events: rec });
      end(won ? `You beat the ghost at ${wpm} WPM!` : `Ghost finished first — you hit ${wpm} WPM.`);
    };
    G.hint = () => setGameTip(keyHintText(T[i]));
  };

  /* 16. Fill-the-Blank */
  GAMES[15].init = () => {
    const ar = $("#arena");
    const L = WORDS.easy.filter((w) => w.length >= 5).concat(WORDS.hard.filter((w) => w.length <= 10));
    let w = "", masked = "", typed = "", solved = 0;

    const makeMask = (word) => {
      const arr = word.split("");
      const hide1 = 1 + ((Math.random() * Math.max(1, word.length - 2)) | 0);
      arr[hide1] = "_";
      if (word.length >= 7) {
        const hide2 = 1 + ((Math.random() * (word.length - 2)) | 0);
        arr[hide2] = "_";
      }
      return arr.join(" ");
    };

    const draw = (bad) => {
      ar.innerHTML = `
        <div class="big" style="font-size:2.9rem;letter-spacing:.08em">${esc(masked)}</div>
        <div class="ans${bad ? " bad" : ""}">${esc(typed) || "&nbsp;"}</div>
        <p class="cen tip">Type the full word · Backspace edits · Enter skips · Solved: ${solved}</p>`;
    };

    const next = () => {
      const p = w;
      do { w = L[(Math.random() * L.length) | 0]; } while (w === p);
      masked = makeMask(w);
      typed = "";
      draw(false);
    };

    G.key = (e) => {
      if (e.key === "Enter") { next(); return; }
      if (e.key === "Backspace") { typed = typed.slice(0, -1); draw(false); return; }
      if (!/^[a-z]$/i.test(e.key)) return;
      typed += e.key.toLowerCase();
      if (typed.length === w.length) {
        if (typed === w) { solved++; gs.score += w.length * 12; beep(true); hud(); next(); return; }
        beep(false); typed = ""; draw(true); return;
      }
      draw(false);
    };

    next();
    G.hint = () => {
      const nxt = w.slice(0, Math.min(w.length, typed.length + 1));
      setGameTip(`Hint: word is <b>${w.length}</b> letters and starts with "<b>${esc(nxt)}</b>"`);
    };
    clock(45, () => `${solved} word${solved === 1 ? "" : "s"} completed.`);
  };

  /* 17. Bug Hunter */
  GAMES[16].init = () => {
    const ar = $("#arena");
    const BUGS = [
      ["fucntion", "function", "fucntion init() {"],
      ["retrun", "return", "retrun total * 2;"],
      ["documnet", "document", "documnet.querySelector('#app')"],
      ["lengh", "length", "if (items.lengh > 0)"],
      ["asycn", "async", "asycn function fetchUser()"],
      ["improt", "import", "improt { ref } from 'vue';"],
      ["undefiend", "undefined", "if (val === undefiend)"],
      ["bolean", "boolean", "const flag: bolean = true;"],
      ["strnig", "string", "let name: strnig = 'Ada';"],
      ["awiat", "await", "const res = awiat load();"],
      ["flase", "false", "let ready = flase;"],
      ["consol", "console", "consol.log('ok');"]
    ];
    let cur = null, typed = "", fixed = 0;

    const next = () => {
      const p = cur;
      do { cur = BUGS[(Math.random() * BUGS.length) | 0]; } while (cur === p);
      typed = "";
      draw(false);
    };

    const draw = (bad) => {
      const [bug, , snip] = cur;
      const htmlSnip = esc(snip).replace(esc(bug), `<span class="bug-bad">${esc(bug)}</span>`);
      ar.innerHTML = `
        <div class="bug-snip">${htmlSnip}</div>
        <div class="ans${bad ? " bad" : ""}">${esc(typed) || "&nbsp;"}</div>
        <p class="cen tip">Type the fixed keyword · Enter skips · Patched: ${fixed}</p>`;
    };

    G.key = (e) => {
      if (e.key === "Enter") { next(); return; }
      if (e.key === "Backspace") { typed = typed.slice(0, -1); draw(false); return; }
      if (!/^[a-z]$/i.test(e.key)) return;
      typed += e.key.toLowerCase();
      const target = cur[1];
      if (typed === target) { fixed++; gs.score += target.length * 14; beep(true); hud(); next(); return; }
      if (typed.length >= target.length) { beep(false); typed = ""; draw(true); return; }
      draw(false);
    };

    next();
    G.hint = () => {
      const target = cur[1];
      const prefix = target.slice(0, Math.min(target.length, Math.max(2, typed.length + 1)));
      setGameTip(`Hint: replace "<b>${esc(cur[0])}</b>" with "<b>${esc(prefix)}...</b>"`);
    };
    clock(45, () => `${fixed} bug${fixed === 1 ? "" : "s"} patched.`);
  };

  /* 18. Word Ladder */
  GAMES[17].init = () => {
    const ar = $("#arena");
    const LADDERS = [
      ["cold", "cord", "word", "warm"],
      ["head", "heal", "teal", "tell", "tall"],
      ["play", "plan", "clan", "clap"],
      ["dark", "bark", "bare", "care", "core"],
      ["ship", "shop", "shot", "soot", "boot"],
      ["hand", "band", "sand", "land", "lane"],
      ["make", "cake", "care", "card", "hard"],
      ["fire", "hire", "here", "herd", "hero"]
    ];
    let chain = [], step = 1, typed = "", solved = 0;

    const next = () => {
      chain = LADDERS[(Math.random() * LADDERS.length) | 0];
      step = 1;
      typed = "";
      draw(false);
    };

    const draw = (bad) => {
      const stepsHtml = chain.map((w, idxL) => {
        if (idxL < step) return `<span>${esc(w)}</span>`;
        if (idxL === step) return `<span class="cur">____</span>`;
        if (idxL === chain.length - 1) return `<span class="goal">${esc(w)}</span>`;
        return `<span class="goal">????</span>`;
      }).join(" → ");
      ar.innerHTML = `
        <div class="ladder-steps">${stepsHtml}</div>
        <div class="ans${bad ? " bad" : ""}">${esc(typed) || "&nbsp;"}</div>
        <p class="cen tip">Change 1 letter from "${esc(chain[step - 1])}" toward "${esc(chain[chain.length - 1])}" · Enter skips</p>`;
    };

    G.key = (e) => {
      if (e.key === "Enter") { next(); return; }
      if (e.key === "Backspace") { typed = typed.slice(0, -1); draw(false); return; }
      if (!/^[a-z]$/i.test(e.key)) return;
      typed += e.key.toLowerCase();
      const target = chain[step];
      if (typed.length === 4) {
        if (typed === target) {
          beep(true);
          gs.score += 30;
          step++;
          typed = "";
          if (step >= chain.length) { solved++; gs.score += 50; hud(); next(); return; }
          hud();
          draw(false);
          return;
        }
        beep(false);
        typed = "";
        draw(true);
        return;
      }
      draw(false);
    };

    next();
    G.hint = () => {
      const prevW = chain[step - 1];
      const nextW = chain[step];
      let diffPos = 0;
      for (let k = 0; k < 4; k++) if (prevW[k] !== nextW[k]) diffPos = k;
      setGameTip(`Hint: change letter #${diffPos + 1} of "<b>${esc(prevW)}</b>" to "<b>${esc(nextW[diffPos])}</b>"`);
    };
    clock(60, () => `${solved} ladder${solved === 1 ? "" : "s"} climbed.`);
  };

  /* 19. Category Sprint */
  GAMES[18].init = () => {
    const ar = $("#arena");
    const CATS = [
      ["Fruits", ["apple", "mango", "grape", "peach", "berry", "melon", "lemon", "plum", "pear", "kiwi", "banana", "orange"]],
      ["Colors", ["red", "blue", "green", "gold", "pink", "black", "white", "cyan", "amber", "teal", "violet", "indigo"]],
      ["Animals", ["tiger", "wolf", "eagle", "whale", "zebra", "otter", "fox", "bear", "shark", "panda", "koala", "lion"]],
      ["JS Keywords", ["const", "let", "async", "await", "return", "class", "import", "export", "while", "switch", "break", "typeof"]],
      ["Space", ["star", "moon", "mars", "comet", "orbit", "solar", "nova", "quasar", "nebula", "venus", "saturn", "galaxy"]]
    ];
    let cat = null, used = new Set(), typed = "", wordsOk = 0;

    const nextCat = () => {
      const p = cat;
      do { cat = CATS[(Math.random() * CATS.length) | 0]; } while (cat === p);
      used = new Set();
      typed = "";
      draw(false);
    };

    const draw = (bad) => {
      ar.innerHTML = `
        <div class="big" style="padding-top:1.5rem;font-size:2.6rem">${esc(cat[0])}</div>
        <div class="ans${bad ? " bad" : ""}">${esc(typed) || "&nbsp;"}</div>
        <div class="cat-chips">${[...used].map((u) => `<span>${esc(u)}</span>`).join("")}</div>
        <p class="cen tip">Type matching words · Enter switches category · Found: ${wordsOk}</p>`;
    };

    G.key = (e) => {
      if (e.key === "Enter") { nextCat(); return; }
      if (e.key === "Backspace") { typed = typed.slice(0, -1); draw(false); return; }
      if (!/^[a-z]$/i.test(e.key)) return;
      typed += e.key.toLowerCase();
      if (cat[1].includes(typed) && !used.has(typed)) {
        used.add(typed);
        wordsOk++;
        gs.score += typed.length * 10 + used.size * 5;
        beep(true);
        hud();
        typed = "";
        if (used.size >= 6) nextCat();
        else draw(false);
        return;
      }
      draw(false);
    };

    nextCat();
    G.hint = () => {
      const avail = cat[1].filter((x) => !used.has(x));
      if (!avail.length) return setGameTip("All words found! Switching soon.");
      const pick = avail[0];
      setGameTip(`Hint: try "<b>${esc(pick.slice(0, 2))}...</b>" (${pick.length} letters)`);
    };
    clock(45, () => `${wordsOk} category words found.`);
  };

  /* ---------- Action Button Bindings ---------- */
  $("#shuffleBtn").onclick = (e) => {
    e.currentTarget.blur();
    practiceWordsOverride = null;
    reset();
  };
  $("#finishZenBtn").onclick = (e) => {
    e.currentTarget.blur();
    if (started && !done) finish();
  };
  $("#again").onclick = (e) => {
    e.currentTarget.blur();
    reset();
  };
  $("#restartBtn").onclick = (e) => {
    e.currentTarget.blur();
    reset();
  };
  $("#logoBtn").onclick = (e) => {
    e.currentTarget.blur();
    activeLesson = null;
    practiceWordsOverride = null;
    go("test");
  };
  $("#pauseBtn").onclick = (e) => {
    e.currentTarget.blur();
    setPaused(!paused);
  };
  $("#resumeBtn").onclick = () => setPaused(false);
  $("#pauseRestartBtn").onclick = () => reset();
  $("#drill").onclick = (e) => {
    e.currentTarget.blur();
    activeLesson = null;
    practiceWordsOverride = null;
    S.mode = "drill";
    save();
    renderModeControls();
    reset();
  };

  /* ---------- Boot ---------- */
  themes();
  renderModeControls();
  toggles();
  applyVisualPrefs();
  go("test");
})();
