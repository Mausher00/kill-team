// ============================================================
//  puntos.js — Recuento de puntos de una partida
//  Reglas de puntuación (sin estado) y la calculadora visual que
//  comparten partida.html (fin de partida) y calculadora.html.
//  Necesita OPS (js/data/misiones.js) y KT (js/ui.js).
// ============================================================
(function () {
  const KT = (window.KT = window.KT || {});
  const esc = s => KT.esc(s);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const MAX_OP = 6, MIN_AG = 5, MAX_AG = 14;
  const MAZOS = ['2025', '2026'];
  const OPS_N = { crit: 'Crítica', kill: 'Eliminación', tac: 'Táctica' };

  // ── Reglas ───────────────────────────────────────────────
  const tabla = mazo => mazo === '2026' ? { ...OPS.kill.tabla, ...OPS.kill.cambios2026 } : OPS.kill.tabla;
  const fila = (start, mazo) => tabla(mazo)[clamp(start, MIN_AG, MAX_AG)];
  const grado = (start, dead, mazo) => fila(start, mazo).filter(t => dead >= t).length;
  // Total de un jugador al acabar: { crit, tac, start, dead, adj, prim }; gRival = grado de eliminación del rival
  function cuenta(p, gRival, mazo) {
    const g = clamp(grado(p.start, p.dead, mazo) + (p.adj || 0), 0, 5);
    const bonus = gRival != null && g > gRival ? 1 : 0;
    const by = { crit: p.crit, kill: g + bonus, tac: p.tac };
    const prim = p.prim ? Math.ceil(by[p.prim] / 2) : 0;
    return { ...by, grade: g, bonus, prim, total: by.crit + by.kill + by.tac + prim };
  }
  function cuentaDos(pl, mazo) {
    const g = pl.map(p => clamp(grado(p.start, p.dead, mazo) + (p.adj || 0), 0, 5));
    return [cuenta(pl[0], g[1], mazo), cuenta(pl[1], g[0], mazo)];
  }

  // ── Vista ────────────────────────────────────────────────
  // m = { mazo, pl: [{ name, sub, img, crit, tac, start, dead, adj, prim }×2], sc: [cuenta×2], edit: nombres y tamaños editables, extra: i => html }
  // Los controles llevan data-calc="campo" data-p data-v: cada página decide cómo guardarlos.
  const pips = (i, f, v, lbl) => `<div class="kc-pips" role="group" aria-label="Puntos de ${lbl}">${Array.from({ length: MAX_OP + 1 }, (_, n) =>
    `<button class="${n && n <= v ? 'on' : ''} ${n === v ? 'sel' : ''}" data-calc="${f}" data-p="${i}" data-v="${n}" aria-pressed="${n === v}">${n}</button>`).join('')}</div>`;

  function jugador(m, i, win) {
    const p = m.pl[i], s = m.sc[i], f = fila(p.start, m.mazo), next = f.find(t => t > p.dead);
    const row = (k, name, sub, body) => `<div class="kc-row k-${k}"><div class="kc-l"><b>${name}</b><small>${sub}</small></div><output class="kc-v" data-num="calc-${k}-${i}">${s[k]}</output>${body}</div>`;
    return `
    <section class="kc-p p${i + 1} ${win === i ? 'win' : ''}">
      <header>${p.img ? `<img src="${esc(p.img)}" alt="" onerror="this.style.visibility='hidden'">` : `<i class="kc-j">J${i + 1}</i>`}
        ${m.edit ? `<input data-calcname="${i}" value="${esc(p.name)}" maxlength="24" aria-label="Nombre del jugador ${i + 1}" placeholder="Jugador ${i + 1}">` : `<div class="kc-n"><b>${esc(p.name)}</b><small>${esc(p.sub || '')}</small></div>`}
        <output class="kc-t"><b data-num="calc-t-${i}">${s.total}</b><small>PV</small></output></header>
      ${row('crit', 'Crítica', 'total de la partida, máximo 6', pips(i, 'crit', p.crit, 'operación crítica'))}
      ${row('tac', 'Táctica', 'total de la partida, máximo 6', pips(i, 'tac', p.tac, 'operación táctica'))}
      ${row('kill', 'Eliminación', next == null ? 'grado máximo' : `grado ${s.grade} · sube con ${next} ${next === 1 ? 'baja' : 'bajas'}`, `
        <div class="kc-kill">
          <div class="kc-step"><button data-calc="dead" data-p="${i}" data-v="${p.dead - 1}" ${p.dead <= 0 ? 'disabled' : ''} aria-label="Quitar una baja">−</button>
            <span><b data-num="calc-d-${i}">${p.dead}</b><small>bajas de ${p.start}</small></span>
            <button data-calc="dead" data-p="${i}" data-v="${p.dead + 1}" ${p.dead >= p.start ? 'disabled' : ''} aria-label="Añadir una baja">+</button></div>
          <div class="kc-grades">${f.map((t, n) => `<button class="${n < s.grade ? 'on' : ''}" data-calc="dead" data-p="${i}" data-v="${t}" title="Grado ${n + 1}: ${t} bajas">${t}</button>`).join('')}<i class="${s.bonus ? 'on' : ''}" title="+1 PV por acabar con más grado que el rival">+1</i></div>
        </div>
        ${m.edit ? `<label class="kc-size">Agentes con los que empezó el rival <span><button data-calc="start" data-p="${i}" data-v="${p.start - 1}" ${p.start <= MIN_AG ? 'disabled' : ''} aria-label="Un agente menos">−</button><b>${p.start}</b><button data-calc="start" data-p="${i}" data-v="${p.start + 1}" ${p.start >= MAX_AG ? 'disabled' : ''} aria-label="Un agente más">+</button></span></label>` : ''}
        ${p.adj ? `<button class="kc-adj" data-calc="adj" data-p="${i}" data-v="0">Grado ajustado a mano (${p.adj > 0 ? '+' : ''}${p.adj}). Quitar ajuste</button>` : ''}`)}
      ${row('prim', 'Principal', p.prim ? `la mitad de la ${OPS_N[p.prim].toLowerCase()}, hacia arriba` : '¿cuál elegiste en secreto?', `
        <div class="kc-prim ${p.prim ? '' : 'todo'}">${['crit', 'kill', 'tac'].map(o => `<button class="${p.prim === o ? 'on' : ''}" data-calc="prim" data-p="${i}" data-v="${o}" aria-pressed="${p.prim === o}">${OPS_N[o]}<small>+${Math.ceil(s[o] / 2)}</small></button>`).join('')}</div>`)}
      ${m.extra ? m.extra(i) : ''}
    </section>`;
  }
  function html(m) {
    const [a, b] = m.sc.map(s => s.total), win = a === b ? null : a > b ? 0 : 1, sum = a + b;
    const nm = i => esc(m.pl[i].name || 'Jugador ' + (i + 1));
    const faltan = [0, 1].filter(i => !m.pl[i].prim);
    return `
    <div class="kc">
      <div class="kc-hero ${win == null ? 'draw' : 'w' + (win + 1)}">
        ${[0, 1].map(i => m.pl[i].img ? `<img class="kc-mark m${i + 1}" src="${esc(m.pl[i].img)}" alt="">` : '').join('')}
        <div class="kc-vs"><span class="p1">${nm(0)}</span><b class="p1" data-num="calc-h-0">${a}</b><i></i><b class="p2" data-num="calc-h-1">${b}</b><span class="p2">${nm(1)}</span></div>
        <div class="kc-tug" style="--a:${sum ? a / sum * 100 : 50}%"><span></span></div>
        <p class="kc-verdict">${win == null ? 'Empate' : `Gana ${nm(win)} por ${Math.abs(a - b)}`}</p>
      </div>
      ${faltan.length ? `<p class="kc-warn"><i class="ti ti-alert-triangle"></i> ${faltan.length === 2 ? 'Falta la operación principal de los dos jugadores' : 'Falta la operación principal de ' + nm(faltan[0])}: vale hasta 3 PV.</p>` : ''}
      <div class="kc-cols">${jugador(m, 0, win)}${jugador(m, 1, win)}</div>
      <div class="kc-mazo"><span>Tabla de bajas de Approved Ops</span><div class="g-seg">${MAZOS.map(x => `<button class="${(m.mazo || '2025') === x ? 'on' : ''}" data-calc="mazo" data-v="${x}">${x}</button>`).join('')}</div><small>Solo cambia con equipos de 6 y de 11 agentes.</small></div>
    </div>`;
  }

  // ── Números que ruedan al cambiar ────────────────────────
  // Compara cada [data-num] con su último valor y anima solo los que cambian
  const NUM = {};
  const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function animaNums(root = document) {
    const seen = {};
    root.querySelectorAll('[data-num]').forEach(el => {
      const k = el.dataset.num, v = parseInt(el.textContent, 10), o = NUM[k];
      seen[k] = v;
      if (o == null || o === v || isNaN(v) || !el.animate || quieto() || !el.offsetParent) return;
      const up = v > o;
      el.animate([{ transform: `translateY(${up ? 45 : -45}%)`, opacity: 0 }, { transform: `translateY(${up ? -8 : 8}%)`, opacity: 1, offset: .6 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
    Object.assign(NUM, seen);
  }

  // ── Ascuas para el ganador (canvas, sin librerías) ───────
  function ascuas(host, color) {
    if (quieto() || !host) return;
    host.querySelector('.kc-embers')?.remove();
    const c = document.createElement('canvas'); c.className = 'kc-embers'; host.prepend(c);
    const dpr = Math.min(2, devicePixelRatio || 1), w = host.clientWidth, h = host.clientHeight, x = c.getContext('2d');
    c.width = w * dpr; c.height = h * dpr; x.scale(dpr, dpr);
    const N = Array.from({ length: Math.min(90, Math.round(w / 9)) }, () => ({ x: Math.random() * w, y: h + Math.random() * h * .6, r: .6 + Math.random() * 1.9, vy: 40 + Math.random() * 95, f: Math.random() * 6.3, d: Math.random() * .9 }));
    let t0 = 0, last = 0;
    (function tick(t) {
      if (!c.isConnected) return;
      t0 = t0 || t; const s = (t - t0) / 1000, dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
      x.clearRect(0, 0, w, h);
      if (s > 3.2) { c.remove(); return; }
      x.fillStyle = color;
      N.forEach(p => { if (s < p.d) return; p.y -= p.vy * dt; p.x += Math.sin(s * 3 + p.f) * 14 * dt; x.globalAlpha = Math.max(0, Math.min(1, p.y / h)) * Math.min(1, (3.2 - s)); x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.3); x.fill(); });
      requestAnimationFrame(tick);
    })(performance.now());
  }

  KT.puntos = { MAX_OP, MIN_AG, MAX_AG, tabla, fila, grado, cuenta, cuentaDos, html, animaNums, ascuas, quieto, clamp };
})();
