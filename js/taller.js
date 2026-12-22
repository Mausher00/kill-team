// ============================================================
//  taller.js — Pestaña «Taller» de una comunidad: trabajos de pintura
//  · Ficha: título, hasta 10 fotos con portada, estado, comando y agente, descripción
//    y enlaces a productos, vídeos y guías
//  · Me gusta (lo ven todos), guardados (solo tú) y comentarios
//  · Filtros por comando, estado, pintor y guardados
//  · Visor a pantalla completa: pasar fotos con el dedo o las flechas, y ampliar
//  · «Fotos sueltas»: las del tablón y las subidas sin ficha (las pinta grupo.js)
//  Lo usa grupo.js: KT.taller.html(ctx), .click(t, ctx), .open(id), .reset(), .puedeSalir()
//  ctx = { G, D, canAdmin, lim, run, load, render, sueltas() }
// ============================================================
(function () {
  const $ = s => document.querySelector(s), esc = KT.esc, N = KT.nube;
  const app = $('#app');
  const EST = { montada: ['Montada', 'hammer'], imprimada: ['Imprimada', 'spray'], proceso: ['En proceso', 'brush'], terminada: ['Terminada', 'circle-check'] };
  const TIPO = { producto: ['Productos', 'shopping-bag', 'Producto'], video: ['Vídeos', 'player-play', 'Vídeo'], guia: ['Guías', 'book-2', 'Guía'] };
  const MAX_FOTOS = 10, MAX_ENL = 20;
  const pl = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  const dia = d => new Date(d).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const fecha = d => new Date(d).toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  let ctx = null, view = 'trabajos', sel = null, foto = 0, ed = null, com = {}, F = { comando: '', estado: '', usuario: '', guardado: false };

  const cmd = id => (id && FACTIONS[id]?.name) || id || '';
  const agente = (c, a) => (a && FACTIONS[c]?.ops?.find(o => o.id === a)?.name) || '';
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
  const trabajo = id => (ctx?.D.tra || []).find(t => t.id === id);
  // Corazón y marcador dibujados aquí: la fuente de iconos no trae la versión rellena, que la pone el CSS al estar marcados
  const ico = k => `<svg class="ic-f" viewBox="0 0 24 24" aria-hidden="true"><path d="${k === 'gusta' ? 'M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572' : 'M18 7v14l-6 -4l-6 4v-14a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4z'}"/></svg>`;
  const estado = (t, full) => t.estado === 'terminada' && !full ? '' : `<span class="t-est ${t.estado}"><i class="ti ti-${EST[t.estado][1]}" aria-hidden="true"></i> ${EST[t.estado][0]}</span>`;

  // ── Rejilla ────────────────────────────────────────────────
  const like = (t, cls = '') => `<button type="button" class="t-like ${cls}${t.meGusta ? ' on' : ''}" data-t="gusta" data-tid="${t.id}" aria-pressed="${t.meGusta}" aria-label="Me gusta: ${esc(t.titulo)}. ${t.gustas}">${ico('gusta')} <span>${t.gustas}</span></button>`;
  function card(t) {
    const p = t.fotos[0], sub = [cmd(t.comando), agente(t.comando, t.agente)].filter(Boolean).join(' · ');
    return `<article class="t-card">
      <button type="button" class="t-cover" data-t="open" data-tid="${t.id}" aria-label="Abrir ${esc(t.titulo)}, de ${esc(t.nombre)}">
        ${p ? `<img src="${esc(p.miniUrl)}" alt="" loading="lazy" decoding="async">` : ''}
        ${t.fotos.length > 1 ? `<span class="t-n"><i class="ti ti-photo" aria-hidden="true"></i> ${t.fotos.length}</span>` : ''}${estado(t)}</button>
      <div class="t-info"><button type="button" class="t-tit" data-t="open" data-tid="${t.id}" tabindex="-1">${esc(t.titulo)}</button>
        ${sub ? `<small class="t-sub">${esc(sub)}</small>` : ''}
        <div class="t-foot"><span class="t-by">${N.avatar(t.nombre, t.usuario)} <span>${esc(t.nombre)}</span></span>
          <span class="t-com" title="${pl(t.nCom, 'comentario', 'comentarios')}"><i class="ti ti-message" aria-hidden="true"></i> ${t.nCom}</span>${like(t)}</div></div></article>`;
  }
  function seg(nF) {
    const nT = (ctx.D.tra || []).length;
    return `<div class="e-seg" role="group" aria-label="Qué se muestra">${[['trabajos', 'palette', 'Trabajos', nT], ['fotos', 'photo', 'Fotos sueltas', nF]].map(([k, ic, v, n]) => `<button type="button" class="${view === k ? 'on' : ''}" aria-pressed="${view === k}" data-t="view" data-v="${k}"><i class="ti ti-${ic}" aria-hidden="true"></i> ${v}${n ? ` (${n})` : ''}</button>`).join('')}</div>`;
  }
  function listHtml() {
    const T = ctx.D.tra, sueltas = ctx.D.gal || [];
    const bar = `<div class="m-row e-bar">${seg(sueltas.length)}<span style="flex:1"></span>${T && ctx.G.rol !== 'externo' ? '<button type="button" class="icon-btn accent" data-t="new"><i class="ti ti-plus" aria-hidden="true"></i> Nuevo trabajo</button>' : ''}</div>`;
    if (view === 'fotos') return bar + ctx.sueltas();
    if (T === null) return bar + KT.grupo.empty('plug-connected-x', 'Falta actualizar el servidor', 'El Taller necesita la última versión de la base de datos. Quien administra la app tiene que volver a ejecutar <code>esquema.sql</code> y <code>almacenamiento.sql</code> en Supabase.');
    if (!T.length) return bar + KT.grupo.empty('palette', 'El taller está por estrenar', 'Enseña una miniatura: sube varias fotos en una sola ficha y añade los productos, vídeos y guías que has usado para que los demás puedan repetirlo.',
      ctx.G.rol === 'externo' ? '' : '<button type="button" class="icon-btn accent" data-t="new"><i class="ti ti-plus" aria-hidden="true"></i> Publicar el primer trabajo</button>');
    const uniq = (k, name) => [...new Map(T.filter(t => t[k]).map(t => [t[k], name(t)])).entries()].sort((a, b) => a[1].localeCompare(b[1], 'es'));
    const cs = uniq('comando', t => cmd(t.comando)), us = uniq('usuario', t => t.nombre), es = Object.keys(EST).filter(k => T.some(t => t.estado === k));
    const opt = (l, v) => l.map(([k, n]) => `<option value="${esc(k)}"${k === v ? ' selected' : ''}>${esc(n)}</option>`).join('');
    if (F.comando && !cs.some(c => c[0] === F.comando)) F.comando = '';
    if (F.usuario && !us.some(c => c[0] === F.usuario)) F.usuario = '';
    if (F.estado && !es.includes(F.estado)) F.estado = '';
    const L = T.filter(t => (!F.comando || t.comando === F.comando) && (!F.estado || t.estado === F.estado) && (!F.usuario || t.usuario === F.usuario) && (!F.guardado || t.guardado));
    const on = F.comando || F.estado || F.usuario || F.guardado;
    return bar + `<div class="t-filt" role="group" aria-label="Filtros">
        ${cs.length ? `<select class="m-in" id="tf-c" data-tfl="comando" aria-label="Comando"><option value="">Todos los comandos</option>${opt(cs, F.comando)}</select>` : ''}
        ${es.length > 1 ? `<select class="m-in" id="tf-e" data-tfl="estado" aria-label="Estado"><option value="">Cualquier estado</option>${opt(es.map(k => [k, EST[k][0]]), F.estado)}</select>` : ''}
        ${us.length > 1 ? `<select class="m-in" id="tf-u" data-tfl="usuario" aria-label="Pintor"><option value="">Todos los pintores</option>${opt(us, F.usuario)}</select>` : ''}
        <button type="button" class="g-att" data-t="guardados" aria-pressed="${F.guardado}">${ico('guardado')} Guardados</button>
        ${on ? '<button type="button" class="g-link" data-t="limpiar">Quitar filtros</button>' : ''}</div>
      ${L.length ? `<div class="t-grid">${L.map(card).join('')}</div>` : `<p class="g-note" style="margin-top:14px">${F.guardado && !F.comando && !F.estado && !F.usuario ? 'Aún no has guardado ningún trabajo. Ábrelo y pulsa «Guardar» para tenerlo aquí; solo lo ves tú.' : 'Ningún trabajo coincide con los filtros.'}</p>`}`;
  }

  // ── Ficha ──────────────────────────────────────────────────
  const enlace = e => `<a class="t-link" href="${esc(e.url)}" target="_blank" rel="noopener noreferrer nofollow ugc"><i class="ti ti-${TIPO[e.tipo][1]}" aria-hidden="true"></i><span><b>${esc(e.nombre)}</b>${e.nota ? `<small>${esc(e.nota)}</small>` : ''}<small class="t-host">${esc(host(e.url))}</small></span><i class="ti ti-external-link" aria-hidden="true"></i></a>`;
  function linksHtml(t) {
    const out = Object.entries(TIPO).map(([k, [tit, ic]]) => {
      const L = t.enlaces.filter(e => e.tipo === k); if (!L.length) return '';
      return `<div class="m-sec"><i class="ti ti-${ic}" aria-hidden="true"></i> ${tit} <span>${L.length}</span></div><div class="${k === 'video' ? 't-vids' : 't-links'}">${L.map(e => k === 'video' && KT.video.embed(e.url) ? KT.video.facade(e.url, e.nombre, e.nota) : enlace(e)).join('')}</div>`;
    }).join('');
    return out || (t.mia ? `<p class="g-note">¿Con qué lo has pintado? <button type="button" class="g-link" data-t="edit" data-tid="${t.id}">Añade productos, vídeos o guías</button> para que otros puedan repetirlo.</p>` : '');
  }
  function detail(t) {
    const n = t.fotos.length, sub = [cmd(t.comando), agente(t.comando, t.agente)].filter(Boolean).join(' · ');
    foto = Math.min(foto, n - 1);
    return `<article class="t-det">
      <button type="button" class="e-back" data-t="back"><i class="ti ti-arrow-left" aria-hidden="true"></i> Volver al taller</button>
      <div class="t-carw"><div class="t-car" id="t-car" tabindex="0" role="group" aria-label="Fotos, ${n} en total. Usa las flechas para pasar">${t.fotos.map((f, i) => `<button type="button" class="t-sl" data-t="zoom" data-i="${i}" aria-label="Ampliar la foto ${i + 1} de ${n}${f.alt ? ': ' + esc(f.alt) : ''}"><img src="${esc(f.url)}" alt="${esc(f.alt || `${t.titulo}, foto ${i + 1}`)}"${i ? ' loading="lazy"' : ''}></button>`).join('')}</div>
        ${n > 1 ? `<button type="button" class="t-nav l" data-t="prev" aria-label="Foto anterior"><i class="ti ti-chevron-left" aria-hidden="true"></i></button><button type="button" class="t-nav r" data-t="next" aria-label="Foto siguiente"><i class="ti ti-chevron-right" aria-hidden="true"></i></button><span class="t-pos" id="t-pos">${foto + 1} / ${n}</span>` : ''}</div>
      ${n > 1 ? `<div class="t-strip" role="group" aria-label="Miniaturas">${t.fotos.map((f, i) => `<button type="button" data-t="ir" data-i="${i}" class="${i === foto ? 'on' : ''}" aria-label="Ver la foto ${i + 1}"><img src="${esc(f.miniUrl)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
      <header class="t-hd"><h2>${esc(t.titulo)}</h2>
        <div class="t-meta"><span class="t-by">${N.avatar(t.nombre, t.usuario)} <span>${esc(t.nombre)}</span></span>${sub ? `<span>${esc(sub)}</span>` : ''}${estado(t, true)}<span>${dia(t.creado)}</span></div></header>
      <div class="t-acts">${like(t, 'big')}<button type="button" class="icon-btn" data-t="guardar" data-tid="${t.id}" aria-pressed="${t.guardado}">${ico('guardado')} <span>${t.guardado ? 'Guardado' : 'Guardar'}</span></button>
        <button type="button" class="icon-btn" data-t="share" data-tid="${t.id}"><i class="ti ti-share" aria-hidden="true"></i> Compartir</button>
        ${t.mia ? `<button type="button" class="icon-btn" data-t="edit" data-tid="${t.id}"><i class="ti ti-edit" aria-hidden="true"></i> Editar</button>` : ''}
        ${t.mia || ctx.canAdmin ? `<button type="button" class="icon-btn acc-del" data-t="del" data-tid="${t.id}"><i class="ti ti-trash" aria-hidden="true"></i> Borrar</button>` : ''}</div>
      ${t.texto ? `<p class="t-txt">${KT.linkify(t.texto)}</p>` : ''}
      ${linksHtml(t)}
      <div class="m-sec"><i class="ti ti-messages" aria-hidden="true"></i> Comentarios <span id="t-ncom">${t.nCom || ''}</span></div>
      <div id="t-com">${comHtml(t)}</div>
      ${ctx.G.rol === 'externo' ? '' : `<form class="t-cform" id="t-cf" data-tf="comentar" data-tid="${t.id}">${N.avatar(N.perfil?.nombre, N.user.id)}<label class="sr" for="t-ct">Comentario</label>
        <textarea class="m-in" id="t-ct" name="texto" rows="1" maxlength="${ctx.lim}" placeholder="Escribe un comentario"></textarea><span class="g-count" data-count>0/${ctx.lim}</span><button class="icon-btn accent" type="submit" aria-label="Enviar comentario"><i class="ti ti-send" aria-hidden="true"></i></button></form>`}
    </article>`;
  }
  function comHtml(t) {
    const C = com[t.id];
    if (!C) return t.nCom ? '<div class="g-card sk" style="height:64px" role="status" aria-label="Cargando comentarios"></div>' : '<p class="g-note">Todavía no hay comentarios.</p>';
    if (!C.length) return '<p class="g-note">Todavía no hay comentarios.</p>';
    return C.map(c => `<div class="g-reply t-c">${N.avatar(c.nombre, c.usuario)}<div><b>${esc(c.nombre)}</b> <small>${c.usuario === t.usuario ? 'autor · ' : ''}${fecha(c.creado)}</small><p>${KT.linkify(c.texto)}</p></div>
      ${c.mia || ctx.canAdmin ? `<button type="button" data-t="cdel" data-cid="${c.id}" data-tid="${t.id}" title="Borrar comentario" aria-label="Borrar el comentario de ${esc(c.nombre)}"><i class="ti ti-x" aria-hidden="true"></i></button>` : ''}</div>`).join('');
  }
  async function loadCom(id) {
    try { com[id] = await N.comentarios(id); } catch (e) { com[id] = com[id] || []; KT.toast(esc(e.message), { type: 'err' }); }
    const t = trabajo(id); if (!t) return; t.nCom = com[id].length;
    if (sel === id && $('#t-com')) { $('#t-com').innerHTML = comHtml(t); $('#t-ncom').textContent = t.nCom || ''; }
  }

  // Carrusel de la ficha
  const go = (i, smooth = true) => { const c = $('#t-car'); if (!c) return; const n = c.children.length; foto = (i + n) % n; c.scrollTo({ left: foto * c.clientWidth, behavior: smooth && !reduced() ? 'smooth' : 'auto' }); mark(); };
  function mark() {
    const p = $('#t-pos'); if (p) p.textContent = `${foto + 1} / ${$('#t-car').children.length}`;
    app.querySelectorAll('.t-strip button').forEach((b, i) => { b.classList.toggle('on', i === foto); if (i === foto) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
  }
  let tScroll = null;
  app.addEventListener('scroll', e => {
    if (e.target.id !== 't-car') return;
    clearTimeout(tScroll); tScroll = setTimeout(() => { const c = $('#t-car'); if (!c) return; const i = Math.round(c.scrollLeft / c.clientWidth); if (i !== foto) { foto = i; mark(); } }, 60);
  }, true);
  app.addEventListener('keydown', e => {
    if (e.target.closest?.('#t-car') && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); go(foto + (e.key === 'ArrowRight' ? 1 : -1)); }
  });

  // ── Visor a pantalla completa ──────────────────────────────
  // fotos: [{ url, alt }]. Se pasa con el dedo, las flechas o los botones; un toque amplía. «Atrás» del móvil lo cierra.
  function visor(fotos, i = 0, titulo = '') {
    const back = document.activeElement, n = fotos.length, el = document.createElement('div');
    el.className = 'v-back'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Fotos' + (titulo ? ' de ' + titulo : ''));
    el.innerHTML = `<header class="v-hd"><span class="v-pos" aria-live="polite"></span><b>${esc(titulo)}</b><button type="button" class="v-b" data-v="x" aria-label="Cerrar"><i class="ti ti-x" aria-hidden="true"></i></button></header>
      <div class="v-tr">${fotos.map((f, k) => `<div class="v-sl"><img src="${esc(f.url)}" alt="${esc(f.alt || `Foto ${k + 1}`)}" ${Math.abs(k - i) > 1 ? 'loading="lazy"' : ''}></div>`).join('')}</div>
      ${n > 1 ? '<button type="button" class="v-b v-l" data-v="p" aria-label="Foto anterior"><i class="ti ti-chevron-left" aria-hidden="true"></i></button><button type="button" class="v-b v-r" data-v="n" aria-label="Foto siguiente"><i class="ti ti-chevron-right" aria-hidden="true"></i></button>' : ''}`;
    document.body.appendChild(el); document.body.style.overflow = 'hidden';
    const tr = el.querySelector('.v-tr'), pos = el.querySelector('.v-pos');
    const paint = () => { pos.textContent = n > 1 ? `${i + 1} / ${n}` : ''; };
    const zoomOut = () => el.querySelectorAll('.v-sl.z').forEach(s => { s.classList.remove('z'); s.scrollTo(0, 0); });
    const ir = (k, smooth = true) => { zoomOut(); i = (k + n) % n; tr.scrollTo({ left: i * tr.clientWidth, behavior: smooth && !reduced() ? 'smooth' : 'auto' }); paint(); };
    let open = true;
    const quitar = () => { if (!open) return; open = false; el.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', key, true); removeEventListener('popstate', quitar); back?.isConnected && back.focus({ preventScroll: true }); };
    const cerrar = () => { if (open) history.back(); };          // popstate lo quita
    const key = e => {
      if (e.key === 'Escape') cerrar(); else if (e.key === 'ArrowRight' && n > 1) ir(i + 1); else if (e.key === 'ArrowLeft' && n > 1) ir(i - 1);
      else if (e.key === 'Tab') { const B = [...el.querySelectorAll('button')], k = B.indexOf(document.activeElement); B[(k + (e.shiftKey ? B.length - 1 : 1)) % B.length].focus(); }
      else return;
      e.preventDefault(); e.stopPropagation();
    };
    let t = null; tr.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { const k = Math.round(tr.scrollLeft / tr.clientWidth); if (k !== i) { zoomOut(); i = k; paint(); } }, 70); });
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-v]'), s = e.target.closest('.v-sl');
      if (b) b.dataset.v === 'x' ? cerrar() : ir(i + (b.dataset.v === 'n' ? 1 : -1));
      else if (e.target.tagName === 'IMG') {
        const r = e.target.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height, z = s.classList.toggle('z');
        if (z) { s.scrollLeft = fx * s.scrollWidth - s.clientWidth / 2; s.scrollTop = fy * s.scrollHeight - s.clientHeight / 2; } else s.scrollTo(0, 0);
      } else if (s && !s.classList.contains('z')) cerrar();
    });
    document.addEventListener('keydown', key, true);
    history.pushState({ visor: 1 }, ''); addEventListener('popstate', quitar);
    ir(i, false); el.querySelector('[data-v=x]').focus();
  }

  // ── Crear o cambiar una ficha ──────────────────────────────
  // Todo lo escrito vive en `ed`: si la página se repinta, el formulario se rehace igual.
  let seq = 0;
  const nuevaKey = () => 'k' + (++seq);
  function editar(t, suelta) {
    ed = { id: t?.id || null, titulo: t?.titulo || '', texto: t?.texto || suelta?.texto || '', estado: t?.estado || 'terminada', comando: t?.comando || '', agente: t?.agente || '',
      fotos: t ? t.fotos.map(f => ({ k: nuevaKey(), ruta: f.ruta, mini: f.mini, url: f.miniUrl, alt: f.alt || '' })) : suelta ? [{ k: nuevaKey(), ruta: suelta.imagen, mini: suelta.mini || null, url: suelta.miniUrl, alt: '' }] : [],
      enlaces: t ? t.enlaces.map(e => ({ k: nuevaKey(), tipo: e.tipo, url: e.url, nombre: e.nombre, nota: e.nota || '' })) : [],
      antes: t ? t.fotos.flatMap(f => [f.ruta, f.mini]).filter(Boolean) : [], suelta: suelta || null, dirty: !!suelta, busy: '', err: {} };
  }
  function edHtml() {
    const mios = [...new Set((KT.user.current() ? KT.user.mine(KT.user.current().id) : []).map(r => r.factionId))].filter(id => FACTIONS[id]);
    const todos = Object.values(FACTIONS).filter(f => f?.name).sort((a, b) => a.name.localeCompare(b.name, 'es'));
    const op = f => `<option value="${esc(f.id)}"${f.id === ed.comando ? ' selected' : ''}>${esc(f.name)}</option>`;
    return `<form class="t-ed" id="t-ed" data-tf="ficha" novalidate>
      <button type="button" class="e-back" data-t="ed-x"><i class="ti ti-arrow-left" aria-hidden="true"></i> Volver sin guardar</button>
      <h2>${ed.id ? 'Editar la ficha' : 'Nuevo trabajo'}</h2>
      <section class="m-form" aria-label="Fotos"><div id="t-fotos">${edFotos()}</div></section>
      <section class="m-form" aria-label="Datos del trabajo">
        <label>Título<input id="ed-titulo" data-ek="titulo" maxlength="80" value="${esc(ed.titulo)}" placeholder="P. ej. Visionario con armadura de medianoche" autocomplete="off" aria-invalid="${!!ed.err.titulo}"></label>${ed.err.titulo ? `<p class="t-err">${ed.err.titulo}</p>` : ''}
        <fieldset class="t-ests"><legend>Estado</legend>${Object.entries(EST).map(([k, [v, ic]]) => `<label class="${ed.estado === k ? 'on' : ''}"><input type="radio" name="estado" data-ek="estado" value="${k}"${ed.estado === k ? ' checked' : ''}><i class="ti ti-${ic}" aria-hidden="true"></i> ${v}</label>`).join('')}</fieldset>
        <div class="m-row"><label>Comando<select id="ed-comando" data-ek="comando"><option value="">No es de un comando de la app</option>${mios.length ? `<optgroup label="Tus bandas">${mios.map(id => op(FACTIONS[id])).join('')}</optgroup><optgroup label="Todos">` : ''}${todos.filter(f => !mios.includes(f.id)).map(op).join('')}${mios.length ? '</optgroup>' : ''}${ed.comando && !FACTIONS[ed.comando] ? `<option value="${esc(ed.comando)}" selected>${esc(ed.comando)}</option>` : ''}</select></label>
          <label>Agente<select id="ed-agente" data-ek="agente" ${ed.comando ? '' : 'disabled'}>${edAgentes()}</select></label></div>
        <label>Descripción <span class="g-count" id="ed-nt">${ed.texto.length}/1000</span><textarea id="ed-texto" data-ek="texto" maxlength="1000" rows="4" placeholder="Opcional: cómo lo has hecho, qué te ha costado, qué cambiarías…">${esc(ed.texto)}</textarea></label>
      </section>
      <section class="m-form" aria-label="Enlaces"><div id="t-enl">${edEnlaces()}</div></section>
      <div class="t-save" id="t-save">${edSave()}</div></form>`;
  }
  const edAgentes = () => `<option value="">${ed.comando ? 'Toda la banda o sin indicar' : 'Elige antes el comando'}</option>${(FACTIONS[ed.comando]?.ops || []).map(o => `<option value="${esc(o.id)}"${o.id === ed.agente ? ' selected' : ''}>${esc(o.name)}</option>`).join('')}`;
  function edFotos() {
    const n = ed.fotos.length;
    return `<h3><i class="ti ti-photo" aria-hidden="true"></i> Fotos <span>${n}/${MAX_FOTOS}</span></h3>${ed.err.fotos ? `<p class="t-err">${ed.err.fotos}</p>` : ''}
      ${n ? `<ol class="t-tiles">${ed.fotos.map((f, i) => `<li data-k="${f.k}"><div class="t-tile"><img src="${esc(f.url)}" alt="Foto ${i + 1}">${i === 0 ? '<span class="t-port">Portada</span>' : ''}
          <div class="t-tb"><button type="button" data-t="f-l" ${i ? '' : 'disabled'} aria-label="Mover la foto ${i + 1} antes"><i class="ti ti-chevron-left" aria-hidden="true"></i></button><button type="button" data-t="f-r" ${i < n - 1 ? '' : 'disabled'} aria-label="Mover la foto ${i + 1} después"><i class="ti ti-chevron-right" aria-hidden="true"></i></button><button type="button" data-t="f-x" aria-label="Quitar la foto ${i + 1}"><i class="ti ti-x" aria-hidden="true"></i></button></div></div>
          <input class="m-in" data-ef="alt" maxlength="200" value="${esc(f.alt)}" placeholder="Qué se ve (opcional)" aria-label="Descripción de la foto ${i + 1} para quien no puede verla"></li>`).join('')}</ol>` : ''}
      ${n < MAX_FOTOS ? `<label class="t-drop${n ? ' sm' : ''}" id="t-drop"><input type="file" accept="image/*" multiple data-t-file aria-label="Añadir fotos"><i class="ti ti-photo-plus" aria-hidden="true"></i><span><b>${n ? 'Añadir más fotos' : 'Elige las fotos'}</b><small>${n ? '' : 'o arrástralas aquí. '}Hasta ${MAX_FOTOS}. La primera será la portada.</small></span></label>` : ''}`;
  }
  function edEnlaces() {
    const n = ed.enlaces.length, ph = { producto: 'Enlace al producto', video: 'Enlace de YouTube, Twitch o Vimeo', guia: 'Enlace a la guía o tutorial' }, pn = { producto: 'Nombre: pintura, pincel, kit…', video: 'Título del vídeo', guia: 'Título de la guía' };
    return `<h3><i class="ti ti-link" aria-hidden="true"></i> Productos, vídeos y guías <span>${n ? n + '/' + MAX_ENL : 'opcional'}</span></h3>
      ${ed.enlaces.map((e, i) => `<div class="t-erow${ed.err[e.k] ? ' bad' : ''}" data-k="${e.k}"><span class="t-ety"><i class="ti ti-${TIPO[e.tipo][1]}" aria-hidden="true"></i> ${TIPO[e.tipo][2]}</span>
          <input class="m-in" id="e-${e.k}" data-ef="url" inputmode="url" maxlength="500" value="${esc(e.url)}" placeholder="${ph[e.tipo]}" aria-label="${TIPO[e.tipo][2]} ${i + 1}: enlace" autocomplete="off" aria-invalid="${!!ed.err[e.k]}">
          <input class="m-in" data-ef="nombre" maxlength="80" value="${esc(e.nombre)}" placeholder="${pn[e.tipo]}" aria-label="${TIPO[e.tipo][2]} ${i + 1}: nombre" autocomplete="off">
          <input class="m-in" data-ef="nota" maxlength="200" value="${esc(e.nota)}" placeholder="Para qué lo usaste (opcional)" aria-label="${TIPO[e.tipo][2]} ${i + 1}: nota" autocomplete="off">
          <button type="button" data-t="e-x" aria-label="Quitar este enlace"><i class="ti ti-trash" aria-hidden="true"></i></button>${ed.err[e.k] ? `<p class="t-err">${ed.err[e.k]}</p>` : ''}</div>`).join('')}
      ${n < MAX_ENL ? `<div class="g-atts">${Object.entries(TIPO).map(([k, v]) => `<button type="button" class="g-att" data-t="e-add" data-k="${k}"><i class="ti ti-${v[1]}" aria-hidden="true"></i> Añadir ${v[2].toLowerCase()}</button>`).join('')}</div>` : ''}`;
  }
  const edSave = () => `<button class="icon-btn accent" type="submit" ${ed.busy ? 'disabled' : ''}><i class="ti ti-${ed.busy ? 'loader-2' : 'device-floppy'}" aria-hidden="true"></i> ${ed.busy || (ed.id ? 'Guardar cambios' : 'Publicar en el taller')}</button>${ed.busy ? '' : '<button type="button" class="icon-btn" data-t="ed-x">Cancelar</button>'}<span class="sr" role="status">${ed.busy || ''}</span>`;
  const pinta = { fotos: () => { const x = $('#t-fotos'); if (x) x.innerHTML = edFotos(); }, enlaces: () => { const x = $('#t-enl'); if (x) x.innerHTML = edEnlaces(); }, save: () => { const x = $('#t-save'); if (x) x.innerHTML = edSave(); } };

  function addFotos(files) {
    const imgs = [...files].filter(f => /^image\//.test(f.type)), hueco = MAX_FOTOS - ed.fotos.length;
    if (!imgs.length) { KT.toast('Esos archivos no son imágenes', { type: 'err' }); return; }
    if (imgs.length > hueco) KT.toast(`Una ficha admite ${MAX_FOTOS} fotos: se han añadido ${hueco}`, { type: 'err', ms: 4500 });
    imgs.slice(0, hueco).forEach(f => ed.fotos.push({ k: nuevaKey(), ruta: null, mini: null, file: f, url: URL.createObjectURL(f), alt: '' }));
    ed.dirty = true; delete ed.err.fotos; pinta.fotos();
  }
  // Acepta «tienda.com/x» y pasa http a https. Devuelve null si no es una dirección web
  function limpiaUrl(v) {
    v = String(v || '').trim(); if (!v) return null;
    if (/^http:\/\//i.test(v)) v = 'https://' + v.slice(7); else if (!/^[a-z][a-z0-9+.-]*:/i.test(v)) v = 'https://' + v;
    try { const u = new URL(v); return u.protocol === 'https:' && /^[^.]+(\.[^.]+)+$/.test(u.hostname) && !u.username && !/["<>\s]/.test(u.href) ? u.href : null; } catch { return null; }
  }
  async function guardar() {
    if (!ed || ed.busy) return;
    const c = ctx; ed.err = {};
    ed.enlaces = ed.enlaces.filter(e => e.url.trim() || e.nombre.trim() || e.nota.trim());
    if (!ed.fotos.length) ed.err.fotos = 'Añade al menos una foto.';
    if (ed.titulo.trim().length < 2) ed.err.titulo = 'Ponle un título de al menos dos letras.';
    const enlaces = ed.enlaces.map(e => { const url = limpiaUrl(e.url); if (!url) ed.err[e.k] = e.url.trim() ? 'No parece una dirección web. Cópiala entera desde el navegador.' : 'Falta el enlace.'; return { tipo: e.tipo, url, nombre: e.nombre.trim() || (url && e.tipo === 'video' && KT.video.embed(url) ? 'Vídeo de ' + KT.video.embed(url).kind : url ? host(url) : ''), nota: e.nota.trim() }; });
    if (Object.keys(ed.err).length) { c.render(); const x = $('#t-ed [aria-invalid="true"]') || $('#t-drop'); x?.scrollIntoView({ block: 'center' }); x?.focus?.({ preventScroll: true }); return; }
    const mine = ed, paso = t => { mine.busy = t; if (ed === mine) pinta.save(); };
    try {
      const nuevas = ed.fotos.filter(f => !f.ruta);
      for (let i = 0; i < nuevas.length; i++) { paso(nuevas.length > 1 ? `Subiendo foto ${i + 1} de ${nuevas.length}…` : 'Subiendo la foto…'); Object.assign(nuevas[i], await N.subirImagen(nuevas[i].file), { subida: true }); }   // si algo falla, las ya subidas no se repiten
      paso('Guardando…');
      const id = await N.guardarTrabajo(c.G.id, mine.id, { titulo: mine.titulo.trim(), texto: mine.texto.trim(), estado: mine.estado, comando: mine.comando, agente: mine.agente, fotos: mine.fotos.map(f => ({ ruta: f.ruta, mini: f.mini, alt: f.alt.trim() })), enlaces });
      mine.fotos.forEach(f => f.file && URL.revokeObjectURL(f.url));
      const usa = new Set(mine.fotos.flatMap(f => [f.ruta, f.mini]));
      N.borrarImagenes(mine.antes.filter(x => !usa.has(x))).catch(() => {});
      if (mine.suelta) await N.borrarPublicacion(mine.suelta, false).catch(() => {});
      ed = null; sel = id; foto = 0; view = 'trabajos';
      await c.load(['tra', ...(mine.suelta ? ['gal'] : [])]); arriba();
      KT.toast(mine.id ? 'Ficha actualizada' : 'Publicado en el taller', { type: 'ok' });
      if (!com[id]) loadCom(id);
    } catch (e) { console.error('[taller]', e); mine.busy = ''; if (ed === mine) pinta.save(); KT.toast(esc(e.message || String(e)), { type: 'err', ms: 6000 }); }
  }
  // Cierra el formulario; si había cambios, pregunta. Devuelve false si hay que quedarse
  function salirEd() {
    if (!ed) return true;
    if (ed.busy) { KT.toast('Espera a que termine de guardarse'); return false; }
    if (ed.dirty && !confirm('Hay cambios sin guardar. ¿Descartarlos?')) return false;
    ed.fotos.forEach(f => f.file && URL.revokeObjectURL(f.url));
    const sobran = ed.fotos.filter(f => f.subida).flatMap(f => [f.ruta, f.mini]); if (sobran.length) N.borrarImagenes(sobran).catch(() => {});
    ed = null; return true;
  }
  addEventListener('beforeunload', e => { if (ed?.dirty || ed?.busy) { e.preventDefault(); e.returnValue = ''; } });
  const arriba = () => { const x = $('.g-lay'); if (x && x.getBoundingClientRect().top < 0 || x?.getBoundingClientRect().top > innerHeight * .4) x.scrollIntoView({ block: 'start', behavior: 'auto' }); };

  // ── Eventos del formulario ─────────────────────────────────
  const fila = el => { const k = el.closest('[data-k]')?.dataset.k; return ed && (ed.fotos.find(f => f.k === k) || ed.enlaces.find(e => e.k === k)); };
  app.addEventListener('input', e => {
    if (!ed) return; const t = e.target;
    if (t.dataset.ek && t.type !== 'radio' && t.tagName !== 'SELECT') { ed[t.dataset.ek] = t.value; ed.dirty = true; if (t.id === 'ed-texto') $('#ed-nt').textContent = t.value.length + '/1000'; }
    else if (t.dataset.ef) { const r = fila(t); if (!r) return; r[t.dataset.ef] = t.value; ed.dirty = true;
      if (t.dataset.ef === 'url' && ed.err[r.k]) { delete ed.err[r.k]; const w = t.closest('.t-erow'); w.classList.remove('bad'); w.querySelector('.t-err')?.remove(); t.setAttribute('aria-invalid', 'false'); } }
  });
  app.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.tfl) { F[t.dataset.tfl] = t.value; ctx.render(); return; }
    if (!ed) return;
    if (t.matches('[data-t-file]')) { if (t.files.length) addFotos(t.files); return; }
    if (t.dataset.ek === 'estado') { ed.estado = t.value; ed.dirty = true; t.closest('.t-ests').querySelectorAll('label').forEach(l => l.classList.toggle('on', l.contains(t))); }
    else if (t.dataset.ek === 'comando') { ed.comando = t.value; ed.agente = ''; ed.dirty = true; const a = $('#ed-agente'); a.disabled = !ed.comando; a.innerHTML = edAgentes(); }
    else if (t.dataset.ek === 'agente') { ed.agente = t.value; ed.dirty = true; }
    else if (t.dataset.ef === 'url') {                          // un enlace de YouTube puesto como producto o guía pasa a vídeo
      const r = fila(t); if (r && r.tipo !== 'video' && KT.video.embed(limpiaUrl(t.value))) { r.tipo = 'video'; const w = t.closest('.t-erow'); w.querySelector('.t-ety').innerHTML = `<i class="ti ti-${TIPO.video[1]}" aria-hidden="true"></i> ${TIPO.video[2]}`; w.querySelector('[data-ef=nombre]').placeholder = 'Título del vídeo'; }   // sin repintar: el foco ya puede estar en otro campo
    }
  });
  ['dragover', 'dragleave', 'drop'].forEach(ev => app.addEventListener(ev, e => {
    const z = ed && e.target.closest?.('.t-ed'); if (!z || !e.dataTransfer?.types?.includes('Files')) return;
    e.preventDefault(); $('#t-drop')?.classList.toggle('over', ev === 'dragover');
    if (ev === 'drop' && e.dataTransfer.files.length) addFotos(e.dataTransfer.files);
  }));
  app.addEventListener('submit', e => {
    const f = e.target.closest('[data-tf]'); if (!f || !ctx) return; e.preventDefault();
    if (f.dataset.tf === 'ficha') { guardar(); return; }
    const texto = f.texto.value.trim(), id = f.dataset.tid; if (!texto) return;
    ctx.run(async () => { await N.comentar(id, texto); f.reset(); f.querySelector('[data-count]').textContent = `0/${ctx.lim}`; await loadCom(id); });
  });

  // ── API para grupo.js ──────────────────────────────────────
  KT.visor = visor;
  KT.taller = {
    reset() { sel = null; foto = 0; view = 'trabajos'; },
    limpiar() { sel = null; ed = null; com = {}; view = 'trabajos'; F = { comando: '', estado: '', usuario: '', guardado: false }; },
    open(id) { sel = id; foto = 0; view = 'trabajos'; },
    olvidar() { com = {}; },
    puedeSalir: () => salirEd(),
    nuevo(c, suelta) { ctx = c; if (!salirEd()) return; editar(null, suelta); c.render(); arriba(); },
    // tras repintar: volver a la foto en la que se estaba y traer los comentarios
    after() { if (sel && $('#t-car')) { if (foto) go(foto, false); if (!com[sel]) loadCom(sel); } },
    html(c) {
      ctx = c;
      if (ed) return edHtml();
      if (c.D.tra === undefined) return '<div class="g-card sk" role="status" aria-label="Cargando"></div>';
      if (sel) { const t = trabajo(sel); if (t) return detail(t); sel = null; KT.toast('Ese trabajo ya no está en el taller', { type: 'err' }); }
      return listHtml();
    },
    click(b, c) {
      ctx = c; const a = b.dataset.t, t = b.dataset.tid ? trabajo(b.dataset.tid) : trabajo(sel);
      if (a === 'view') { view = b.dataset.v; c.render(); }
      else if (a === 'new') KT.taller.nuevo(c);
      else if (a === 'guardados') { F.guardado = !F.guardado; c.render(); }
      else if (a === 'limpiar') { F = { comando: '', estado: '', usuario: '', guardado: false }; c.render(); }
      else if (a === 'back') { const id = sel; sel = null; c.render(); $(`.t-cover[data-tid="${id}"]`)?.focus(); }
      else if (a === 'ed-x') { if (salirEd()) { c.render(); arriba(); } }
      else if (a === 'e-add') { ed.enlaces.push({ k: nuevaKey(), tipo: b.dataset.k, url: '', nombre: '', nota: '' }); pinta.enlaces(); $('#e-' + ed.enlaces.at(-1).k)?.focus(); }
      else if (a === 'e-x') { const r = fila(b); ed.enlaces = ed.enlaces.filter(x => x !== r); ed.dirty = true; pinta.enlaces(); }
      else if (a === 'f-x' || a === 'f-l' || a === 'f-r') {
        const r = fila(b), i = ed.fotos.indexOf(r); if (i < 0) return; ed.fotos.splice(i, 1); ed.dirty = true;
        if (a === 'f-x') { if (r.file) URL.revokeObjectURL(r.url); if (r.subida) N.borrarImagenes([r.ruta, r.mini]).catch(() => {}); } else ed.fotos.splice(i + (a === 'f-l' ? -1 : 1), 0, r);
        pinta.fotos(); if (a !== 'f-x') { const li = $(`#t-fotos [data-k="${r.k}"]`), x = li?.querySelector(`[data-t="${a}"]:not(:disabled)`) || li?.querySelector('button:not(:disabled)'); x?.focus(); }
      }
      else if (a === 'prev' || a === 'next') go(foto + (a === 'next' ? 1 : -1));
      else if (a === 'ir') go(+b.dataset.i);
      else if (!t) return;
      else if (a === 'open') { sel = t.id; foto = 0; const ya = com[t.id]; c.render(); arriba(); if (ya) loadCom(t.id); }   // si ya había comentarios se enseñan y se ponen al día
      else if (a === 'zoom') visor(t.fotos, +b.dataset.i, t.titulo);
      else if (a === 'gusta' || a === 'guardar') {
        const g = a === 'gusta', prop = g ? 'meGusta' : 'guardado', on = !t[prop];
        if (g && c.G.rol === 'externo') { KT.toast('Solo los miembros pueden marcarlo'); return; }
        const put = v => { t[prop] = v; if (g) t.gustas += v ? 1 : -1;
          app.querySelectorAll(`[data-t="${a}"][data-tid="${t.id}"]`).forEach(x => { x.setAttribute('aria-pressed', v); x.classList.toggle('on', g && v); x.querySelector('span').textContent = g ? t.gustas : v ? 'Guardado' : 'Guardar'; if (g && v) KT.bump(x.querySelector('svg')); }); };
        put(on); N.marcar(t.id, g ? 'gusta' : 'guardado', on).catch(e => { put(!on); KT.toast(esc(e.message), { type: 'err' }); });
      }
      else if (a === 'edit') { if (salirEd()) { editar(t); c.render(); arriba(); } }
      else if (a === 'del') { if (confirm(`¿Borrar «${t.titulo}» con sus fotos y comentarios?`)) c.run(async () => { await N.borrarTrabajo(t); sel = null; await c.load(['tra']); }, 'Trabajo borrado'); }
      else if (a === 'cdel') { if (confirm('¿Borrar este comentario?')) c.run(async () => { await N.borrarComentario(b.dataset.cid); await loadCom(t.id); }); }
      else if (a === 'share') {
        const prod = t.enlaces.filter(e => e.tipo === 'producto').map(e => e.nombre);
        KT.share.photo(t.fotos[foto]?.url || t.fotos[0].url, [`🎨 ${t.titulo}`, [cmd(t.comando), agente(t.comando, t.agente)].filter(Boolean).join(' · '), t.texto, prod.length ? 'Con: ' + prod.join(', ') : '', `— ${t.nombre}, ${c.G.nombre} · Kill Zone`].filter(Boolean).join('\n'));
      }
    },
  };
})();
