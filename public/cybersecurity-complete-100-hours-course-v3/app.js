/**
 * MindLyft AI × C3iHub (IIT Kanpur) · Advanced Visual & Interactive Controller
 */
(function () {
  "use strict";

  const LEAD_CONFIG = {
    sheetTab: "cybersecurity-complete-100-hours-course",
    pageSlug: "cybersecurity-complete-100-hours-course-v3",
    pageSubject: "New Lead | Cybersecurity 100-Hours Course (v3)",
    googleScriptUrl:
      window.MINDLYFT_IIT_GOOGLE_SCRIPT_URL ||
      "https://script.google.com/macros/s/AKfycbwTDiHsb-zvqy5mdb9h4bvbI_B0Rz8iMIwym9KTgNqbSK9hXDWxH2OGyO98vkkSY3Y/exec",
    whatsappNumber: "917020936368"
  };

  const UTM_KEYS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "utm_id",
    "gclid",
    "campaign_id",
    "adset_id",
    "ad_id",
    "placement",
    "fbclid"
  ];
  const UTM_STORAGE_KEY = "mindlyft_utm_params";

  function captureUtmParams() {
    let saved = {};
    try {
      const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
      if (raw) saved = JSON.parse(raw) || {};
    } catch (_) {}

    const urlParams = new URLSearchParams(window.location.search);
    let updated = false;

    UTM_KEYS.forEach((key) => {
      const val = urlParams.get(key);
      if (val !== null && val.trim() !== "") {
        saved[key] = val.trim();
        updated = true;
      }
    });

    if (!saved.landing_page) {
      saved.landing_page = window.location.href;
      updated = true;
    }
    if (!saved.referrer && document.referrer) {
      saved.referrer = document.referrer;
      updated = true;
    }

    if (updated) {
      try {
        sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(saved));
      } catch (_) {}
    }
    return saved;
  }

  captureUtmParams();

  // --- Interactive Hero Cyber Topology Canvas ---
  const canvas = document.getElementById("cyberMeshCanvas");
  const heroStage = document.getElementById("heroStage");
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && heroStage && !prefersReduced) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const pointer = { x: -999, y: -999 };
    const nodes = [];
    const NODE_COUNT = 34;

    function resizeCanvas() {
      width = heroStage.clientWidth;
      height = heroStage.clientHeight;
      canvas.width = width;
      canvas.height = height;
    }

    function initNodes() {
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: 1.8 + Math.random() * 1.9,
          hue: i % 2 === 0 ? "152, 104, 248" : "88, 168, 248"
        });
      }
    }

    resizeCanvas();
    initNodes();
    window.addEventListener("resize", () => {
      resizeCanvas();
      initNodes();
    });

    heroStage.addEventListener("mousemove", (e) => {
      const rect = heroStage.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });
    heroStage.addEventListener("mouseleave", () => {
      pointer.x = -999;
      pointer.y = -999;
    });

    function drawMesh() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            ctx.strokeStyle = `rgba(${a.hue}, ${(1 - dist / 150) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pd < 175) {
          ctx.strokeStyle = `rgba(200, 184, 248, ${(1 - pd / 175) * 0.55})`;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(${a.hue}, 0.72)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(drawMesh);
    }
    requestAnimationFrame(drawMesh);
  }

  // --- Scroll Progress & Active Nav ---
  const scrollProgress = document.getElementById("scrollProgress");
  const navLinks = document.querySelectorAll(".main-nav a[data-nav]");
  const trackedSections = document.querySelectorAll("[data-section]");

  function onScroll() {
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      scrollProgress.style.width = pct + "%";
    }

    let current = "";
    trackedSections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 150) {
        current = sec.getAttribute("data-section") || "";
      }
    });
    navLinks.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("data-nav") === current);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // --- Scroll Reveal ---
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // --- Mobile Drawer ---
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = !mobileDrawer.hidden;
      mobileDrawer.hidden = open;
      mobileMenuBtn.setAttribute("aria-expanded", String(!open));
    });
    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function animateSwap(el) {
    if (!el || prefersReduced) return;
    el.classList.remove("is-animating");
    void el.offsetWidth;
    el.classList.add("is-animating");
  }

  // --- Hero Interactive Track Explorer Synced to Lead Form ---
  const HERO_TRACKS = {
    soc: {
      name: "SOC Analyst",
      role: "Detect live intrusions 24×7, investigate SIEM alerts & protect enterprise networks",
      labs: "Palo Alto NGFW · Splunk · Wazuh"
    },
    vapt: {
      name: "Ethical Hacking",
      role: "Test banking apps & APIs ethically, find flaws & write recruiter-ready VAPT reports",
      labs: "Burp Suite Pro · OWASP · SQLMap"
    },
    ai: {
      name: "Cloud & AI Security",
      role: "Secure AWS cloud permissions & red-team enterprise AI against data leaks",
      labs: "AWS IAM/KMS · PyRIT · ISO 42001"
    }
  };

  let activeHeroTrack = "soc";
  let activeHeroGoal = "Syllabus PDF";

  const hfTabs = document.querySelectorAll(".hf-tab");
  const goalPills = document.querySelectorAll(".goal-pill");
  const heroTrackPreview = document.getElementById("heroTrackPreview");
  const formSyncPill = document.getElementById("formSyncPill");
  const heroIntentInput = document.getElementById("heroIntentInput");
  const heroSubmitBtn = document.getElementById("heroSubmitBtn");

  function renderHeroInteractive() {
    const t = HERO_TRACKS[activeHeroTrack];
    if (!t) return;

    hfTabs.forEach((tab) => {
      const match = tab.getAttribute("data-track") === activeHeroTrack;
      tab.classList.toggle("active", match);
      tab.setAttribute("aria-selected", String(match));
    });
    goalPills.forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-goal") === activeHeroGoal);
    });

    const roleEl = document.getElementById("hfRoleLine");
    const labsEl = document.getElementById("hfLabsLine");
    if (roleEl) roleEl.textContent = t.role;
    if (labsEl) labsEl.textContent = t.labs;
    if (formSyncPill) formSyncPill.textContent = `✓ Track Selected: ${t.name}`;
    if (heroIntentInput) heroIntentInput.value = `${t.name} | ${activeHeroGoal}`;

    if (heroSubmitBtn) {
      if (activeHeroGoal === "Lab Visit") {
        heroSubmitBtn.textContent = `Book Free Akurdi Lab Visit (${t.name}) →`;
      } else if (activeHeroGoal === "Placement & Career Call") {
        heroSubmitBtn.textContent = `Get 1:1 ${t.name} Career & Job Call →`;
      } else {
        heroSubmitBtn.textContent = `Unlock ${t.name} Syllabus PDF →`;
      }
    }
  }

  hfTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeHeroTrack = tab.getAttribute("data-track") || "soc";
      renderHeroInteractive();
      animateSwap(heroTrackPreview);
      animateSwap(formSyncPill);
    });
  });

  goalPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeHeroGoal = pill.getAttribute("data-goal") || "Syllabus PDF";
      renderHeroInteractive();
    });
  });

  // --- 01: Core Cybersecurity Domains Explorer ---
  const DOMAINS = {
    offense: {
      tag: "OFFENSIVE TESTING · MODULES 05 & 06",
      title: "Find & Fix App Flaws Before Attackers Exploit Them",
      lead: "Every banking app, SaaS product, and payment API requires signed security testing before launch, creating steady demand for practical VAPT testers.",
      actions: [
        "Test Login & API Access Rules",
        "Exploit DVWA & Juice Shop",
        "Publish Verified VAPT Reports"
      ],
      tools: "Burp Suite Pro · SQLMap · OWASP · OSINT",
      role: "VAPT Engineer / Junior Pentester"
    },
    defense: {
      tag: "24×7 DEFENSE & IR · MODULES 02, 08 & 09",
      title: "Detect Intrusions Early & Investigate Incidents Fast",
      lead: "Global SOC providers, banks, and consulting firms hire analysts who can read live SIEM logs, configure firewalls, and contain real threats.",
      actions: [
        "Configure Palo Alto Rules",
        "Hunt Threats in Splunk SIEM",
        "Run Memory & Disk Triage"
      ],
      tools: "Palo Alto NGFW · Splunk SIEM · Wazuh · Volatility 3",
      role: "SOC Analyst / Incident Responder"
    },
    ai: {
      tag: "MODERN INFRASTRUCTURE · MODULES 03, 04 & 07",
      title: "Protect Cloud Workloads & Enterprise AI Deployments",
      lead: "As companies adopt AWS and enterprise LLMs, teams need specialists who can lock down cloud permissions and audit AI safety.",
      actions: [
        "Harden AWS IAM & S3",
        "Red-Team LLM Prompts",
        "Map ISO 27001 & 42001"
      ],
      tools: "AWS IAM/KMS · Microsoft PyRIT · ISO 42001",
      role: "Cloud Security / AI Governance Analyst"
    }
  };

  const domainStage = document.querySelector(".domain-stage");
  const domainCards = document.querySelectorAll(".domain-card");
  domainCards.forEach((card) => {
    card.addEventListener("click", () => {
      const key = card.getAttribute("data-domain");
      const d = DOMAINS[key];
      if (!d) return;

      domainCards.forEach((c) => {
        const match = c === card;
        c.classList.toggle("active", match);
        c.setAttribute("aria-selected", String(match));
      });

      document.getElementById("domTag").textContent = d.tag;
      document.getElementById("domTitle").textContent = d.title;
      document.getElementById("domLead").textContent = d.lead;
      document.getElementById("domAct1").textContent = d.actions[0];
      document.getElementById("domAct2").textContent = d.actions[1];
      document.getElementById("domAct3").textContent = d.actions[2];
      document.getElementById("domTools").textContent = d.tools;
      document.getElementById("domRole").textContent = d.role;
      animateSwap(domainStage);
    });
  });

  // --- 02: Visual Career Trajectory ---
  const LADDER = {
    fresher: {
      start: "Your Tech / Grad Base",
      startSub: "No prior security needed",
      train: "60+ Labs & Capstone",
      trainSub: "C3iHub + Post-Course Labs",
      entry: "SOC Analyst / Jr. VAPT",
      entrySub: "Interview & referral ready",
      future: "Cloud / AI Sec Lead",
      futureSub: "Long-term specialization",
      note: "Best Path: Start with Level 1 fundamentals and move into live SOC & VAPT drills.",
      cta: "Get Roadmap for Fresh Grads →",
      intent: "Pathfinder Fresher Roadmap"
    },
    dev: {
      start: "Code & API Experience",
      startSub: "Software or QA background",
      train: "API VAPT + AWS + AI Sec",
      trainSub: "Burp Suite + PyRIT labs",
      entry: "AppSec / VAPT Engineer",
      entrySub: "Product & FinTech teams",
      future: "DevSecOps Architect",
      futureSub: "Security engineering lead",
      note: "Best Path: Leverage your coding roots to specialize in Web/API VAPT and Cloud Security.",
      cta: "Get Roadmap for Software & QA →",
      intent: "Pathfinder Developer/QA Roadmap"
    },
    infra: {
      start: "Systems & Network Ops",
      startSub: "IT support or admin roots",
      train: "Firewalls + SIEM + DFIR",
      trainSub: "Palo Alto + Splunk + Wazuh",
      entry: "SOC Tier 2 / IR Engineer",
      entrySub: "Enterprise SOC & MSSPs",
      future: "Threat Hunting Lead",
      futureSub: "SOC operations manager",
      note: "Best Path: Convert infrastructure experience into Palo Alto firewall and Splunk SIEM mastery.",
      cta: "Get Roadmap for IT & Network →",
      intent: "Pathfinder IT/Network Roadmap"
    },
    lead: {
      start: "Tech Lead / Mgmt Base",
      startSub: "Project or system leadership",
      train: "GRC + ISO 42001 + AI Risk",
      trainSub: "Governance & oversight labs",
      entry: "AI Governance / GRC Lead",
      entrySub: "Audit & compliance strategy",
      future: "Security Architect / CISO",
      futureSub: "Executive security track",
      note: "Best Path: Pair enterprise risk frameworks (ISO 27001, ISO 42001) with practical lab oversight.",
      cta: "Get Roadmap for Leads & Managers →",
      intent: "Pathfinder Lead/Manager Roadmap"
    }
  };

  const pfPills = document.querySelectorAll(".pf-pill");
  const vlNodes = document.querySelectorAll(".vl-node");
  const ladderTrackFill = document.getElementById("ladderTrackFill");

  let activeBg = "fresher";
  let activeStage = 2;

  const STAGE_NOTES = {
    1: (d) => `Stage 01: Starting from ${d.start} (${d.startSub}).`,
    2: (d) => `Stage 02: Complete ${d.train} with continued post-course live lab access.`,
    3: (d) => `Stage 03: Target ${d.entry} roles backed by 13+ company tie-ups & mock interviews.`,
    4: (d) => `Stage 04: Grow toward ${d.future} (${d.futureSub}).`
  };

  function renderLadder() {
    const d = LADDER[activeBg];
    if (!d) return;

    pfPills.forEach((p) => p.classList.toggle("active", p.getAttribute("data-bg") === activeBg));
    vlNodes.forEach((n) => n.classList.toggle("is-selected", Number(n.getAttribute("data-stage")) === activeStage));
    if (ladderTrackFill) ladderTrackFill.style.width = `${activeStage * 25}%`;

    document.getElementById("vlStart").textContent = d.start;
    document.getElementById("vlStartSub").textContent = d.startSub;
    document.getElementById("vlTrain").textContent = d.train;
    document.getElementById("vlTrainSub").textContent = d.trainSub;
    document.getElementById("vlEntry").textContent = d.entry;
    document.getElementById("vlEntrySub").textContent = d.entrySub;
    document.getElementById("vlFuture").textContent = d.future;
    document.getElementById("vlFutureSub").textContent = d.futureSub;
    document.getElementById("vlFitNote").textContent = STAGE_NOTES[activeStage](d);

    const ctaBtn = document.getElementById("pfCtaBtn");
    if (ctaBtn) {
      ctaBtn.textContent = d.cta;
      ctaBtn.setAttribute("data-intent", d.intent);
    }
  }

  pfPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeBg = pill.getAttribute("data-bg") || "fresher";
      renderLadder();
    });
  });

  vlNodes.forEach((node) => {
    node.addEventListener("click", () => {
      activeStage = Number(node.getAttribute("data-stage") || 2);
      renderLadder();
    });
  });

  // --- 03: Bento Interactive Tools, Photos, QR, Placement Rail, Partners ---
  const TOOL_PREVIEWS = {
    palo: "Configure next-gen firewall policies & SSL inspection so you answer live network defense scenarios confidently.",
    splunk: "Write Splunk SPL detection queries and Wazuh alerts, core skills tested in SOC L1/L2 technical interviews.",
    burp: "Uncover real OWASP Top 10 and API BOLA/IDOR flaws to showcase documented VAPT findings on GitHub.",
    aws: "Fix IAM, S3, VPC, and KMS misconfigurations that product and cloud teams test during security rounds.",
    forensics: "Analyze binaries in REMnux and memory dumps in Volatility 3 for incident response and forensics interviews.",
    pyrit: "Run LLM prompt-injection red teaming and ISO 42001 audits, giving you a rare AI security edge."
  };

  const toolChips = document.querySelectorAll(".tool-chip");
  const toolPreviewLine = document.getElementById("toolPreviewLine");
  toolChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const txt = TOOL_PREVIEWS[chip.getAttribute("data-tool")];
      if (!txt) return;
      toolChips.forEach((c) => c.classList.toggle("active", c === chip));
      if (toolPreviewLine) {
        toolPreviewLine.textContent = txt;
        animateSwap(toolPreviewLine);
      }
    });
  });

  const photoToggleBtns = document.querySelectorAll(".photo-toggle");
  const bentoLabImg = document.getElementById("bentoLabImg");
  const bentoLabCaption = document.getElementById("bentoLabCaption");
  const LAB_PHOTOS = {
    warroom: {
      src: "/cybersecurity-complete-100-hours-course-v3/assets/images/lab-cyber-war-room.jpg",
      alt: "Akurdi Cyber Range and War Room Lab",
      cap: "Akurdi Cyber Range & War Room Lab (Pune)"
    },
    mentoring: {
      src: "/cybersecurity-complete-100-hours-course-v3/assets/images/lab-c3ihub-mentoring.jpg",
      alt: "1-on-1 Faculty Mentoring with C3iHub IIT Kanpur",
      cap: "1:1 Faculty Mentoring & Live Exploit Debugging"
    }
  };
  photoToggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = LAB_PHOTOS[btn.getAttribute("data-photo")];
      if (!p) return;
      photoToggleBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (bentoLabImg) {
        bentoLabImg.src = p.src;
        bentoLabImg.alt = p.alt;
      }
      if (bentoLabCaption) bentoLabCaption.textContent = p.cap;
    });
  });

  const qrBtn = document.getElementById("qrToggleBtn");
  const qrBox = document.getElementById("qrVerifyBox");
  if (qrBtn && qrBox) {
    qrBtn.addEventListener("click", () => {
      const isHidden = qrBox.hidden;
      qrBox.hidden = !isHidden;
      qrBtn.textContent = isHidden ? "Hide Sample ✓" : "Verify QR ↗";
    });
  }

  const PL_DATA = {
    1: ["GitHub Portfolio & Resume", "Showcase 60+ labs, VAPT reports, and your Red vs Blue capstone.", "20%"],
    2: ["1:1 Mock Technical Interviews", "Practice defensive & offensive rounds with active practitioners.", "40%"],
    3: ["Hiring Network Referrals", "Profile referrals across cybersecurity, cloud & IT partners.", "60%"],
    4: ["Structured Internships", "Guided internship tracks for practical operations experience.", "80%"],
    5: ["Campus Hiring Drives", "Direct evaluation rounds with participating partner companies.", "100%"]
  };
  const plBtns = document.querySelectorAll(".pl-btn");
  const plFill = document.getElementById("plProgressFill");
  const plStage = document.querySelector(".pl-stage");
  plBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const entry = PL_DATA[btn.getAttribute("data-pl")];
      if (!entry) return;
      plBtns.forEach((b) => b.classList.toggle("active", b === btn));
      document.getElementById("plTitle").textContent = entry[0];
      document.getElementById("plDesc").textContent = entry[1];
      if (plFill) plFill.style.width = entry[2];
      animateSwap(plStage);
    });
  });

  const secBtns = document.querySelectorAll(".sec-btn");
  const pTiles = document.querySelectorAll("#partnersGrid .p-tile");
  secBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const sec = btn.getAttribute("data-sector");
      secBtns.forEach((b) => b.classList.toggle("active", b === btn));
      pTiles.forEach((t) => {
        t.hidden = sec !== "all" && t.getAttribute("data-sector") !== sec;
      });
    });
  });

  // --- 04: 100-Hour Map Workbench + SVG Radial Gauge ---
  const MODULES = {
    "01": {
      hrs: 12,
      level: "LEVEL 1 (8H) + LEVEL 2 (4H) · 12 HRS",
      title: "01 · IT Fundamentals & OS Hardening",
      focus: "Windows & Linux hardening, permissions, system monitoring",
      delivery: "C3iHub live online (8h) + facilitator (4h)"
    },
    "02": {
      hrs: 12,
      level: "LEVEL 1 (6H) + LEVEL 2 (6H) · 12 HRS",
      title: "02 · Networking & Firewalls",
      focus: "VLANs, Wireshark packet inspection, Palo Alto NGFW rules",
      delivery: "C3iHub classroom Pune (6h) + facilitator (6h)"
    },
    "03": {
      hrs: 10,
      level: "LEVEL 2 · 10 HRS",
      title: "03 · Cyber Security & Governance",
      focus: "Risk controls, ISO 27001, NIST governance frameworks",
      delivery: "MindLyft AI classroom (10h)"
    },
    "04": {
      hrs: 10,
      level: "LEVEL 2 · 10 HRS",
      title: "04 · AI Security & ISO 42001",
      focus: "Prompt injection defense, OWASP LLM Top 10, PyRIT, ISO 42001",
      delivery: "MindLyft AI classroom (10h)"
    },
    "05": {
      hrs: 10,
      level: "LEVEL 2 · 10 HRS",
      title: "05 · OSINT & Dark Web",
      focus: "Open-source threat investigation & dark web monitoring",
      delivery: "C3iHub classroom Pune (7h) + recorded (3h)"
    },
    "06": {
      hrs: 12,
      level: "LEVEL 1 · 12 HRS",
      title: "06 · Web & API VAPT",
      focus: "Burp Suite Pro, SQLi, XSS, API BOLA/IDOR, DVWA & Juice Shop",
      delivery: "MindLyft AI classroom (12h)"
    },
    "07": {
      hrs: 12,
      level: "LEVEL 1 (10H) + LEVEL 2 (2H) · 12 HRS",
      title: "07 · Cloud Security (AWS)",
      focus: "AWS IAM least privilege, S3 policies, VPC & KMS encryption",
      delivery: "Facilitator (10h) + C3iHub live online (2h)"
    },
    "08": {
      hrs: 10,
      level: "LEVEL 1 (4H) + LEVEL 2 (6H) · 10 HRS",
      title: "08 · Incident Response & SIEM",
      focus: "Splunk SIEM detection rules, Wazuh agents, threat hunting",
      delivery: "MindLyft AI classroom (8h) + facilitator (2h)"
    },
    "09": {
      hrs: 12,
      level: "LEVEL 2 · 12 HRS",
      title: "09 · Malware & Digital Forensics",
      focus: "REMnux malware sandboxing, disk & Volatility 3 memory forensics",
      delivery: "C3iHub live online (10h) + Pune classroom (2h)"
    }
  };

  const CIRCUMFERENCE = 163.36;
  const cwItems = document.querySelectorAll(".cw-item");
  const modGaugeArc = document.getElementById("modGaugeArc");
  const modGaugeLabel = document.getElementById("modGaugeLabel");

  const cwDetail = document.querySelector(".cw-detail");
  cwItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      const m = MODULES[btn.getAttribute("data-mod")];
      if (!m) return;
      cwItems.forEach((b) => b.classList.toggle("active", b === btn));
      document.getElementById("modLevelTag").textContent = m.level;
      document.getElementById("modTitle").textContent = m.title;
      document.getElementById("modFocus").textContent = m.focus;
      document.getElementById("modDelivery").textContent = m.delivery;

      if (modGaugeArc) {
        const ratio = m.hrs / 100;
        modGaugeArc.style.strokeDashoffset = (CIRCUMFERENCE * (1 - ratio)).toFixed(2);
      }
      if (modGaugeLabel) modGaugeLabel.textContent = `${m.hrs}h`;
      animateSwap(cwDetail);
    });
  });

  // --- 05: Complete 100-Hour Program Card (no individual Level 1/2 switcher) ---
  const planBtns = document.querySelectorAll(".plan-btn");
  if (planBtns.length) {
    planBtns.forEach((b) => b.remove());
  }

  // --- Enquiry Modal ---
  const dialog = document.getElementById("enquiryDialog");
  const closeBtn = document.getElementById("closeEnquiryDialog");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalSub = document.getElementById("modalSub");
  const modalIntent = document.getElementById("modalIntent");
  const modalSubmitBtn = document.getElementById("modalSubmitBtn");

  function openModal(trigger) {
    if (!dialog) return;

    const intent = trigger.getAttribute("data-intent") || "Academic Counselling";
    const badge = trigger.getAttribute("data-badge") || "ACADEMIC COUNSELLING";
    const title = trigger.getAttribute("data-title") || "Request Syllabus & Batch Dates";
    const sub =
      trigger.getAttribute("data-sub") ||
      "Our Akurdi advisor will connect via WhatsApp or call within 15 minutes.";
    const cta = trigger.getAttribute("data-cta") || "Request Syllabus & Callback →";

    if (modalBadge) modalBadge.textContent = badge;
    if (modalTitle) modalTitle.textContent = title;
    if (modalSub) modalSub.textContent = sub;
    if (modalIntent) modalIntent.value = intent;
    if (modalSubmitBtn) modalSubmitBtn.textContent = cta;

    const modalForm = dialog.querySelector("form.lead-form");
    const successPanel = dialog.querySelector(".form-success-panel");
    if (modalForm) {
      modalForm.hidden = false;
      const err = modalForm.querySelector(".form-error-msg");
      if (err) err.remove();
      const btn = modalForm.querySelector('button[type="submit"]');
      if (btn) {
        btn.disabled = false;
        btn.textContent = cta;
      }
    }
    if (successPanel) successPanel.hidden = true;

    document.body.classList.add("modal-open");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function closeModal() {
    if (!dialog) return;
    document.body.classList.remove("modal-open");
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  document.querySelectorAll("[data-open-enquiry]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(btn);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (dialog) {
    dialog.addEventListener("close", () => document.body.classList.remove("modal-open"));
    dialog.addEventListener("click", (e) => {
      const rect = dialog.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (!inside) closeModal();
    });
  }

  // --- Lead Form Validation & Submission ---
  async function dispatchLead(payload) {
    const tasks = [];
    if (LEAD_CONFIG.googleScriptUrl) {
      tasks.push(
        fetch(LEAD_CONFIG.googleScriptUrl, {
          method: "POST",
          mode: "no-cors",
          keepalive: true,
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        }).catch(() => null)
      );
    }

    const host = window.location.hostname;
    if (host.includes("mindlyftai.com") || host === "localhost" || host === "127.0.0.1") {
      tasks.push(
        fetch("/api/lead-notify", {
          method: "POST",
          keepalive: true,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            Object.assign({ skipServerSheet: Boolean(LEAD_CONFIG.googleScriptUrl) }, payload)
          )
        }).catch(() => null)
      );
    }

    await Promise.race([
      Promise.allSettled(tasks),
      new Promise((resolve) => setTimeout(resolve, 1400))
    ]);
  }

  function showFormError(form, message, focusField) {
    let errEl = form.querySelector(".form-error-msg");
    if (!errEl) {
      errEl = document.createElement("div");
      errEl.className = "form-error-msg";
      errEl.style.cssText =
        "color:#b91c1c;background:#fee2e2;border:1px solid #fca5a5;border-radius:8px;padding:8px 11px;font-size:0.83rem;font-weight:700;";
      form.prepend(errEl);
    }
    errEl.textContent = message;
    if (focusField) focusField.focus();
  }

  document.querySelectorAll("form.lead-form").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const oldErr = form.querySelector(".form-error-msg");
      if (oldErr) oldErr.remove();

      const nameInput = form.querySelector("[name='full_name']");
      const phoneInput = form.querySelector("[name='phone']");
      const emailInput = form.querySelector("[name='email']");
      const profileInput = form.querySelector("[name='profile']");
      const intentInput = form.querySelector("[name='intent']");
      const courseInput = form.querySelector("[name='course_name']");

      const name = (nameInput?.value || "").trim();
      let phone = (phoneInput?.value || "").replace(/\D/g, "");
      if (phone.length === 12 && phone.startsWith("91")) phone = phone.slice(2);
      if (phone.length === 11 && phone.startsWith("0")) phone = phone.slice(1);

      const email = (emailInput?.value || "").trim();
      const profile = profileInput?.value || "";
      const intent = intentInput?.value || form.getAttribute("data-form-source") || "Cyber LP";
      const courseName =
        courseInput?.value || "AI in Cybersecurity Professional Certification (100 Hours)";

      if (name.length < 2) {
        showFormError(form, "Please enter your full name.", nameInput);
        return;
      }

      if (!/^[6-9]\d{9}$/.test(phone)) {
        showFormError(form, "Please enter a valid 10-digit Indian mobile number.", phoneInput);
        return;
      }

      if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormError(form, "Please enter a valid email address.", emailInput);
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting Request...";
      }

      const currentUtms = captureUtmParams();
      const refId = "ML-CYBER-" + Math.floor(1000 + Math.random() * 9000);

      const payload = {
        refId,
        program_group: "iit",
        sheet_tab: LEAD_CONFIG.sheetTab,
        course_slug: LEAD_CONFIG.pageSlug,
        page_variant: LEAD_CONFIG.pageSlug,
        email_subject: LEAD_CONFIG.pageSubject,
        course_name: courseName,
        intent,
        name,
        phone,
        phone_full: "+91 " + phone,
        email,
        profile,
        pageUrl: window.location.href,
        landingPage: currentUtms.landing_page || window.location.href,
        referrer: currentUtms.referrer || document.referrer || "",
        utm_source: currentUtms.utm_source || "",
        utm_medium: currentUtms.utm_medium || "",
        utm_campaign: currentUtms.utm_campaign || "",
        utm_term: currentUtms.utm_term || "",
        utm_content: currentUtms.utm_content || "",
        utm_id: currentUtms.utm_id || "",
        gclid: currentUtms.gclid || "",
        campaign_id: currentUtms.campaign_id || "",
        adset_id: currentUtms.adset_id || "",
        ad_id: currentUtms.ad_id || "",
        placement: currentUtms.placement || "",
        fbclid: currentUtms.fbclid || "",
        submittedAt: new Date().toISOString()
      };

      try {
        sessionStorage.setItem("mindlyft_last_lead", JSON.stringify(payload));
      } catch (_) {}

      await dispatchLead(payload);
      window.dispatchEvent(new CustomEvent("mindlyft:leadSubmitted", { detail: payload }));

      const thankYouParams = new URLSearchParams({
        name,
        course: courseName,
        refId
      });
      UTM_KEYS.forEach((key) => {
        if (currentUtms[key]) thankYouParams.set(key, currentUtms[key]);
      });
      window.location.href = `/cybersecurity-complete-100-hours-course-v3/thank-you.html?${thankYouParams.toString()}`;
    });
  });
})();
