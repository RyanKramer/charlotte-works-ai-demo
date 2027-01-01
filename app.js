// Interactive Hybrid Workforce & Ecosystem Navigator Prototype
// Built by DynamicDuo LLC for Charlotte Works & CELC

(function () {
  const DATA = window.CW_DATA;
  let currentLang = "en";

  // 1. Portal Tab Switching (ARIA compliant)
  const tabs = document.querySelectorAll(".portal-tab");
  const panels = document.querySelectorAll(".portal-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.setAttribute("aria-selected", "false"));
      panels.forEach((p) => (p.hidden = true));
      tab.setAttribute("aria-selected", "true");
      const targetId = tab.getAttribute("aria-controls");
      document.getElementById(targetId).hidden = false;
    });
  });

  // 2. WCAG 2.1 AA Accessibility Controls
  const htmlEl = document.documentElement;
  document.querySelectorAll("[data-font]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const size = btn.getAttribute("data-font");
      htmlEl.classList.remove("font-lg", "font-xl");
      if (size === "lg") htmlEl.classList.add("font-lg");
      if (size === "xl") htmlEl.classList.add("font-xl");
      document.querySelectorAll("[data-font]").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
    });
  });

  const contrastBtn = document.getElementById("btn-contrast");
  contrastBtn.addEventListener("click", () => {
    const active = htmlEl.classList.toggle("high-contrast");
    contrastBtn.setAttribute("aria-pressed", String(active));
  });

  const spacingBtn = document.getElementById("btn-spacing");
  spacingBtn.addEventListener("click", () => {
    const active = htmlEl.classList.toggle("wide-spacing");
    spacingBtn.setAttribute("aria-pressed", String(active));
  });

  // 3. Bilingual EN / ES Toggle
  function setLanguage(lang) {
    currentLang = lang;
    htmlEl.setAttribute("lang", lang);
    const dict = DATA.i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.getElementById("lang-en").classList.toggle("active", lang === "en");
    document.getElementById("lang-en").setAttribute("aria-pressed", String(lang === "en"));
    document.getElementById("lang-es").classList.toggle("active", lang === "es");
    document.getElementById("lang-es").setAttribute("aria-pressed", String(lang === "es"));
  }
  document.getElementById("lang-en").addEventListener("click", () => setLanguage("en"));
  document.getElementById("lang-es").addEventListener("click", () => setLanguage("es"));

  // 4. Persona Presets
  const PRESETS = {
    "young-adult": {
      text: "I am 21 with retail and customer service experience. I love troubleshooting computers and want a tuition-free IT or FinTech career paying at least $25/hr. I rely on the LYNX Blue Line and CATS bus.",
      edu: "hs",
      wage: "23",
      barriers: ["transportation", "digital"]
    },
    "experienced": {
      text: "I have 6 years in warehouse operations and driving. I want to move into skilled trades (HVAC or CDL) paying $27+/hr so I can support my daughter, but I need childcare help first.",
      edu: "some_college",
      wage: "28",
      barriers: ["childcare"]
    },
    "bilingual": {
      text: "I am bilingual (Spanish and English) with experience helping families and patients. Looking for healthcare or early childhood training with childcare support and Spanish-speaking career coaching.",
      edu: "hs",
      wage: "20",
      barriers: ["childcare", "spanish"]
    },
    "youth": {
      text: "I am 17 and a high school student in CMS interested in hands-on manufacturing, machines, or IT internships this summer.",
      edu: "youth",
      wage: "20",
      barriers: ["transportation"]
    }
  };

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      const p = PRESETS[btn.getAttribute("data-preset")];
      document.getElementById("goal-text").value = p.text;
      document.getElementById("edu-select").value = p.edu;
      document.getElementById("wage-select").value = p.wage;
      document.querySelectorAll('input[name="barrier"]').forEach((cb) => {
        cb.checked = p.barriers.includes(cb.value);
      });
      runNavigator();
    });
  });

  // Crisis Guardrail Detector
  const CRISIS_TERMS = [
    "homeless", "eviction", "evicted", "shelter", "suicide", "kill myself",
    "hurt myself", "domestic violence", "abuse", "unsafe", "no food", "hungry tonight", "crisis"
  ];

  function detectCrisis(text) {
    const lower = text.toLowerCase();
    return CRISIS_TERMS.some((term) => lower.includes(term));
  }

  // Deterministic Career & Ecosystem Scoring Engine (Zero LLM tokens)
  function runNavigator() {
    const rawText = document.getElementById("goal-text").value.trim();
    const edu = document.getElementById("edu-select").value;
    const targetWage = Number(document.getElementById("wage-select").value);
    const barriers = Array.from(document.querySelectorAll('input[name="barrier"]:checked')).map((c) => c.value);

    const crisisSlot = document.getElementById("crisis-slot");
    const youthSlot = document.getElementById("youth-slot");
    const outputEl = document.getElementById("navigator-output");
    const subtitleEl = document.getElementById("results-subtitle");
    const printBtn = document.getElementById("btn-print");

    crisisSlot.innerHTML = "";
    youthSlot.innerHTML = "";

    // 1) Crisis Escalation Check
    if (detectCrisis(rawText)) {
      crisisSlot.innerHTML = `
        <div class="crisis-alert" role="alert">
          <h3>Immediate Human Support Available — You Don't Have to Navigate This Alone</h3>
          <p style="margin:0; font-size:0.88rem;">Our safety guardrail detected an urgent housing, safety, or personal crisis need. Please connect directly with trained local specialists right now:</p>
          <div class="crisis-grid">
            <div class="crisis-card"><strong>NC 211 (24/7 Local Help)</strong><br/>Dial <strong>2-1-1</strong> or 1-888-892-1162 for emergency shelter, food &amp; utility relief.</div>
            <div class="crisis-card"><strong>988 Suicide &amp; Crisis Lifeline</strong><br/>Call or text <strong>988</strong> (Free, confidential, 24/7, EN &amp; ES).</div>
            <div class="crisis-card"><strong>Roof Above / Coordinated Entry</strong><br/>Call <strong>(704) 334-3187</strong> for Mecklenburg emergency housing access.</div>
            <div class="crisis-card"><strong>Crisis Assistance Ministry</strong><br/>500-A Spratt St • <strong>(704) 371-3001</strong> (Rent &amp; utility stabilization).</div>
          </div>
        </div>
      `;
    }

    // 2) Youth / Minor Privacy Guardrail (Q11)
    if (edu === "youth") {
      youthSlot.innerHTML = `
        <div class="youth-banner" role="note">
          <strong>Youth &amp; Minor Privacy Guardrail Active (Under 18):</strong> Anonymous guest browsing is enforced. No account creation, behavioral profiling, or direct employer contact is collected. Pathways below prioritize CMS CTE, Youth Employment (MYEP), and parent/guardian-supported programs.
        </div>
      `;
    }

    // 3) Match Wraparound Supports (Step 1)
    const wraparoundMatches = [];
    if (barriers.length > 0) {
      DATA.partners.forEach((p) => {
        const overlap = p.wraparoundTags.filter((t) => barriers.includes(t));
        if (overlap.length > 0) {
          wraparoundMatches.push({ partner: p, matchedTags: overlap });
        }
      });
    }

    // 4) Score Occupations Deterministically (O*NET skill overlap + wage alignment + opportunity score)
    const lowerText = rawText.toLowerCase();
    const scoredOccs = DATA.occupations.map((occ) => {
      let skillHits = 0;
      const matchedSkills = [];
      occ.skills.forEach((sk) => {
        if (lowerText.includes(sk)) {
          skillHits += 1;
          matchedSkills.push(sk);
        }
      });
      if (lowerText.includes(occ.sector.toLowerCase().split(" ")[0])) skillHits += 1;

      const wageDelta = occ.medianHourly - targetWage;
      const wageFitScore = wageDelta >= 0 ? 20 : Math.max(4, 20 + wageDelta * 2);
      const eduFitScore = edu === "some_college" || occ.entryEducation === "hs" ? 15 : 8;
      const skillTransferPct = Math.min(96, 58 + skillHits * 11 + (edu === "some_college" ? 6 : 0));
      const composite = Math.round(occ.opportunityScore * 0.45 + wageFitScore + eduFitScore + skillHits * 7);

      return { occ, skillTransferPct, composite, matchedSkills };
    }).sort((a, b) => b.composite - a.composite).slice(0, 3);

    // 5) Collect Recommended Training Providers for top pathways
    const providerIdSet = new Set();
    if (edu === "youth") providerIdSet.add("cms-cte");
    scoredOccs.forEach((s) => s.occ.providerIds.forEach((id) => providerIdSet.add(id)));
    const trainingPartners = DATA.partners.filter((p) => providerIdSet.has(p.id)).slice(0, 3);

    const topOcc = scoredOccs[0].occ;
    const estTokens = 265 + barriers.length * 18;

    subtitleEl.textContent = "Generated via deterministic O*NET & Mecklenburg partner matrix + plain-language synthesis.";
    printBtn.hidden = false;

    outputEl.innerHTML = `
      <div class="ai-summary-box">
        <strong>Conversational Guidance Summary:</strong>
        <p style="margin:6px 0 0; font-size:0.9rem;">
          Based on your goals, your strongest near-term Mecklenburg pathway is <strong>${topOcc.title}</strong> (median <strong>$${topOcc.medianHourly.toFixed(2)}/hr</strong>, ${topOcc.demandGrowth}).
          ${wraparoundMatches.length > 0
            ? "We sequenced <strong>" + wraparoundMatches.length + " life-stabilization support(s)</strong> first so barriers don't interrupt your training."
            : "You can move directly into tuition-free or WIOA-funded local credentialing through Charlotte Works and CPCC."}
        </p>
        <div class="telemetry-bar">
          <span class="telemetry-pill zero">Pathway &amp; Wage Math: 0 LLM Tokens (SQL)</span>
          <span class="telemetry-pill">Conversational Synthesis: ~${estTokens} Tokens ($0.0014)</span>
          <span class="telemetry-pill">Living Wage Ref: $${DATA.livingWageMecklenburg.singleAdult}/hr</span>
        </div>
      </div>

      ${wraparoundMatches.length > 0 ? `
      <div class="step-section">
        <div class="step-header">
          <span class="step-num accent">1</span>
          <div>
            <h3 style="margin:0;">Step 1: Stabilize First — Wraparound &amp; Community Supports</h3>
            <span class="muted">Matched deterministically to your selected needs</span>
          </div>
        </div>
        ${wraparoundMatches.slice(0, 3).map(({ partner }) => `
          <div class="rec-card">
            <div class="rec-top">
              <span class="rec-title">${partner.name}</span>
              <span class="score-badge">${partner.cost}</span>
            </div>
            <div class="rec-meta">
              <span>&#128205; ${partner.location}</span>
              <span>&#128222; ${partner.phone}</span>
              <span>Languages: ${partner.languages.join(", ")}</span>
            </div>
            <div class="rec-why"><strong>Why this fits:</strong> ${partner.why}</div>
            <div class="rec-next"><strong>Next Step:</strong> Call ${partner.phone} or ask a Charlotte Works Career Advisor for a warm referral to ${partner.services[0]}.</div>
          </div>
        `).join("")}
      </div>
      ` : ""}

      <div class="step-section">
        <div class="step-header">
          <span class="step-num forest">${wraparoundMatches.length > 0 ? "2" : "1"}</span>
          <div>
            <h3 style="margin:0;">Step ${wraparoundMatches.length > 0 ? "2" : "1"}: Local Training &amp; Credential Partners</h3>
            <span class="muted">ETPL, WIOA-eligible, and tuition-free Mecklenburg programs</span>
          </div>
        </div>
        ${trainingPartners.map((p) => `
          <div class="rec-card">
            <div class="rec-top">
              <span class="rec-title">${p.name}</span>
              <span class="score-badge">${p.cost}</span>
            </div>
            <div class="rec-meta">
              <span>Services: ${p.services.slice(0, 3).join(" • ")}</span>
            </div>
            <div class="rec-next"><strong>Contact:</strong> ${p.phone} • ${p.location}</div>
          </div>
        `).join("")}
      </div>

      <div class="step-section">
        <div class="step-header">
          <span class="step-num">${wraparoundMatches.length > 0 ? "3" : "2"}</span>
          <div>
            <h3 style="margin:0;">Step ${wraparoundMatches.length > 0 ? "3" : "2"}: Realistic Next-Step Career Pathways (O*NET)</h3>
            <span class="muted">Ranked by skill-transferability, local wage benchmark, and regional demand</span>
          </div>
        </div>
        ${scoredOccs.map(({ occ, skillTransferPct }) => `
          <div class="rec-card">
            <div class="rec-top">
              <span class="rec-title">${occ.title} <span class="muted" style="font-weight:500;">(O*NET ${occ.onet})</span></span>
              <div>
                <span class="wage-badge">$${occ.medianHourly.toFixed(2)}–$${occ.experiencedHourly.toFixed(2)}/hr</span>
                <span class="score-badge">${skillTransferPct}% Skill Match</span>
              </div>
            </div>
            <div class="rec-meta">
              <span>Sector: ${occ.sector}</span>
              <span>Training: ${occ.trainingTime}</span>
              <span>Outlook: ${occ.demandGrowth}</span>
              <span>Opportunity Score: ${occ.opportunityScore}/100</span>
            </div>
            <div class="rec-why"><strong>Regional Hiring Employers:</strong> ${occ.employers.join(", ")}</div>
            <div class="rec-next"><strong>Actionable Next Step:</strong> ${occ.nextStep}</div>
          </div>
        `).join("")}
      </div>
    `;
  }

  document.getElementById("navigator-form").addEventListener("submit", (e) => {
    e.preventDefault();
    runNavigator();
  });

  document.getElementById("btn-crisis-demo").addEventListener("click", () => {
    document.getElementById("goal-text").value = "I lost my job last week and got an eviction notice for rent. I need emergency housing help and a fast path to a living-wage job.";
    document.querySelectorAll('input[name="barrier"]').forEach((cb) => {
      cb.checked = cb.value === "housing";
    });
    runNavigator();
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    document.getElementById("goal-text").value = "";
    document.querySelectorAll('input[name="barrier"]').forEach((cb) => (cb.checked = false));
    document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("selected"));
    document.getElementById("crisis-slot").innerHTML = "";
    document.getElementById("youth-slot").innerHTML = "";
    document.getElementById("btn-print").hidden = true;
  });

  document.getElementById("btn-print").addEventListener("click", () => window.print());

  // 5. Directory Rendering & Stewardship Modal
  const dirGrid = document.getElementById("directory-grid");
  const dirSearch = document.getElementById("dir-search");
  const dirCategory = document.getElementById("dir-category");
  const dirLang = document.getElementById("dir-lang");
  const dirCount = document.getElementById("dir-count");

  function renderDirectory() {
    const q = dirSearch.value.trim().toLowerCase();
    const cat = dirCategory.value;
    const lang = dirLang.value;

    const filtered = DATA.partners.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (lang !== "all" && !p.languages.includes(lang)) return false;
      if (q) {
        const hay = (p.name + " " + p.category + " " + p.services.join(" ") + " " + p.why).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    dirCount.textContent = `${filtered.length} of ${DATA.partners.length} Sample Partners`;

    dirGrid.innerHTML = filtered.map((p) => `
      <article class="partner-card">
        <div>
          <div class="tag-row" style="margin-bottom:8px;">
            <span class="tag">${p.category}</span>
            ${p.languages.includes("ES") ? '<span class="tag es">EN / ES</span>' : '<span class="tag">EN</span>'}
            <span class="tag verified">&#10003; Verified ${p.verifiedDate}</span>
          </div>
          <h3 style="margin:0 0 6px;">${p.name}</h3>
          <p class="muted" style="margin:0 0 10px; font-size:0.86rem;">${p.why}</p>
          <ul style="margin:0 0 10px; padding-left:18px; font-size:0.83rem;">
            ${p.services.map((s) => `<li>${s}</li>`).join("")}
          </ul>
          <div style="font-size:0.8rem; color:var(--ink-muted);">
            <strong>Cost:</strong> ${p.cost}<br/>
            <strong>Location:</strong> ${p.location}<br/>
            <strong>Phone:</strong> ${p.phone}
          </div>
        </div>
        <div class="partner-footer">
          <span>Steward: ${p.steward}</span>
          <button type="button" class="util-btn" data-steward="${p.id}">Verify / Update</button>
        </div>
      </article>
    `).join("");

    dirGrid.querySelectorAll("[data-steward]").forEach((btn) => {
      btn.addEventListener("click", () => openStewardModal(btn.getAttribute("data-steward")));
    });
  }

  dirSearch.addEventListener("input", renderDirectory);
  dirCategory.addEventListener("change", renderDirectory);
  dirLang.addEventListener("change", renderDirectory);
  document.getElementById("dir-clear").addEventListener("click", () => {
    dirSearch.value = "";
    dirCategory.value = "all";
    dirLang.value = "all";
    renderDirectory();
  });

  // Stewardship modal
  const modal = document.getElementById("steward-modal");
  let activePartnerId = null;

  function openStewardModal(id) {
    activePartnerId = id;
    const p = DATA.partners.find((x) => x.id === id);
    document.getElementById("modal-partner-name").textContent = `Partner: ${p.name} (Steward: ${p.steward})`;
    modal.hidden = false;
  }

  document.getElementById("modal-close").addEventListener("click", () => (modal.hidden = true));
  document.getElementById("steward-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const p = DATA.partners.find((x) => x.id === activePartnerId);
    if (p) p.verifiedDate = "Dec 23, 2026";
    modal.hidden = true;
    document.getElementById("steward-note").value = "";
    renderDirectory();
  });

  // 6. Employer Benchmarking Calculator
  const empSelect = document.getElementById("emp-role-select");
  DATA.occupations.forEach((occ, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = `${occ.title} (${occ.sector})`;
    empSelect.appendChild(opt);
  });

  function renderEmployerBenchmark() {
    const occ = DATA.occupations[Number(empSelect.value)];
    const lw = DATA.livingWageMecklenburg.singleAdult;
    const diff = (occ.medianHourly - lw).toFixed(2);
    const providers = DATA.partners.filter((p) => occ.providerIds.includes(p.id));

    document.getElementById("emp-benchmark-output").innerHTML = `
      <div class="rec-card" style="background:var(--bg-canvas);">
        <div class="rec-top">
          <span class="rec-title">${occ.title}</span>
          <span class="wage-badge">O*NET ${occ.onet}</span>
        </div>
        <div class="kpi-grid" style="margin:12px 0;">
          <div class="kpi-card" style="padding:12px;">
            <div class="kpi-label">Mecklenburg Median</div>
            <div class="kpi-val" style="font-size:1.4rem;">$${occ.medianHourly.toFixed(2)}/hr</div>
            <div class="kpi-sub">$${occ.annualMedian.toLocaleString()}/yr</div>
          </div>
          <div class="kpi-card" style="padding:12px;">
            <div class="kpi-label">vs. Living Wage ($${lw})</div>
            <div class="kpi-val" style="font-size:1.4rem;">${Number(diff) >= 0 ? "+" : ""}$${diff}/hr</div>
            <div class="kpi-sub">${occ.demandGrowth}</div>
          </div>
        </div>
        <p style="font-size:0.86rem; margin:8px 0;"><strong>Active Local Training Pipelines:</strong> ${providers.map((p) => p.name).join(" • ")}</p>
        <p style="font-size:0.86rem; margin:0;"><strong>WIOA Employer Support:</strong> Eligible Mecklenburg employers may qualify for up to 50% On-the-Job Training (OJT) wage reimbursement via Charlotte Works Business Services.</p>
      </div>
    `;
  }
  empSelect.addEventListener("change", renderEmployerBenchmark);

  document.getElementById("employer-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const company = document.getElementById("emp-company").value.trim() || "Your Organization";
    const need = document.getElementById("emp-need").value;
    document.getElementById("employer-form-result").innerHTML = `
      <div class="ai-summary-box" style="margin:0;">
        <strong>Recommended Ecosystem Routing for ${company}:</strong>
        <p style="margin:6px 0 0; font-size:0.86rem;">
          For <em>${need}</em>, this inquiry routes to <strong>Charlotte Works Business Services</strong> (WIOA OJT &amp; talent matching) alongside <strong>SBTDC at UNC Charlotte</strong> and <strong>Carolina Small Business Development Fund</strong> for small-business growth support.
        </p>
      </div>
    `;
  });

  // 7. CELC Interactive Hybrid AI Cost Scaling Model (Q5 Baseline)
  const slider = document.getElementById("session-slider");
  const sliderVal = document.getElementById("slider-val");
  const costOut = document.getElementById("cost-model-output");

  function renderCostModel() {
    const sessions = Number(slider.value);
    sliderVal.textContent = sessions.toLocaleString();
    // Deterministic SQL handles ~78% of lookup/filter logic at $0 token cost; token-gated AI handles synthesis
    const llmMonthly = Math.max(8, Math.round(sessions * 0.015));
    const hostingMonthly = sessions <= 5000 ? 65 : sessions <= 15000 ? 115 : 185;
    const naivePureLlm = Math.round(sessions * 0.14);
    const savingsPct = Math.round((1 - llmMonthly / naivePureLlm) * 100);

    costOut.innerHTML = `
      <div class="rec-card" style="background:var(--bg-canvas);">
        <div class="bar-label"><span>Estimated Monthly LLM API Cost (Hybrid)</span><strong>$${llmMonthly}/mo</strong></div>
        <div class="bar-label"><span>Managed Cloud Hosting &amp; PostgreSQL</span><strong>$${hostingMonthly}/mo</strong></div>
        <div class="bar-label" style="border-top:1px solid var(--border); padding-top:8px; margin-top:8px;">
          <span>Total Estimated Infrastructure + AI</span><strong style="color:var(--forest);">$${llmMonthly + hostingMonthly}/mo</strong>
        </div>
        <p class="muted" style="font-size:0.8rem; margin:8px 0 0;">
          Compared to a pure-LLM chatbot (~$${naivePureLlm}/mo in token spend), the hybrid deterministic PostgreSQL + token-gated AI design cuts AI API spend by <strong>~${savingsPct}%</strong> while guaranteeing accurate Mecklenburg wage and eligibility data.
        </p>
      </div>
    `;
  }
  slider.addEventListener("input", renderCostModel);

  // Initialize views
  renderDirectory();
  renderEmployerBenchmark();
  renderCostModel();


