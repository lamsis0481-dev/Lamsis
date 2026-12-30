(function () {
  const app = document.getElementById("app");
  const data = window.STEEL_DATA;

  function stageById(id) {
    return data.stages.find((s) => s.id === id);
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

  function equipmentOf(stageId, stepId) {
    const items = (window.STEEL_EQUIPMENT && window.STEEL_EQUIPMENT[stageId]) || [];
    if (!stepId) return items;
    return items.filter((item) => (item.steps || []).includes(stepId));
  }

  function introOf(img) {
    const intros = window.STEEL_EQUIPMENT_INTROS || {};
    return intros[img.id] || img.note || "";
  }

  function overviewOf(stageId) {
    const items = equipmentOf(stageId);
    return items.find((item) => item.overview) || items[0];
  }

  function cardKind(img) {
    if (img.diagram) return "both";
    return img.kind === "diagram" ? "diagram" : "photo";
  }

  function kindLabel(img) {
    const kind = cardKind(img);
    if (kind === "both") return "照片 Photo + 示意图 Diagram";
    if (kind === "diagram") return "示意图 Diagram";
    return "照片 Photo";
  }

  function media(img) {
    const photo = `<img src="${img.src}" alt="${img.name} ${img.en}" data-equip-img="${img.src}" />`;
    if (!img.diagram) return photo;
    return `${photo}<img class="function-diagram" src="${img.diagram}" alt="${img.name} ${img.en} 示意图" data-equip-img="${img.diagram}" />`;
  }

  function overviewFigure(stageId) {
    const img = overviewOf(stageId);
    if (!img) return "";
    const source = img.source
      ? `<a href="${img.source}" target="_blank" rel="noopener noreferrer">来源</a>`
      : "";
    const diagramCredit = img.diagram ? " 功能图为示意图 Diagram，本课绘制。" : "";
    return `<section class="panel">
      <h2>工序总貌</h2>
      <figure class="equip overview ${cardKind(img)}" data-equip="${img.en}">
        ${media(img)}
        <figcaption>
          <strong>${withEn(img.name, img.en)}</strong>
          <span class="kind">${kindLabel(img)}</span>
          <p>${introOf(img)}</p>
          <small>${img.credit || ""} ${source}${diagramCredit}</small>
        </figcaption>
      </figure>
      <p class="note">各台设备的图片和简介在下面的分步里，按使用它们的那一步查看。</p>
    </section>`;
  }

  function gallery(images, heading) {
    if (!images || !images.length) return "";
    const index = images.map((img) =>
      `<button type="button" class="chip" data-jump-equip="${img.id}">${img.name} <span class="en">${img.en}</span></button>`
    ).join("");
    const cards = images.map((img) => {
      const source = img.source
        ? `<a href="${img.source}" target="_blank" rel="noopener noreferrer">来源</a>`
        : "";
      const diagramCredit = img.diagram ? " 功能图为示意图 Diagram，本课绘制。" : "";
      return `<figure class="equip ${cardKind(img)}" id="equip-${img.id}" data-equip="${img.en}">
        ${media(img)}
        <figcaption>
          <strong>${withEn(img.name, img.en)}</strong>
          <span class="kind">${kindLabel(img)}</span>
          <p class="intro">${introOf(img)}</p>
          <small>${img.credit || ""} ${source}${diagramCredit}</small>
        </figcaption>
      </figure>`;
    }).join("");
    return `<section class="panel">
      <h2>${heading || "关键设备"}</h2>
      <div class="equip-index">${index}</div>
      <div class="gallery">${cards}</div>
    </section>`;
  }

  function kilnNote(stageId) {
    if (stageId !== "sintering") return "";
    return `<section class="panel callout">
      <h2>回转窑在哪里</h2>
      <p>回转窑 Rotary Kiln 用在球团的链箅机—回转窑 Grate-Kiln 路线，负责把预热后的球高温焙烧。烧结用的是带式烧结机抽风烧结，烧结机上没有回转窑。</p>
      <p><a class="text-link" href="#/stage/pelletizing/roast" data-jump-equip="rotary-kiln">去球团焙烧步骤看回转窑照片</a></p>
    </section>`;
  }

  function bindEquipJumps() {
    document.querySelectorAll("[data-jump-equip]").forEach((el) => {
      el.addEventListener("click", () => {
        const id = el.getAttribute("data-jump-equip");
        if (el.tagName === "A") sessionStorage.setItem("jumpEquip", id);
        else {
          const target = document.getElementById("equip-" + id);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
    const jump = sessionStorage.getItem("jumpEquip");
    if (!jump) return;
    sessionStorage.removeItem("jumpEquip");
    const target = document.getElementById("equip-" + jump);
    if (target) target.scrollIntoView({ block: "start" });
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
        <p class="lead">先看长流程和短流程。每个工序先看一张总貌图，再点进分步。每一步列出这一步用到的设备，每台都有图片和简介。高炉仍是一座连续反应器，分步只是为了把装料、鼓风、炉内区域和出铁分开看。</p>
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

  function renderProcess(stage) {
    const process = stage.process;
    const sections = process.sections.map((section) => `
      <section class="panel">
        <h2>${withEn(section.title, section.en)}</h2>
        ${section.paragraphs.map((p) => `<p>${p}</p>`).join("")}
      </section>`).join("");
    const equipment = process.equipment.map((item) => `<li>${item}</li>`).join("");
    const temps = process.temps.map((t) => `<span class="temp">${t}</span>`).join("");
    const choices = (stage.choices || []).map((c) => `<li>${c}</li>`).join("");

    app.innerHTML = `
      <div class="crumb"><a href="#/">总流程</a> / ${withEn(stage.name, stage.en)}</div>
      <section class="hero">
        <div class="kicker">${stage.group}</div>
        <h1>${withEn(stage.name, stage.en)}</h1>
        <p class="lead">${stage.purpose}</p>
      </section>
      ${gallery(equipmentOf(stage.id))}
      <section class="panel">
        <h2>一座连续反应器</h2>
        <p>${process.lead}</p>
      </section>
      ${sections}
      <section class="panel">
        <h2>用什么设备</h2>
        <ul>${equipment}</ul>
      </section>
      <section class="panel">
        <h2>关键温度</h2>
        <div class="temps">${temps}</div>
        <p class="note">只作量级参照，现场以本厂规程为准。</p>
      </section>
      ${choices ? `<section class="panel"><h2>常见设备怎么选</h2><ul>${choices}</ul></section>` : ""}
    `;
  }

  function renderStage(stageId) {
    const stage = stageById(stageId);
    if (!stage) return renderMissing();
    if (stage.layout === "process" && !stage.steps) return renderProcess(stage);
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
      ${overviewFigure(stage.id)}
      ${kilnNote(stage.id)}
      ${stage.process ? `<section class="panel"><h2>一座连续反应器</h2><p>${stage.process.lead}</p></section>` : ""}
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
    if (!stage.steps) return renderProcess(stage);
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
      ${gallery(equipmentOf(stage.id, step.id), "这一步的设备")}
      ${step.detail ? `<section class="panel"><h2>这一步在讲什么</h2>${step.detail.map((p) => `<p>${p}</p>`).join("")}</section>` : ""}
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
    const jumping = Boolean(sessionStorage.getItem("jumpEquip"));
    bindEquipJumps();
    if (!jumping) window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", render);
  render();
})();
