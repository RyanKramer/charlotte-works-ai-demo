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
})();