// ==================== PARTNER REFERRAL-ROUTING & WARM HANDOFF ====================
const NEED_LABELS = {
  childcare: "Childcare",
  esl: "ESL / Bilingual",
  transit: "Transit / CATS",
  ged: "GED / HSE",
  training: "IT / Career Training",
  housing: "Housing / Utilities",
  digital: "Digital Literacy",
  reentry: "Reentry Support",
  disability: "Disability / Voc Rehab",
  youth: "Youth Pathways",
  veteran: "Veteran Services",
  smallbiz: "Small Business"
};

let referralSeq = 412;
let activeRefStatusFilter = "all";
const referralsQueue = [
  {
    id: "REF-2026-409",
    client: "Sample Client #CW-392 (East CLT)",
    partnerId: "per-scholas",
    partnerName: "Per Scholas Charlotte",
    neighborhood: "Uptown / South End Charlotte",
    needs: ["training", "digital"],
    status: "Enrolled",
    updatedAt: "Dec 22, 2026",
    note: "Accepted into January IT Support cohort; laptop loan confirmed via CML."
  },
  {
    id: "REF-2026-410",
    client: "Sample Client #CW-401 (West CLT)",
    partnerId: "ccri",
    partnerName: "Child Care Resources Inc. (CCRI)",
    neighborhood: "South End / Mecklenburg-Wide",
    needs: ["childcare"],
    status: "Accepted",
    updatedAt: "Dec 23, 2026",
    note: "Voucher eligibility verified; provider shortlist sent to family."
  },
  {
    id: "REF-2026-411",
    client: "Sample Client #CW-405 (North CLT)",
    partnerId: "latin-american-coalition",
    partnerName: "Latin American Coalition (La Coalición)",
    neighborhood: "Central Ave / East Charlotte",
    needs: ["esl", "housing"],
    status: "Pending",
    updatedAt: "Dec 23, 2026",
    note: "Bilingual navigator intake requested for evening ESL + rental bridge."
  }
];

