// ============================================================
//  avisos.js — Campana de avisos en todas las páginas (menos durante la partida)
//  · Los avisos los crea el servidor: respuestas, comentarios, me gusta, eventos,
//    anuncios, invitaciones, distinciones y traspasos (esquema.sql, fase 4)
//  · La campana va junto al botón de la cuenta (usuarios.js) y en Comunidad. En las
//    páginas sin ese botón aparece flotando solo si hay algo sin leer
//  · Se consulta al abrir la página, al volver a ella y cada 2 minutos mientras se mira
//  Expone KT.avisos = { bell(clase), refresh() }.
// ============================================================
(function () {
  const N = KT.nube; if (!N || !N.on) return;
  const esc = KT.esc, ROOT = (document.currentScript?.src || '').replace(/js\/avisos\.js.*$/, '');
  let n = 0, last = 0;
  const hace = d => { const m = Math.max(0, (Date.now() - Date.parse(d)) / 60000); return m < 1 ? 'ahora' : m < 60 ? `hace ${Math.round(m)} min` : m < 1440 ? `hace ${Math.round(m / 60)} h` : m < 10080 ? `hace ${Math.round(m / 1440)} d` : new Date(d).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }); };
  const label = () => n ? `Avisos: ${n} sin leer` : 'Avisos';
  const num = () => n > 99 ? '99+' : n || '';

  const TIPO = {
    respuesta: ['message', a => `<b>${a.q}</b> ha respondido en el tablón`, a => `g=${a.grupo}&p=${a.ref}`],
    comentario: ['message', a => `<b>${a.q}</b> ha comentado en el taller`, a => `g=${a.grupo}&t=${a.ref}`],
    gusta: ['heart', a => `A <b>${a.q}</b> le gusta tu trabajo`, a => `g=${a.grupo}&t=${a.ref}`],
    evento: ['calendar-event', () => 'Hay un evento nuevo', a => `g=${a.grupo}&e=${a.ref}`],
    anuncio: ['pin', a => `Anuncio de <b>${a.q}</b>`, a => `g=${a.grupo}&p=${a.ref}`],
    invitacion: ['swords', a => `<b>${a.q}</b> te invita a jugar`, () => 'ver=inv'],
    aceptada: ['check', a => `<b>${a.q}</b> ha aceptado tu invitación`, () => 'ver=inv'],
    distincion: ['award', () => 'Has recibido una distinción', a => `g=${a.grupo}&ver=miembros`],
    traspaso: ['shield', () => 'Ahora eres el fundador de una comunidad', a => `g=${a.grupo}`],
  };

  function paint() {
    const dentro = !!N.user;
    let L = [...document.querySelectorAll('[data-avisos]:not(.av-float)')], f = document.querySelector('.av-float');
    if (!L.length && dentro && n) { if (!f) { f = document.createElement('button'); f.type = 'button'; f.className = 'av-float'; f.dataset.avisos = ''; f.innerHTML = '<i class="ti ti-bell" aria-hidden="true"></i><b class="av-n"></b>'; document.body.appendChild(f); } L = [f]; }
    else if (f) f.remove();
    L.forEach(b => { b.hidden = !dentro; b.setAttribute('aria-label', label()); b.title = label(); b.classList.toggle('new', n > 0); b.querySelector('.av-n').textContent = num(); });
  }
  async function refresh() {
    if (!N.user) { n = 0; paint(); return; }
    last = Date.now();
    try { n = await N.avisosNuevos(); } catch { /* sin conexión: se queda el número anterior */ }
    paint();
  }

  async function open() {
    const close = KT.modal('Avisos', '<div class="av-list"><div class="acc acc-load"><i class="ti ti-loader-2" aria-hidden="true"></i> Cargando…</div></div>', 'bell');
    const box = document.querySelector('.cmdk-back.on:last-of-type .av-list');
    try {
      const L = await N.avisos();
      if (!box.isConnected) return;
      box.innerHTML = L.length ? L.map(a => { const T = TIPO[a.tipo]; if (!T) return ''; a.q = esc(a.deNombre || 'Alguien');
        return `<a class="av-item${a.leido ? '' : ' new'}" href="${ROOT}comunidad.html?${esc(T[2](a))}"><i class="ti ti-${T[0]}" aria-hidden="true"></i><span><span>${T[1](a)}${a.leido ? '' : ' <span class="sr">(sin leer)</span>'}</span>${a.texto ? `<small>${esc(a.texto)}</small>` : ''}</span><time datetime="${a.creado}">${hace(a.creado)}</time></a>`; }).join('')
        : '<p class="av-none">No tienes avisos. Aquí verás las respuestas a tus mensajes, los comentarios en tus trabajos, los eventos nuevos y las invitaciones a jugar.</p>';
      if (L.some(a => !a.leido)) { await N.avisosLeidos(); n = 0; paint(); }
    } catch (e) { if (box.isConnected) { close(); KT.toast(esc(e.message), { type: 'err' }); } }
  }

  KT.avisos = {
    refresh,
    bell: (cls = '') => `<button type="button" class="${cls} av-bell${n ? ' new' : ''}" data-avisos ${N.user ? '' : 'hidden'} aria-label="${label()}" title="${label()}"><i class="ti ti-bell" aria-hidden="true"></i><b class="av-n">${num()}</b></button>`,
  };
  document.addEventListener('click', e => { if (e.target.closest('[data-avisos]')) { e.preventDefault(); open(); } });
  document.addEventListener('kt:nube', refresh);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && N.user && Date.now() - last > 60e3) refresh(); });
  setInterval(() => { if (!document.hidden && N.user) refresh(); }, 120e3);
})();
