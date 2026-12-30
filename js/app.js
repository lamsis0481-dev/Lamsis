(function () {
  const app = document.getElementById("app");
  const data = window.STEEL_DATA;

  function stageById(id) {
    return data.stages.find((s) => s.id === id);
  }

  function stepById(stage, stepId) {
    return stage.steps.find((s) => s.id === stepId);
  }

  function withEn(zh, en) {
    return en ? `${zh} <span class="en">${en}</span>` : zh;
  }

  function parseHash() {
    const raw = (location.hash || "#/").replace(/^#/, "");
    const parts = raw.split("/").filter(Boolean);
    if (parts[0] === "glossary") return { view: "glossary" };
    if (parts[0] === "stage" && parts[1]) {
      return { view: parts[2] ? "step" : "stage", stageId: parts[1], stepId: parts[2] };
    }
    return { view: "home" };
  }

  function node(stageId, tone) {
    const stage = stageById(stageId);
    return `<a class="node ${tone || ""}" href="#/stage/${stage.id}" data-stage="${stage.id}">
      <strong>${stage.name}</strong>
      <span class="en">${stage.en}</span>
      <span>${stage.short}</span>
    </a>`;
  }

  function renderHome() {
    const prep = ["coking", "sintering", "pelletizing"].map((id) => node(id, "hot")).join("");
    const afterPrep = ["blast-furnace", "hot-metal", "bof", "refining", "casting"].map((id, i) => {
      const tone = id === "blast-furnace" ? "hot" : "steel";
      return (i ? `<span class="arrow">→</span>` : "") + node(id, tone);
    }).join("");
    const long = `<p class="hint">原料准备，三路并行</p><div class="flow prep">${prep}</div><p class="hint">随后进入冶炼主线</p><div class="flow">${afterPrep}<span class="arrow">→</span><span class="node"><strong>轧钢</strong><span class="en">Rolling</span><span>加热后成材，本课不展开</span></span></div>`;
    const short = data.shortRoute.map((id, i) => {
      return (i ? `<span class="arrow">→</span>` : "") + node(id, "steel");
    }).join("");
    const cards = data.stages.map((s) => `
      <a class="card" href="#/stage/${s.id}" data-stage="${s.id}">
        <h3>${withEn(s.name, s.en)}</h3>
        <p>${s.purpose}</p>
      </a>`).join("");

    app.innerHTML = `
      <section class="hero">
        <h1>从矿石到钢坯，按工序点进去学</h1>
        <p class="lead">先看长流程和短流程。点任一工序，再点里面的分步。每一步都写清：流程位置、目的、物料发生了什么变化、用什么设备，以及真正要紧的温度。</p>
      </section>
      <section class="route">
        <h2>长流程：${withEn("高炉", "Blast Furnace")}—${withEn("转炉", "BOF")}</h2>
        <p class="hint">铁矿石先炼成铁水，再炼成钢。焦炭、烧结矿、球团矿一起进高炉 Blast Furnace。</p>
        ${long}
      </section>
      <section class="route">
        <h2>短流程：废钢—${withEn("电炉", "EAF")}</h2>
        <p class="hint">电炉熔化废钢，可配直接还原铁或铁水。后面同样进入精炼和连铸。</p>
        <div class="flow">${short}<span class="arrow">→</span><span class="node"><strong>轧钢</strong><span class="en">Rolling</span><span>加热后成材，本课不展开</span></span></div>
      </section>
      <section class="panel">
        <h2>铁水和钢水差在哪里</h2>
        <p>铁水 Hot Metal 是高炉出来的液态生铁，碳大约 2.0%–4.3%，还含硅、锰、硫、磷，性脆。钢水 Molten Steel 碳大约 0.02%–2.0%，硫磷更低，并按钢种加入合金，才能轧、锻。炼钢就是把多余的碳和杂质氧化掉，再把氧、硫、气体和夹杂降下来。</p>
      </section>
      <section>
        <h2>全部工序</h2>
        <div class="grid">${cards}</div>
      </section>
    `;
  }

  function renderStage(stageId) {
    const stage = stageById(stageId);
    if (!stage) return renderMissing();
    const flow = stage.steps.map((step, i) => {
      return (i ? `<span class="arrow">→</span>` : "") +
        `<a class="node" href="#/stage/${stage.id}/${step.id}" data-step="${step.id}"><strong>${step.name}</strong><span class="en">${step.en || ""}</span><span>第 ${i + 1} 步</span></a>`;
    }).join("");
    const list = stage.steps.map((step, i) => `
      <a class="step-link" href="#/stage/${stage.id}/${step.id}" data-step="${step.id}">
        <span class="num">${i + 1}</span>
        <span><strong>${withEn(step.name, step.en)}</strong><br><small>${step.purpose}</small></span>
        <small>进入</small>
      </a>`).join("");
    const choices = (stage.choices || []).map((c) => `<li>${c}</li>`).join("");

    app.innerHTML = `
      <div class="crumb"><a href="#/">总流程</a> / ${withEn(stage.name, stage.en)}</div>
      <section class="hero">
        <div class="kicker">${stage.group}</div>
        <h1>${withEn(stage.name, stage.en)}</h1>
        <p class="lead">${stage.purpose}</p>
      </section>
      <section class="panel">
        <h2>本工序流程</h2>
        <div class="flow">${flow}</div>
      </section>
      <section class="panel">
        <h2>分步学习</h2>
        <div class="steps">${list}</div>
      </section>
      ${choices ? `<section class="panel"><h2>常见设备怎么选</h2><ul>${choices}</ul></section>` : ""}
    `;
  }

  function renderStep(stageId, stepId) {
    const stage = stageById(stageId);
    if (!stage) return renderMissing();
    const index = stage.steps.findIndex((s) => s.id === stepId);
    const step = stage.steps[index];
    if (!step) return renderMissing();
    const prev = stage.steps[index - 1];
    const next = stage.steps[index + 1];
    const flow = stage.steps.map((s, i) => {
      const current = s.id === step.id ? "hot" : "";
      return (i ? `<span class="arrow">→</span>` : "") +
        `<a class="node ${current}" href="#/stage/${stage.id}/${s.id}" data-step="${s.id}"><strong>${s.name}</strong><span class="en">${s.en || ""}</span></a>`;
    }).join("");
    const changes = step.changes.map((c) => `<li>${c}</li>`).join("");
    const equipment = step.equipment.map((c) => `<li>${c}</li>`).join("");
    const temps = (step.temps || []).map((t) => `<span class="temp">${t}</span>`).join("");

    app.innerHTML = `
      <div class="crumb"><a href="#/">总流程</a> / <a href="#/stage/${stage.id}">${withEn(stage.name, stage.en)}</a> / ${withEn(step.name, step.en)}</div>
      <section class="hero">
        <div class="kicker">${withEn(stage.name, stage.en)} · 第 ${index + 1} / ${stage.steps.length} 步</div>
        <h1>${withEn(step.name, step.en)}</h1>
        <p class="lead">${step.purpose}</p>
      </section>
      <section class="panel">
        <h2>它在流程里的位置</h2>
        <div class="flow">${flow}</div>
      </section>
      <section class="panel facts">
        <div class="fact"><h3>目的</h3><p>${step.purpose}</p></div>
        <div class="fact"><h3>发生了什么变化</h3><ul>${changes}</ul></div>
        <div class="fact"><h3>用什么设备</h3><ul>${equipment}</ul></div>
        ${temps ? `<div class="fact"><h3>关键温度</h3><div class="temps">${temps}</div><p class="note">只作量级参照，现场以本厂规程为准。</p></div>` : `<div class="fact"><h3>关键温度</h3><p>这一步不以温度为主要控制点，抓住物料和设备即可。</p></div>`}
      </section>
      <div class="pager">
        ${prev ? `<a href="#/stage/${stage.id}/${prev.id}">上一步：${withEn(prev.name, prev.en)}</a>` : `<a class="ghost" href="#/stage/${stage.id}">返回</a>`}
        ${next ? `<a href="#/stage/${stage.id}/${next.id}">下一步：${withEn(next.name, next.en)}</a>` : `<a href="#/stage/${stage.id}">回到${stage.name}</a>`}
      </div>
    `;
  }

  function renderGlossary() {
    const items = data.glossary.map((g) => `
      <div class="term" data-term="${g.term}">
        <strong>${withEn(g.term, g.en)}</strong>
        <span>${g.meaning}</span>
      </div>`).join("");
    app.innerHTML = `
      <div class="crumb"><a href="#/">总流程</a> / 术语</div>
      <section class="hero">
        <h1>核心术语</h1>
        <p class="lead">先记这些词，再回到工序里看它们出现在哪一步。</p>
      </section>
      <input class="search" id="glossary-search" type="search" placeholder="搜索术语，例如：软熔带、复吹、结晶器、Blast Furnace" />
      <div class="glossary" id="glossary-list">${items}</div>
    `;
    const input = document.getElementById("glossary-search");
    input.addEventListener("input", () => {
      const q = input.value.trim();
      document.querySelectorAll("#glossary-list .term").forEach((el) => {
        const text = el.textContent;
        el.style.display = !q || text.includes(q) ? "grid" : "none";
      });
    });
  }

  function renderMissing() {
    app.innerHTML = `
      <section class="hero">
        <h1>没有找到这一页</h1>
        <p class="lead"><a href="#/">回到总流程</a></p>
      </section>`;
  }

  function render() {
    const route = parseHash();
    if (route.view === "glossary") renderGlossary();
    else if (route.view === "stage") renderStage(route.stageId);
    else if (route.view === "step") renderStep(route.stageId, route.stepId);
    else renderHome();
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", render);
  render();
})();