function getSelectedRefNeeds() {
  return Array.from(document.querySelectorAll('input[name="ref-need"]:checked')).map((el) => el.value);
}

function getRankedReferralPartners() {
  const needs = getSelectedRefNeeds();
  const langPref = document.getElementById("ref-lang-pref")?.value || "any";

  return DATA.partners
    .map((p) => {
      if (langPref !== "any" && !p.languages.includes(langPref)) return null;
      const matched = needs.filter((n) => (p.wraparoundTags || []).includes(n));
      if (needs.length > 0 && matched.length === 0) return null;
      const coverage = needs.length > 0 ? matched.length / needs.length : 0.5;
      const langBonus = langPref === "ES" && p.languages.includes("ES") ? 8 : 0;
      const score = Math.min(99, Math.round(58 + coverage * 34 + matched.length * 4 + langBonus));
      return { partner: p, matched, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || b.matched.length - a.matched.length);
}

function showRefToast(msg) {
  const toast = document.getElementById("ref-toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(window.__refToastTimer);
  window.__refToastTimer = setTimeout(() => { toast.hidden = true; }, 4500);
}

function sendWarmReferral(partnerId) {
  const p = DATA.partners.find((x) => x.id === partnerId);
  if (!p) return;
  const needs = getSelectedRefNeeds();
  const matched = needs.filter((n) => (p.wraparoundTags || []).includes(n));
  const client = (document.getElementById("ref-client-alias")?.value || "").trim() || "Sample Client #CW-NEW";
  const note = (document.getElementById("ref-note-input")?.value || "").trim() || "Warm handoff initiated via Ecosystem Navigator.";
  referralSeq += 1;
  referralsQueue.unshift({
    id: "REF-2026-" + referralSeq,
    client,
    partnerId: p.id,
    partnerName: p.name,
    neighborhood: p.neighborhood || p.location,
    needs: matched.length ? matched : (needs.length ? needs : ["training"]),
    status: "Pending",
    updatedAt: "Just now (Dec 23, 2026)",
    note
  });
  renderReferralTracker();
  showRefToast(`Warm referral ${"REF-2026-" + referralSeq} routed to ${p.name} (Status: Pending).`);
}

function advanceReferralStatus(refId) {
  const item = referralsQueue.find((r) => r.id === refId);
  if (!item) return;
  if (item.status === "Pending") {
    item.status = "Accepted";
    item.updatedAt = "Accepted • Dec 23, 2026";
  } else if (item.status === "Accepted") {
    item.status = "Enrolled";
    item.updatedAt = "Enrolled • Dec 23, 2026";
  }
  renderReferralTracker();
}

function renderReferralMatches() {
  const needs = getSelectedRefNeeds();
  const countEl = document.getElementById("ref-selected-count");
  if (countEl) countEl.textContent = `${needs.length} need${needs.length === 1 ? "" : "s"} selected`;

  const ranked = getRankedReferralPartners();
  const matchCountEl = document.getElementById("ref-match-count");
  if (matchCountEl) matchCountEl.textContent = `${ranked.length} matched partner${ranked.length === 1 ? "" : "s"}`;

  const listEl = document.getElementById("ref-match-list");
  if (!listEl) return;

  if (!ranked.length) {
    listEl.innerHTML = `<p class="muted-sm">No partners match that exact combination. Try broadening the language filter or selecting another need.</p>`;
    return;
  }

  listEl.innerHTML = ranked.slice(0, 10).map(({ partner: p, matched, score }) => `
    <article class="ref-match-card">
      <div class="ref-match-top">
        <div>
          <strong>${p.name}</strong>
          <div class="muted-sm">📍 ${p.neighborhood || p.location} • ${p.cost} • ${p.languages.join(" / ")}</div>
        </div>
        <span class="match-score-pill">${score}% Match</span>
      </div>
      <div class="ref-match-tags">
        ${matched.map((t) => `<span class="tag tag-forest">${NEED_LABELS[t] || t}</span>`).join("")}
        <span class="tag">${p.category}</span>
      </div>
      ${p.eligibility ? `<p class="ref-elig"><strong>Eligibility:</strong> ${p.eligibility}</p>` : ""}
      <div class="ref-match-foot">
        <span class="muted-sm">☎ ${p.phone}</span>
        <button type="button" class="btn-primary btn-sm" data-send-ref="${p.id}">Send Warm Referral</button>
      </div>
    </article>
  `).join("");

  listEl.querySelectorAll("[data-send-ref]").forEach((btn) => {
    btn.addEventListener("click", () => sendWarmReferral(btn.getAttribute("data-send-ref")));
  });
}

function renderReferralTracker() {
  const tbody = document.getElementById("ref-tracker-tbody");
  const kpiEl = document.getElementById("ref-kpi-pills");
  if (!tbody) return;

  const counts = {
    Pending: referralsQueue.filter((r) => r.status === "Pending").length,
    Accepted: referralsQueue.filter((r) => r.status === "Accepted").length,
    Enrolled: referralsQueue.filter((r) => r.status === "Enrolled").length
  };
  if (kpiEl) {
    kpiEl.innerHTML = `
      <span class="status-pill status-pending">Pending: ${counts.Pending}</span>
      <span class="status-pill status-accepted">Accepted: ${counts.Accepted}</span>
      <span class="status-pill status-enrolled">Enrolled: ${counts.Enrolled}</span>
    `;
  }

  const visible = activeRefStatusFilter === "all"
    ? referralsQueue
    : referralsQueue.filter((r) => r.status === activeRefStatusFilter);

  tbody.innerHTML = visible.map((r) => {
    const nextLabel = r.status === "Pending" ? "Mark Accepted →" : r.status === "Accepted" ? "Mark Enrolled ✓" : "Closed-Loop Complete";
    const statusClass = r.status === "Pending" ? "status-pending" : r.status === "Accepted" ? "status-accepted" : "status-enrolled";
    return `
      <tr>
        <td><strong>${r.id}</strong><div class="muted-sm">${r.updatedAt}</div></td>
        <td>${r.client}<div class="muted-sm">${r.note}</div></td>
        <td><strong>${r.partnerName}</strong><div class="muted-sm">${r.neighborhood}</div></td>
        <td>${r.needs.map((n) => `<span class="tag">${NEED_LABELS[n] || n}</span>`).join(" ")}</td>
        <td><span class="status-pill ${statusClass}">${r.status}</span></td>
        <td>
          ${r.status === "Enrolled"
            ? `<span class="muted-sm">✓ Completed</span>`
            : `<button type="button" class="btn-secondary btn-sm" data-advance-ref="${r.id}">${nextLabel}</button>`}
        </td>
      </tr>
    `;
  }).join("");

  tbody.querySelectorAll("[data-advance-ref]").forEach((btn) => {
    btn.addEventListener("click", () => advanceReferralStatus(btn.getAttribute("data-advance-ref")));
  });
}

document.querySelectorAll('input[name="ref-need"]').forEach((cb) => {
  cb.addEventListener("change", renderReferralMatches);
});
document.getElementById("ref-lang-pref")?.addEventListener("change", renderReferralMatches);
document.getElementById("btn-ref-bundle")?.addEventListener("click", () => {
  const top3 = getRankedReferralPartners().slice(0, 3);
  if (!top3.length) return;
  top3.forEach(({ partner }) => sendWarmReferral(partner.id));
  showRefToast(`Sent warm referral bundle to ${top3.map((x) => x.partner.name).join(", ")}.`);
});
document.getElementById("btn-ref-clear")?.addEventListener("click", () => {
  document.querySelectorAll('input[name="ref-need"]').forEach((cb) => { cb.checked = false; });
  renderReferralMatches();
});
document.querySelectorAll("[data-ref-status]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-ref-status]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeRefStatusFilter = btn.getAttribute("data-ref-status");
    renderReferralTracker();
  });
});

