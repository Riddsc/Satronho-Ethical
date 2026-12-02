/* ============================================================
   Satronho Ethical — Motor de la app (SPA, vanilla JS)
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Iconos SVG ---------- */
  const IC = {
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    legal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M5 7h14M7 7l-3 7a4 4 0 0 0 6 0l-3-7zM17 7l-3 7a4 4 0 0 0 6 0l-3-7z"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.5 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.5a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
    tip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/></svg>',
    lab: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2v6l-5 9a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 17l-5-9V2M9 2h6M7.5 14h9"/></svg>',
    fix: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 1-5.2 5.2l-5.3 5.3a1.8 1.8 0 0 0 2.6 2.6l5.3-5.3a4 4 0 0 0 5.2-5.2l-2.3 2.3-2-2 2.3-2.3z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
    arrowR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.1 9a3 3 0 1 1 4.5 2.6c-.9.5-1.6 1.4-1.6 2.4M12 17h.01"/><circle cx="12" cy="12" r="10"/></svg>',
  };
  const CO_IC = { legal: IC.legal, peligro: IC.warn, tip: IC.tip, lab: IC.lab, fix: IC.fix };
  const CO_TITLE = { legal: "Legal", peligro: "Cuidado", tip: "Tip", lab: "En el laboratorio", fix: "Corrección" };

  /* ---------- Estado / progreso ---------- */
  const LS = "se_progress_v1";
  const RULES_KEY = "se_rules_ok_v1";
  const defState = { done: {}, xp: 0, quiz: {} };
  let state = load();
  function load() { try { return Object.assign({}, defState, JSON.parse(localStorage.getItem(LS)) || {}); } catch (e) { return Object.assign({}, defState); } }
  function save() { try { localStorage.setItem(LS, JSON.stringify(state)); } catch (e) {} }

  /* ---------- Índices ---------- */
  const allLessons = [];
  COURSE.modulos.forEach(m => m.lessons.forEach(l => allLessons.push({ mod: m, lesson: l })));
  const totalLessons = allLessons.length;
  function lessonIndex(id) { return allLessons.findIndex(x => x.lesson.id === id); }
  function modDone(m) { return m.lessons.every(l => state.done[l.id]); }
  function doneCount() { return Object.keys(state.done).filter(k => state.done[k]).length; }

  /* ---------- Utilidades ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  const $ = (s, r = document) => r.querySelector(s);

  function toast(msg) {
    let wrap = $(".toast-wrap");
    if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; document.body.appendChild(wrap); }
    const t = document.createElement("div");
    t.className = "toast"; t.innerHTML = IC.check + "<span>" + esc(msg) + "</span>";
    wrap.appendChild(t);
    setTimeout(() => { t.style.transition = "opacity .3s, transform .3s"; t.style.opacity = "0"; t.style.transform = "translateY(10px)"; setTimeout(() => t.remove(), 320); }, 2400);
  }

  /* ---------- Render: barra lateral ---------- */
  function renderSide() {
    const nav = COURSE.modulos.map(m => {
      const items = m.lessons.map(l => {
        const done = state.done[l.id] ? " complete" : "";
        return `<button class="nav-item${done}" data-go="l/${l.id}"><span>${esc(l.t)}</span><span class="tick">${IC.check}</span></button>`;
      }).join("");
      return `<div class="nav-group${modDone(m) ? " done" : ""}" data-mod="${m.id}">
        <button class="nav-head"><span class="dot"></span><span>${esc(m.t)}</span><span class="chev">${IC.chev}</span></button>
        <div class="nav-items"><div>${items}</div></div>
      </div>`;
    }).join("");

    const pct = Math.round((doneCount() / totalLessons) * 100);
    $("#side").innerHTML = `
      <div class="brand" data-go="home">
        <div class="brand-mark">${IC.shield}</div>
        <div><div class="brand-name">Satronho <b>Ethical</b></div><div class="brand-sub">Seguridad defensiva</div></div>
      </div>
      <div class="side-progress">
        <div class="lbl"><span>Tu progreso</span><span>${pct}%</span></div>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <div class="meta"><span><b>${doneCount()}</b>/${totalLessons} lecciones</span><span><b>${state.xp}</b> XP</span></div>
      </div>
      <nav class="nav">
        <button class="nav-item" data-go="home" style="padding-left:var(--s2)">${IC.target}<span style="margin-left:6px">Inicio</span></button>
        ${nav}
        <button class="nav-item" data-go="reglas" style="padding-left:var(--s2)">${IC.legal}<span style="margin-left:6px">Reglas y ética</span></button>
        <button class="nav-item" data-go="glosario" style="padding-left:var(--s2)">${IC.book}<span style="margin-left:6px">Glosario</span></button>
        <button class="nav-item" data-go="chuletas" style="padding-left:var(--s2)">${IC.bolt}<span style="margin-left:6px">Chuletas</span></button>
        <button class="nav-item" data-go="certs" style="padding-left:var(--s2)">${IC.shield}<span style="margin-left:6px">Certificaciones</span></button>
      </nav>
      <div class="side-foot">Hecho por <b>Ridds</b> · Solo para fines educativos y defensivos.<br>Practica siempre en tu propio laboratorio.</div>`;
  }

  /* ---------- Render: bloques de contenido ---------- */
  function renderBlock(b) {
    switch (b.tipo) {
      case "p": return `<p>${b.html}</p>`;
      case "h": return `<h3>${b.html}</h3>`;
      case "list": return `<ul>${b.items.map(i => `<li>${i}</li>`).join("")}</ul>`;
      case "ol": return `<ol>${b.items.map(i => `<li>${i}</li>`).join("")}</ol>`;
      case "steps": return `<ol class="steps">${b.items.map(i => `<li>${i}</li>`).join("")}</ol>`;
      case "code": return `<div class="code"><div class="code-top"><div class="dots"><i></i><i></i><i></i></div><span class="lang">${esc(b.lang || "")}</span><button class="copy" data-copy>${IC.copy}<span>copiar</span></button></div><pre><code>${esc(b.src)}</code></pre></div>`;
      case "callout": {
        const k = b.kind || "tip";
        return `<div class="callout co-${k}"><span class="ic">${CO_IC[k] || IC.tip}</span><div class="co-body"><div class="co-title">${esc(b.title || CO_TITLE[k] || "")}</div><p>${b.html}</p></div></div>`;
      }
      case "split": {
        const det = `<div class="s-detect"><h4>${IC.target}${esc(b.detectTitle || "Cómo se detecta")}</h4><ul>${b.detect.map(i => `<li>${i}</li>`).join("")}</ul></div>`;
        if (b.noFix) return `<div class="split" style="grid-template-columns:1fr">${det}</div>`;
        const fix = `<div class="s-fix"><h4>${IC.fix}${esc(b.fixTitle || "Cómo se corrige")}</h4><ul>${b.fix.map(i => `<li>${i}</li>`).join("")}</ul></div>`;
        return `<div class="split">${det}${fix}</div>`;
      }
      default: return "";
    }
  }

  /* ---------- Vistas ---------- */
  function viewHome() {
    const pct = Math.round((doneCount() / totalLessons) * 100);
    const mods = COURSE.modulos.map((m, i) => {
      const dcount = m.lessons.filter(l => state.done[l.id]).length;
      const mp = Math.round((dcount / m.lessons.length) * 100);
      return `<button class="mod-card" data-go="l/${m.lessons[0].id}" style="--accent:${m.accent}33">
        <span class="lvl" style="color:${m.accent}">${esc(m.lvl)}</span>
        <div class="mnum">${esc(m.n)}</div>
        <h3>${esc(m.t)}</h3>
        <p>${esc(m.desc)}</p>
        <div class="mfoot">
          <span class="guide"><span class="pup">${m.guide.split(" ")[0]}</span> ${esc(m.guide.split(" ").slice(1).join(" "))}</span>
          <span class="mbar"><i style="width:${mp}%;background:${m.accent}"></i></span>
          <span>${m.lessons.length} lecc.</span>
        </div>
      </button>`;
    }).join("");

    const started = doneCount() > 0;
    const next = started ? (allLessons.find(x => !state.done[x.lesson.id]) || allLessons[0]) : allLessons[0];

    return `<div class="view screen-in">
      <section class="hero">
        <span class="eyebrow">${IC.shield} Hacking ético · 100% defensivo</span>
        <h1>Aprende a <span class="g">romper</span> para saber <span class="g">proteger</span>.</h1>
        <p class="lead">Un curso de cero a avanzado en seguridad informática, en español. Encuentra las fallas como un atacante y ciérralas como un profesional — siempre en tu propio laboratorio y del lado correcto de la ley.</p>
        <div class="hero-cta">
          <button class="btn btn-primary" data-go="l/${next.lesson.id}">${started ? "Continuar" : "Empezar ahora"} ${IC.arrowR}</button>
          <button class="btn btn-ghost" data-go="reglas">${IC.legal} Leer las reglas</button>
        </div>
        <div class="stats-row">
          <div class="stat"><b>${COURSE.modulos.length}</b><span>módulos</span></div>
          <div class="stat"><b>${totalLessons}</b><span>lecciones</span></div>
          <div class="stat"><b>${pct}%</b><span>completado</span></div>
          <div class="stat"><b>${state.xp}</b><span>XP ganada</span></div>
        </div>
      </section>

      <div class="sec-title"><h2>Ruta de aprendizaje</h2><span class="ln"></span><span class="mono">cero → avanzado</span></div>
      <div class="mod-grid">${mods}</div>

      <div class="sec-title"><h2>Herramientas del curso</h2><span class="ln"></span></div>
      <div class="mod-grid">
        <button class="mod-card" data-go="reglas" style="--accent:#FFB02033"><span class="lvl" style="color:#FFB020">Primero</span><div class="mnum">// lee esto</div><h3>Reglas y ética</h3><p>El marco legal (Ley 1273), el código de conducta y la plantilla de autorización. La base de todo.</p></button>
        <button class="mod-card" data-go="glosario" style="--accent:#58C4FF33"><span class="lvl" style="color:#58C4FF">Consulta</span><div class="mnum">// términos</div><h3>Glosario</h3><p>Todos los términos clave explicados en cristiano, para que nada te suene a chino.</p></button>
        <button class="mod-card" data-go="chuletas" style="--accent:#3DF5B033"><span class="lvl" style="color:#3DF5B0">Práctico</span><div class="mnum">// comandos</div><h3>Chuletas</h3><p>Los comandos y checklists que vas a usar una y otra vez, a la mano.</p></button>
      </div>
    </div>`;
  }

  function viewLesson(id) {
    const idx = lessonIndex(id);
    if (idx < 0) return viewHome();
    const { mod, lesson } = allLessons[idx];
    const prev = idx > 0 ? allLessons[idx - 1] : null;
    const next = idx < totalLessons - 1 ? allLessons[idx + 1] : null;
    const done = !!state.done[lesson.id];

    const toc = lesson.blocks.filter(b => b.tipo === "h").map((b, i) => {
      const txt = b.html.replace(/<[^>]+>/g, "");
      return `<a href="#sec-${i}" data-toc>${esc(txt)}</a>`;
    }).join("");

    let hc = 0;
    const body = lesson.blocks.map(b => {
      if (b.tipo === "h") { const out = `<h2 id="sec-${hc}">${b.html}</h2>`; hc++; return out; }
      return renderBlock(b);
    }).join("");

    const quiz = lesson.quiz && lesson.quiz.length ? `
      <div class="quiz" id="quiz">
        <div class="quiz-h"><div class="qbadge">${IC.quiz}</div><div><h3>Pon a prueba lo aprendido</h3><span>${lesson.quiz.length} preguntas · responde para ganar XP</span></div></div>
        ${lesson.quiz.map((q, qi) => `
          <div class="q" data-q="${qi}">
            <div class="q-p"><span class="qn">${qi + 1}.</span>${esc(q.q)}</div>
            ${q.opts.map((o, oi) => `<button class="opt" data-opt="${oi}"><span class="mk">${String.fromCharCode(65 + oi)}</span><span>${esc(o)}</span></button>`).join("")}
            <div class="q-exp" data-exp><b>Explicación.</b> ${q.exp}</div>
          </div>`).join("")}
      </div>` : "";

    return `<div class="view screen-in">
      <div class="lesson">
        <div class="lesson-main">
          <div class="l-head">
            <div class="kick">${esc(mod.n)} · ${esc(mod.lvl)}</div>
            <h1>${esc(lesson.t)}</h1>
            <div class="l-objetivo">${IC.target}<div><b>Objetivo.</b> ${esc(lesson.obj)}</div></div>
          </div>
          <div class="content">${body}</div>
          ${quiz}
          <div class="l-nav">
            ${prev ? `<button class="btn btn-ghost" data-go="l/${prev.lesson.id}">${IC.arrowL} Anterior</button>` : `<span class="spacer"></span>`}
            <button class="btn ${done ? "btn-ghost" : "btn-primary"}" data-complete="${lesson.id}">${done ? IC.check + " Completada" : "Marcar como completada"}</button>
            ${next ? `<button class="btn btn-ghost" data-go="l/${next.lesson.id}">Siguiente ${IC.arrowR}</button>` : `<span class="spacer"></span>`}
          </div>
        </div>
        <aside class="l-aside">
          <div class="toc"><div class="toc-t">En esta lección</div>${toc || '<a href="#quiz" data-toc>Quiz</a>'}</div>
          <button class="btn ${done ? "btn-ghost" : "btn-primary"} btn-sm" data-complete="${lesson.id}" style="width:100%">${done ? "✓ Completada" : "Completar lección"}</button>
        </aside>
      </div>
    </div>`;
  }

  function viewReglas() {
    return `<div class="view screen-in">
      <div class="page-head">
        <h1>Reglas y ética del curso</h1>
        <p>Esto no es relleno: es lo que separa a un profesional de la seguridad de un delincuente. Léelo y vívelo.</p>
      </div>
      <div class="content" style="max-width:800px">
        <div class="callout co-legal"><span class="ic">${IC.legal}</span><div class="co-body"><div class="co-title">La regla de oro</div><p>Nunca accedas, escanees ni pruebes un sistema, red o cuenta que no sea tuyo o para el que no tengas una <strong>autorización escrita y firmada</strong>. Sin permiso, no hay “hacking ético”: hay delito.</p></div></div>

        <h2 id="sec-0">Dónde SÍ puedes practicar</h2>
        <ul>
          <li>Tu propio laboratorio de máquinas virtuales aisladas.</li>
          <li>Plataformas hechas para eso: TryHackMe, Hack The Box, PortSwigger Academy, OverTheWire, VulnHub, picoCTF.</li>
          <li>Sistemas de terceros <strong>solo</strong> con autorización escrita, o dentro del scope de un programa de bug bounty.</li>
        </ul>

        <h2 id="sec-1">Marco legal (Colombia)</h2>
        <p>La <strong>Ley 1273 de 2009</strong> tipifica los delitos informáticos en Colombia. Recuerda: el <em>acceso abusivo a un sistema informático</em> es delito por el solo hecho de entrar sin permiso, aunque no robes ni dañes nada. También se castigan la interceptación de datos, el daño informático, el uso de malware, la violación de datos personales y la suplantación de sitios web.</p>
        <div class="callout co-peligro"><span class="ic">${IC.warn}</span><div class="co-body"><div class="co-title">No hay “versión ética” de esto</div><p>Saltarse suscripciones o pagos para no pagar es fraude. Entrar a la cuenta de otra persona “para ayudar” sin su permiso es acceso abusivo. Este curso no enseña eso: enseña a <strong>encontrar y corregir</strong> fallas, y a <strong>reportarlas</strong> por los canales correctos.</p></div></div>

        <h2 id="sec-2">Código de conducta</h2>
        <ol class="steps">
          <li>Actúo siempre con autorización y dentro del alcance acordado.</li>
          <li>No causo daño: no borro, altero ni expongo datos reales de personas.</li>
          <li>Reporto lo que encuentro de forma responsable y privada a quien corresponde.</li>
          <li>Protejo la información a la que accedo y respeto la privacidad.</li>
          <li>Uso lo que aprendo para defender a las personas y los negocios, nunca para aprovecharme de ellos.</li>
        </ol>

        <h2 id="sec-3">Antes de tocar un sistema de un tercero</h2>
        <p>Necesitas tres cosas por escrito: el <strong>alcance</strong> (qué sí y qué no), las <strong>reglas de enfrentamiento</strong> (horarios, técnicas permitidas, contactos de emergencia) y la <strong>autorización firmada</strong> por alguien con poder para darla. Si no tienes el papel, no tienes permiso.</p>
        <div class="callout co-tip"><span class="ic">${IC.tip}</span><div class="co-body"><div class="co-title">Divulgación responsable</div><p>Si encuentras una falla, repórtala en privado al dueño y dale tiempo de corregir antes de hacerla pública. Muchas empresas lo premian con programas de bug bounty (HackerOne, Bugcrowd).</p></div></div>
      </div>
    </div>`;
  }

  function viewGlosario() {
    const items = COURSE.glosario.map(g => `<dl class="gl"><dt>${esc(g.t)}</dt><dd>${esc(g.d)}</dd></dl>`).join("");
    return `<div class="view screen-in"><div class="page-head"><h1>Glosario</h1><p>Los términos que vas a escuchar todo el tiempo, explicados sin enredos.</p></div><div class="gloss">${items}</div></div>`;
  }

  function viewChuletas() {
    const sheets = COURSE.chuletas.map(s => `
      <div class="sheet">
        <div class="sheet-h"><span>${s.icon}</span> ${esc(s.t)}</div>
        <table><tbody>${s.rows.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table>
      </div>`).join("");
    return `<div class="view screen-in"><div class="page-head"><h1>Chuletas</h1><p>Comandos y checklists a la mano. Recuerda: todo contra tu laboratorio o con permiso.</p></div>
      <div class="callout co-peligro" style="max-width:800px"><span class="ic">${IC.warn}</span><div class="co-body"><div class="co-title">Antes de usar cualquier comando</div><p>Las herramientas de escaneo y prueba van contra sistemas <strong>tuyos</strong> o autorizados. Apuntarlas a terceros es delito.</p></div></div>
      ${sheets}</div>`;
  }

  function viewCerts() {
    const list = COURSE.certs.map(c => `
      <div class="cert"><div class="cnum">${esc(c.n)}</div>
        <div><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p></div>
        <div class="clvl">${esc(c.lvl)}</div>
      </div>`).join("");
    return `<div class="view screen-in"><div class="page-head"><h1>Ruta de certificaciones</h1><p>Si quieres que esto valga en el mercado, estas son las certificaciones reconocidas, en orden sugerido.</p></div><div class="certs">${list}</div>
      <div class="callout co-tip" style="margin-top:var(--s5);max-width:800px"><span class="ic">${IC.tip}</span><div class="co-body"><div class="co-title">Consejo</div><p>No corras a pagar certificaciones caras de una. Primero termina este curso, practica en TryHackMe/HTB y arma un pequeño portafolio. La experiencia práctica es lo que más pesa.</p></div></div></div>`;
  }

  /* ---------- Router ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, "") || "home";
    const main = $("#content");
    let html;
    if (h === "home") html = viewHome();
    else if (h.startsWith("l/")) html = viewLesson(h.slice(2));
    else if (h === "reglas") html = viewReglas();
    else if (h === "glosario") html = viewGlosario();
    else if (h === "chuletas") html = viewChuletas();
    else if (h === "certs") html = viewCerts();
    else html = viewHome();

    main.innerHTML = html;
    main.scrollTop = 0; window.scrollTo(0, 0);
    updateCrumbs(h);
    syncActiveNav(h);
    openActiveGroup(h);
    closeSide();
  }

  function updateCrumbs(h) {
    const c = $("#crumbs");
    if (h.startsWith("l/")) {
      const x = allLessons[lessonIndex(h.slice(2))];
      if (x) { c.innerHTML = `<b data-go="home" style="cursor:pointer">Inicio</b><span class="sep">/</span><b>${esc(x.mod.t)}</b><span class="sep">/</span><span>${esc(x.lesson.t)}</span>`; return; }
    }
    const names = { home: "Inicio", reglas: "Reglas y ética", glosario: "Glosario", chuletas: "Chuletas", certs: "Certificaciones" };
    c.innerHTML = `<b data-go="home" style="cursor:pointer">Inicio</b>${h !== "home" ? `<span class="sep">/</span><span>${esc(names[h] || "")}</span>` : ""}`;
  }

  function syncActiveNav(h) {
    document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
    const sel = document.querySelector(`.nav-item[data-go="${CSS.escape(h)}"]`);
    if (sel) sel.classList.add("active");
    $("#xpchip").innerHTML = IC.bolt + "<span>" + state.xp + " XP</span>";
  }

  function openActiveGroup(h) {
    if (!h.startsWith("l/")) return;
    const x = allLessons[lessonIndex(h.slice(2))];
    if (!x) return;
    const g = document.querySelector(`.nav-group[data-mod="${x.mod.id}"]`);
    if (g) g.classList.add("open");
  }

  /* ---------- Interacciones ---------- */
  function go(dest) { location.hash = "#/" + dest; }

  document.addEventListener("click", e => {
    const goEl = e.target.closest("[data-go]");
    if (goEl) { go(goEl.getAttribute("data-go")); return; }

    const head = e.target.closest(".nav-head");
    if (head) { head.parentElement.classList.toggle("open"); return; }

    const copy = e.target.closest("[data-copy]");
    if (copy) {
      const code = copy.closest(".code").querySelector("code").textContent;
      navigator.clipboard && navigator.clipboard.writeText(code);
      copy.querySelector("span").textContent = "copiado ✓";
      setTimeout(() => { const s = copy.querySelector("span"); if (s) s.textContent = "copiar"; }, 1500);
      return;
    }

    const comp = e.target.closest("[data-complete]");
    if (comp) { completeLesson(comp.getAttribute("data-complete")); return; }

    const opt = e.target.closest(".opt");
    if (opt && !opt.classList.contains("locked")) { answerQuiz(opt); return; }

    const toc = e.target.closest("[data-toc]");
    if (toc) { e.preventDefault(); const t = document.querySelector(toc.getAttribute("href")); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); return; }

    if (e.target.closest("#burger")) { $("#side").classList.toggle("open"); $("#scrim").classList.toggle("show"); return; }
    if (e.target.closest("#scrim")) { closeSide(); return; }
  });

  function closeSide() { const s = $("#side"); if (s) s.classList.remove("open"); const sc = $("#scrim"); if (sc) sc.classList.remove("show"); }

  function answerQuiz(opt) {
    const qEl = opt.closest(".q");
    const qi = +qEl.getAttribute("data-q");
    const oi = +opt.getAttribute("data-opt");
    const lesson = allLessons[lessonIndex(location.hash.replace(/^#\/?l\//, ""))].lesson;
    const correct = lesson.quiz[qi].a;
    qEl.querySelectorAll(".opt").forEach(o => o.classList.add("locked"));
    if (oi === correct) {
      opt.classList.add("ok");
      const key = lesson.id + ":" + qi;
      if (!state.quiz[key]) { state.quiz[key] = true; state.xp += 5; save(); syncActiveNav(location.hash.replace(/^#\/?/, "")); }
    } else {
      opt.classList.add("bad");
      qEl.querySelector(`.opt[data-opt="${correct}"]`).classList.add("ok");
    }
    qEl.querySelector("[data-exp]").classList.add("show");
  }

  function updateXpChip() { const c = $("#xpchip"); if (c) c.innerHTML = IC.bolt + "<span>" + state.xp + " XP</span>"; }

  function completeLesson(id) {
    if (!state.done[id]) {
      state.done[id] = true; state.xp += 20; save();
      toast("¡Lección completada! +20 XP");
      const idx = lessonIndex(id);
      renderSide(); updateXpChip();
      const next = idx < totalLessons - 1 ? allLessons[idx + 1] : null;
      if (next) setTimeout(() => go("l/" + next.lesson.id), 500);
      else { route(); toast("🎉 ¡Terminaste el curso! Bien ahí, crack."); }
    } else {
      state.done[id] = false; state.xp = Math.max(0, state.xp - 20); save();
      renderSide(); updateXpChip(); route();
    }
  }

  /* ---------- Gate de reglas (primera visita) ---------- */
  function maybeGate() {
    if (localStorage.getItem(RULES_KEY)) return;
    const g = document.createElement("div");
    g.className = "gate";
    g.innerHTML = `<div class="gate-card">
      <div class="gmark">${IC.shield}</div>
      <h2>Antes de empezar, el trato</h2>
      <p>Este curso te enseña a encontrar fallas de seguridad para corregirlas y proteger a la gente. Con ese poder viene una regla innegociable:</p>
      <ul class="gate-rules">
        <li>${IC.check}<span>Solo practico en mi propio laboratorio o con autorización escrita.</span></li>
        <li>${IC.check}<span>Nunca toco sistemas, redes o cuentas ajenas sin permiso.</span></li>
        <li>${IC.check}<span>Uso lo que aprendo para defender, reportar y ayudar — nunca para dañar.</span></li>
      </ul>
      <label class="gate-check"><input type="checkbox" id="gate-ok"> <span>Entiendo y me comprometo con estas reglas.</span></label>
      <button class="btn btn-primary" id="gate-go" disabled style="width:100%">Entrar al curso ${IC.arrowR}</button>
    </div>`;
    document.body.appendChild(g);
    const chk = g.querySelector("#gate-ok"), btn = g.querySelector("#gate-go");
    chk.addEventListener("change", () => btn.disabled = !chk.checked);
    btn.addEventListener("click", () => {
      if (!chk.checked) return;
      localStorage.setItem(RULES_KEY, "1");
      g.style.transition = "opacity .3s"; g.style.opacity = "0";
      setTimeout(() => g.remove(), 320);
      toast("¡Bienvenido! A darle con ética.");
    });
  }

  /* ---------- Init ---------- */
  function init() {
    renderSide();
    window.addEventListener("hashchange", route);
    route();
    maybeGate();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