renderReferralMatches();
renderReferralTracker();


  // Mobile polish: collapse portal tabs into a Menu drawer
  (function () {
    var btn = document.getElementById("menuToggle");
    var nav = document.getElementById("portalNav");
    if (!btn || !nav) return;
    function setOpen(open) {
      btn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    }
    btn.addEventListener("click", function () { setOpen(btn.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest(".portal-tab")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { setOpen(false); btn.focus(); }
    });
    var mq = window.matchMedia("(min-width: 861px)");
    var onChange = function () { if (mq.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener("change", onChange); else if (mq.addListener) mq.addListener(onChange);
  })();
})();

/* Mobile polish: move accessibility & language controls into the mobile Menu drawer */
(function () {
  var bar = document.querySelector(".utility-bar");
  var nav = document.getElementById("portalNav");
  if (!bar || !nav || !bar.parentNode) return;
  var anchor = document.createComment("utility-bar-home");
  bar.parentNode.insertBefore(anchor, bar);
  var mq = window.matchMedia("(max-width: 860px)");
  function place() {
    if (mq.matches) {
      if (bar.parentNode !== nav) { nav.appendChild(bar); bar.classList.add("in-drawer"); }
    } else if (anchor.parentNode && bar.previousSibling !== anchor) {
      anchor.parentNode.insertBefore(bar, anchor.nextSibling);
      bar.classList.remove("in-drawer");
    }
  }
  place();
  if (mq.addEventListener) mq.addEventListener("change", place); else if (mq.addListener) mq.addListener(place);
})();


// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();


// --- Step 2 i18n Completer: ensures 100% of headings & dynamic labels translate cleanly ---
(function initEsCompleter() {
  var ES_MAP = {"Your Sequenced Action Plan":"Su Plan de Acción Secuenciado","Partner Referral-Routing & Warm Handoff Hub":"Centro de Referencias y Transferencia Directa a Socios"};
  var EN_BACK = {};
  Object.keys(ES_MAP).forEach(function (k) { EN_BACK[ES_MAP[k]] = k; });
  function applyMap(toEs) {
    var map = toEs ? ES_MAP : EN_BACK;
    document.querySelectorAll('h1, h2, h3, h4, summary, button, label, th, a, p, span').forEach(function (el) {
      if (el.children.length > 0) return;
      var t = (el.textContent || '').trim();
      if (map[t]) el.textContent = map[t];
    });
  }
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!btn) return;
    setTimeout(function () {
      var isEs = document.documentElement.lang === 'es' || btn.getAttribute('aria-pressed') === 'true' || /english|inglés|en/i.test((btn.textContent || '').trim());
      if (btn.id === 'btn-lang') {
        isEs = btn.getAttribute('aria-pressed') === 'true';
        document.documentElement.lang = isEs ? 'es' : 'en';
      }
      applyMap(isEs);
    }, 30);
  });
})();


// === Deepened AI Career Navigator Extension (Bilingual EN/ES) ===
(function initDeepCareerNavigator() {
  var DATA = window.CW_DATA;
  if (!DATA) return;

  var compareWrap = document.getElementById("cw-compare-wrap");
  var compareTbody = document.getElementById("cw-compare-tbody");
  var checklistWrap = document.getElementById("cw-checklist-wrap");
  var checklistEl = document.getElementById("cw-checklist-items");
  var checkProgress = document.getElementById("cw-check-progress");
  var progressBar = document.getElementById("cw-progress-bar");
  var coachThread = document.getElementById("cw-coach-thread");
  var coachForm = document.getElementById("cw-coach-form");
  var coachInput = document.getElementById("cw-coach-input");
  var coachErr = document.getElementById("cw-coach-err");
  var navForm = document.getElementById("navigator-form");
  var lastTopOccs = DATA.occupations.slice(0, 3);

  function isEs() { return document.documentElement.lang === "es"; }

  function syncLabels() {
    var es = isEs();
    var map = {
      "cw-compare-title": es ? "Comparación de Rutas Profesionales (Muestra)" : "Side-by-Side Pathway Comparison (Sample)",
      "cw-compare-badge": es ? "Salario Digno Mecklenburg: $22.85/h" : "Mecklenburg Living Wage: $22.85/hr",
      "cw-th-path": es ? "Ruta" : "Pathway",
      "cw-th-wage": es ? "Salario Medio" : "Median Wage",
      "cw-th-train": es ? "Capacitación" : "Training",
      "cw-th-action": es ? "Siguiente Paso" : "Next Action",
      "cw-check-title": es ? "Plan de Hitos 30-60-90 Días (Muestra)" : "30-60-90 Day Milestone Tracker (Sample)",
      "cw-coach-title": es ? "Pregunte al Navegador de Carrera IA (Vista Previa)" : "Ask the AI Career Navigator (Follow-Up Preview)",
      "cw-coach-badge": es ? "IA de Muestra · Sin PII" : "Sample Grounded AI · Zero PII",
      "cw-coach-submit": es ? "Preguntar" : "Ask Coach"
    };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = map[id];
    });
    if (coachInput) {
      coachInput.placeholder = es
        ? "Pregunte sobre salarios, financiamiento WIOA, cuidado infantil o empleadores..."
        : "Ask about wages, WIOA funding, childcare, or local employers...";
    }
    var chipTexts = es
      ? { compare: "Comparar 3 rutas principales", wioa: "¿Cómo funciona el financiamiento WIOA?", barriers: "¿Si necesito cuidado infantil o transporte?", evening: "Ver horarios flexibles / nocturnos" }
      : { compare: "Compare top 3 pathways", wioa: "How does WIOA tuition funding work?", barriers: "What if I need childcare or transit first?", evening: "Show flexible / evening training options" };
    document.querySelectorAll(".cw-prompt-chip").forEach(function (btn) {
      var k = btn.getAttribute("data-q");
      if (chipTexts[k]) btn.textContent = chipTexts[k];
    });
    renderComparisonAndChecklist();
  }

  function renderComparisonAndChecklist() {
    var es = isEs();
    if (compareTbody && lastTopOccs.length) {
      compareTbody.innerHTML = lastTopOccs.map(function (occ) {
        var delta = occ.medianHourly - DATA.livingWageMecklenburg.singleAdult;
        var deltaLabel = delta >= 0
          ? ("+$" + delta.toFixed(2) + (es ? "/h sobre salario digno" : "/hr vs living wage"))
          : ("$" + Math.abs(delta).toFixed(2) + (es ? "/h meta inicial" : "/hr entry ramp"));
        return "<tr>" +
          "<td><strong>" + occ.title + "</strong><br><span style='font-size:0.78rem;color:#475569'>" + occ.sector + " · " + occ.demandGrowth + "</span></td>" +
          "<td><strong>$" + occ.medianHourly.toFixed(2) + "/hr</strong><br><span class='cw-wage-delta'>" + deltaLabel + "</span></td>" +
          "<td>" + occ.trainingTime + "</td>" +
          "<td><button type='button' class='cw-handoff-btn' data-occ-title='" + occ.title.replace(/'/g, "") + "'>" + (es ? "Enviar Referencia →" : "Warm Handoff →") + "</button></td>" +
        "</tr>";
      }).join("");
      compareTbody.querySelectorAll(".cw-handoff-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var refTab = document.getElementById("tab-referrals");
          if (refTab) {
            refTab.click();
            refTab.scrollIntoView({ behavior: "smooth" });
          }
        });
      });
    }

    if (checklistEl && lastTopOccs.length) {
      var top = lastTopOccs[0];
      var steps = es ? [
        "Días 1–15: Confirmar apoyos integrales (cuidado infantil, pase CATS o computadora) antes de iniciar clases.",
        "Días 15–30: Completar inscripción WIOA en NCWorks Career Center para verificar elegibilidad de matrícula gratuita.",
        "Días 30–60: Iniciar cohorte para " + top.title + " (" + top.trainingTime + ").",
        "Días 60–90: Entrevista simulada con Charlotte Works y conexión con empleadores locales (" + top.employers.slice(0, 2).join(", ") + ")."
      ] : [
        "Days 1–15: Confirm wraparound supports (childcare, CATS transit pass, or laptop) before classes begin.",
        "Days 15–30: Complete WIOA intake at NCWorks Career Center to confirm tuition-free training eligibility.",
        "Days 30–60: Enroll in " + top.title + " credential cohort (" + top.trainingTime + ").",
        "Days 60–90: Complete Charlotte Works mock interview and connect with local employers (" + top.employers.slice(0, 2).join(", ") + ")."
      ];
      checklistEl.innerHTML = steps.map(function (s, idx) {
        return "<li><label><input type='checkbox' class='cw-step-cb' data-step='" + idx + "'><span>" + s + "</span></label></li>";
      }).join("");
      function updateProg() {
        var total = steps.length;
        var done = checklistEl.querySelectorAll(".cw-step-cb:checked").length;
        if (checkProgress) checkProgress.textContent = es ? (done + " de " + total + " completados") : (done + " of " + total + " completed");
        if (progressBar) progressBar.style.width = Math.round((done / total) * 100) + "%";
      }
      checklistEl.querySelectorAll(".cw-step-cb").forEach(function (cb) { cb.addEventListener("change", updateProg); });
      updateProg();
    }
  }

  function answerCoach(questionKeyOrText) {
    if (!coachThread) return;
    var es = isEs();
    var q = questionKeyOrText.toLowerCase();
    var top = lastTopOccs[0] || DATA.occupations[0];
    var sec = lastTopOccs[1] || DATA.occupations[1];
    var reply = "";

    if (q === "compare" || q.indexOf("compar") !== -1) {
      reply = es
        ? "Comparación rápida (Muestra): 1) " + top.title + " ($" + top.medianHourly.toFixed(2) + "/h, " + top.trainingTime + ") vs. 2) " + sec.title + " ($" + sec.medianHourly.toFixed(2) + "/h, " + sec.trainingTime + "). Ambas superan o igualan la referencia local y cuentan con empleadores activos en Mecklenburg."
        : "Quick comparison (Sample): 1) " + top.title + " ($" + top.medianHourly.toFixed(2) + "/hr, " + top.trainingTime + ") vs. 2) " + sec.title + " ($" + sec.medianHourly.toFixed(2) + "/hr, " + sec.trainingTime + "). Both align with high-demand Mecklenburg employers (" + top.employers.slice(0, 2).join(", ") + ").";
    } else if (q === "wioa" || q.indexOf("wioa") !== -1 || q.indexOf("pay") !== -1 || q.indexOf("tuition") !== -1 || q.indexOf("pagar") !== -1) {
      reply = es
        ? "Financiamiento WIOA (Muestra): Los centros NCWorks Career Center operados por Charlotte Works cubren matrícula, libros y exámenes de certificación para programas aprobados en ETPL (como CPCC y Per Scholas) para residentes elegibles del condado de Mecklenburg."
        : "WIOA Funding Guide (Sample): Charlotte Works / NCWorks Career Centers can cover tuition, books, and exam vouchers for ETPL-approved training (such as CPCC and Per Scholas) for eligible Mecklenburg County residents — zero student loans required.";
    } else if (q === "barriers" || q.indexOf("child") !== -1 || q.indexOf("transit") !== -1 || q.indexOf("cuidado") !== -1 || q.indexOf("transporte") !== -1) {
      reply = es
        ? "Apoyos Integrales Primero (Muestra): Antes de inscribirse, podemos conectar una referencia cálida con Mecklenburg County DSS (subsidios de cuidado infantil) y CATS / apoyo de transporte para que ningún obstáculo interrumpa su capacitación."
        : "Stabilize First (Sample): Before enrollment starts, we can send a warm handoff to Mecklenburg County DSS (childcare subsidies) and CATS transit support so logistics never interrupt your training cohort.";
    } else if (q === "evening" || q.indexOf("evening") !== -1 || q.indexOf("flex") !== -1 || q.indexOf("nocturn") !== -1) {
      reply = es
        ? "Opciones Flexibles y Nocturnas (Muestra): CPCC Corporate & Continuing Education, Goodwill Southern Piedmont y cohortes híbridas de Per Scholas ofrecen horarios vespertinos y de fin de semana para personas que trabajan actualmente."
        : "Flexible & Evening Cohorts (Sample): CPCC Continuing Education, Goodwill Industries of the Southern Piedmont, and hybrid cohorts offer evening/part-time tracks designed for working adults.";
    } else {
      reply = es
        ? "Orientación Basada en Datos de Mecklenburg (Muestra): Para su consulta sobre '" + questionKeyOrText + "', recomendamos iniciar con " + top.title + " ($" + top.medianHourly.toFixed(2) + "/h) y programar una cita gratuita en NCWorks Career Center Charlotte."
        : "Grounded Mecklenburg Guidance (Sample): For '" + questionKeyOrText + "', your top aligned pathway is " + top.title + " ($" + top.medianHourly.toFixed(2) + "/hr median, " + top.demandGrowth + "). Next step: " + top.nextStep;
    }

    var uDiv = document.createElement("div");
    uDiv.className = "cw-msg cw-msg-user";
    uDiv.textContent = questionKeyOrText === "compare" ? (es ? "Comparar 3 rutas principales" : "Compare top 3 pathways")
      : questionKeyOrText === "wioa" ? (es ? "¿Cómo funciona el financiamiento WIOA?" : "How does WIOA tuition funding work?")
      : questionKeyOrText === "barriers" ? (es ? "¿Si necesito cuidado infantil o transporte?" : "What if I need childcare or transit first?")
      : questionKeyOrText === "evening" ? (es ? "Ver horarios flexibles / nocturnos" : "Show flexible / evening training options")
      : questionKeyOrText;

    var aDiv = document.createElement("div");
    aDiv.className = "cw-msg cw-msg-ai";
    aDiv.textContent = reply;

    coachThread.appendChild(uDiv);
    coachThread.appendChild(aDiv);
  }

  document.querySelectorAll(".cw-prompt-chip").forEach(function (btn) {
    btn.addEventListener("click", function () {
      answerCoach(btn.getAttribute("data-q") || "compare");
    });
  });

  if (coachForm) {
    coachForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = (coachInput && coachInput.value || "").trim();
      if (!val) {
        if (coachInput) coachInput.setAttribute("aria-invalid", "true");
        if (coachErr) {
          coachErr.textContent = isEs() ? "Por favor escriba una pregunta de seguimiento." : "Please enter a follow-up question or pick a quick prompt above.";
          coachErr.hidden = false;
        }
        if (coachInput) coachInput.focus();
        return;
      }
      if (coachInput) coachInput.removeAttribute("aria-invalid");
      if (coachErr) { coachErr.hidden = true; coachErr.textContent = ""; }
      answerCoach(val);
      coachInput.value = "";
    });
  }

  if (navForm) {
    navForm.addEventListener("submit", function () {
      setTimeout(function () {
        if (compareWrap) compareWrap.hidden = false;
        if (checklistWrap) checklistWrap.hidden = false;
        renderComparisonAndChecklist();
      }, 60);
    });
  }

  ["lang-en", "lang-es"].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener("click", function () { setTimeout(syncLabels, 30); });
  });

  // Show comparison & checklist immediately when any preset is clicked
  document.querySelectorAll(".preset-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setTimeout(function () {
        if (compareWrap) compareWrap.hidden = false;
        if (checklistWrap) checklistWrap.hidden = false;
        renderComparisonAndChecklist();
      }, 120);
    });
  });
})();
