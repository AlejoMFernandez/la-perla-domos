(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
const D = document.documentElement;
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esDesk = () => innerWidth >= 768;
const el = (tag, attrs = {}, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; };
const pts = t => t.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
const cen = t => [(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3];
const W = () => innerWidth, H = () => innerHeight;
const IMG = (n, dk) => `img/${n}-${dk ? 1600 : 900}.webp`;
const FOTO = (n, grande) => `img/${n}-${grande ? 1400 : 760}.webp`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const WA = 'https://wa.me/59893771623?text=';
const MOTOR = 'https://hotels.cloudbeds.com/es/reservation/F5CAS2';
const DOMO = [[[91.7, -194.1, 0.489], [89.7, -48.9, 0.489], [186.6, -207.7, 0.489]], [[89.7, -48.9, 0.648], [222.9, -36.1, 0.648], [186.6, -207.7, 0.648]], [[186.6, -207.7, 0.764], [222.9, -36.1, 0.764], [343.3, -191.8, 0.764]], [[222.9, -36.1, 0.883], [403.1, -17.2, 0.883], [343.3, -191.8, 0.883]], [[343.3, -191.8, 0.928], [403.1, -17.2, 0.928], [500.0, -152.8, 0.928]], [[89.7, -48.9, 0.651], [149.6, 125.8, 0.651], [222.9, -36.1, 0.651]], [[149.6, 125.8, 0.77], [306.3, 141.6, 0.77], [222.9, -36.1, 0.77]], [[222.9, -36.1, 0.886], [306.3, 141.6, 0.886], [403.1, -17.2, 0.886]], [[91.7, -194.1, 0.423], [186.6, -207.7, 0.423], [186.6, -331.4, 0.423]], [[186.6, -207.7, 0.51], [328.7, -344.9, 0.51], [186.6, -331.4, 0.51]], [[186.6, -331.4, 0.381], [328.7, -344.9, 0.381], [343.3, -439.4, 0.381]], [[328.7, -344.9, 0.434], [500.0, -423.5, 0.434], [343.3, -439.4, 0.434]], [[343.3, -439.4, 0.282], [500.0, -423.5, 0.282], [500.0, -475.3, 0.282]], [[186.6, -207.7, 0.692], [343.3, -191.8, 0.692], [328.7, -344.9, 0.692]], [[343.3, -191.8, 0.745], [500.0, -299.7, 0.745], [328.7, -344.9, 0.745]], [[328.7, -344.9, 0.616], [500.0, -299.7, 0.616], [500.0, -423.5, 0.616]], [[343.3, -191.8, 0.862], [500.0, -152.8, 0.862], [500.0, -299.7, 0.862]], [[91.7, -194.1, 0.218], [186.6, -331.4, 0.218], [89.7, -249.1, 0.218]], [[186.6, -331.4, 0.081], [222.9, -390.3, 0.081], [89.7, -249.1, 0.081]], [[186.6, -331.4, 0.157], [343.3, -439.4, 0.157], [222.9, -390.3, 0.157]], [[343.3, -439.4, 0.077], [500.0, -475.3, 0.077], [403.1, -465.0, 0.077]], [[91.7, -194.1, 0.157], [89.7, -249.1, 0.157], [29.9, -74.5, 0.157]], [[91.7, -194.1, 0.325], [29.9, -74.5, 0.325], [89.7, -48.9, 0.325]], [[29.9, -74.5, 0.304], [51.6, 109.4, 0.304], [89.7, -48.9, 0.304]], [[89.7, -48.9, 0.472], [51.6, 109.4, 0.472], [149.6, 125.8, 0.472]], [[29.9, -74.5, 0.091], [29.9, 74.5, 0.091], [51.6, 109.4, 0.091]], [[500.0, -475.3, 0.282], [500.0, -423.5, 0.282], [656.7, -439.4, 0.282]], [[500.0, -423.5, 0.434], [671.3, -344.9, 0.434], [656.7, -439.4, 0.434]], [[656.7, -439.4, 0.381], [671.3, -344.9, 0.381], [813.4, -331.4, 0.381]], [[671.3, -344.9, 0.51], [813.4, -207.7, 0.51], [813.4, -331.4, 0.51]], [[813.4, -331.4, 0.423], [813.4, -207.7, 0.423], [908.3, -194.1, 0.423]], [[500.0, -423.5, 0.616], [500.0, -299.7, 0.616], [671.3, -344.9, 0.616]], [[500.0, -299.7, 0.745], [656.7, -191.8, 0.745], [671.3, -344.9, 0.745]], [[671.3, -344.9, 0.692], [656.7, -191.8, 0.692], [813.4, -207.7, 0.692]], [[500.0, -299.7, 0.862], [500.0, -152.8, 0.862], [656.7, -191.8, 0.862]], [[500.0, -152.8, 0.969], [403.1, -17.2, 0.969], [596.9, -17.2, 0.969]], [[403.1, -17.2, 0.968], [500.0, 154.8, 0.968], [596.9, -17.2, 0.968]], [[596.9, -17.2, 0.93], [500.0, 154.8, 0.93], [693.7, 141.6, 0.93]], [[403.1, -17.2, 0.93], [306.3, 141.6, 0.93], [500.0, 154.8, 0.93]], [[970.1, 74.5, 0.091], [970.1, -74.5, 0.091], [948.4, 109.4, 0.091]], [[970.1, -74.5, 0.304], [910.3, -48.9, 0.304], [948.4, 109.4, 0.304]], [[948.4, 109.4, 0.472], [910.3, -48.9, 0.472], [850.4, 125.8, 0.472]], [[970.1, -74.5, 0.325], [908.3, -194.1, 0.325], [910.3, -48.9, 0.325]], [[970.1, -74.5, 0.157], [910.3, -249.1, 0.157], [908.3, -194.1, 0.157]], [[850.4, 125.8, 0.77], [777.1, -36.1, 0.77], [693.7, 141.6, 0.77]], [[693.7, 141.6, 0.886], [777.1, -36.1, 0.886], [596.9, -17.2, 0.886]], [[777.1, -36.1, 0.883], [656.7, -191.8, 0.883], [596.9, -17.2, 0.883]], [[596.9, -17.2, 0.928], [656.7, -191.8, 0.928], [500.0, -152.8, 0.928]], [[850.4, 125.8, 0.651], [910.3, -48.9, 0.651], [777.1, -36.1, 0.651]], [[910.3, -48.9, 0.648], [813.4, -207.7, 0.648], [777.1, -36.1, 0.648]], [[777.1, -36.1, 0.764], [813.4, -207.7, 0.764], [656.7, -191.8, 0.764]], [[910.3, -48.9, 0.489], [908.3, -194.1, 0.489], [813.4, -207.7, 0.489]], [[908.3, -194.1, 0.218], [910.3, -249.1, 0.218], [813.4, -331.4, 0.218]], [[910.3, -249.1, 0.081], [777.1, -390.3, 0.081], [813.4, -331.4, 0.081]], [[813.4, -331.4, 0.157], [777.1, -390.3, 0.157], [656.7, -439.4, 0.157]], [[656.7, -439.4, 0.077], [596.9, -465.0, 0.077], [500.0, -475.3, 0.077]]];

/* ---------- datos ---------- */
const UNIDADES = [
  { id: 'deluxe', nom: 'Domo Deluxe', sis: 'En su sistema: Domo Doble Matrimonial', pers: 2, tag: 'Hasta 2', precio: 330,
    lin: 'Cama matrimonial o individual, baño completo, frigobar, jarra y Smart TV. El domo para dos.',
    fotos: ['u-dlx-1', 'u-dlx-2', 'u-dlx-3', 'u-dlx-4', 'u-dlx-5', 'u-dlx-6'] },
  { id: 'master', nom: 'Domo Máster Suite', sis: 'En su sistema: Domo Cuádruple', pers: 4, tag: 'Hasta 4', precio: 400,
    lin: 'Cama matrimonial y dos de una plaza, baño completo con ducha, frigobar y Smart TV. Para venir de a cuatro.',
    fotos: ['u-mst-1', 'u-mst-2', 'u-mst-3', 'u-mst-4', 'u-mst-5'] },
  { id: 'habitacion', nom: 'Habitación La Perla', sis: 'En su sistema: Habitación La Perla', pers: 2, tag: 'Hasta 2', precio: 310,
    lin: 'Habitación doble con baño con bañera de hidromasaje, aire acondicionado, TV y galería al jardín.',
    fotos: ['u-hab-1', 'u-hab-2', 'u-hab-3', 'u-hab-4', 'u-hab-5', 'u-hab-6'] }
];
const GALERIA = [
  { id: 'domos', nom: 'Los domos', fotos: ['g-domos-1', 'g-domos-2', 'g-domos-3', 'g-domos-4', 'g-domos-5'] },
  { id: 'spa', nom: 'Spa', fotos: ['g-spa-5', 'g-spa-1', 'g-spa-2', 'g-spa-3', 'g-spa-4'] },
  { id: 'pileta', nom: 'Pileta y jardín', fotos: ['g-pileta-1', 'g-pileta-2', 'g-pileta-3', 'g-pileta-4', 'g-pileta-5'] },
  { id: 'dolfo', nom: 'Dolfo y desayuno', fotos: ['g-dolfo-1', 'g-dolfo-2', 'g-dolfo-3', 'g-dolfo-4', 'g-dolfo-5'] },
  { id: 'noche', nom: 'De noche', fotos: ['g-noche-1', 'g-noche-2', 'g-noche-3', 'g-noche-4', 'g-noche-5'] }
];
const RINCONES = [
  { f: 15, img: 'w-tina', h: 'Tina nórdica', chip: 'Spa', d: 'Agua caliente al aire libre, con el domo al lado y los pinos alrededor, de día o bajo las estrellas.' },
  { f: 9, img: 'w-sauna', h: 'Sauna', chip: 'Spa', d: 'El sauna de madera con el sello de la casa, en el spa junto al jacuzzi y la zona de masajes.' },
  { f: 33, img: 'w-pileta', h: 'Piscina', chip: 'Spa', d: 'La pileta entre el pasto, con reposeras para quedarse toda la tarde después de la playa.' },
  { f: 2, img: 'w-desayuno', h: 'Desayuno', chip: 'Incluido', d: 'El desayuno buffet de cada mañana: panes, budines y café antes de bajar a Solanas.' },
  { f: 47, img: 'w-resto', h: 'Dolfo Resto', chip: 'Restaurante', d: 'El restaurante de la casa, para comer sin salir del bosque y mirar la pileta desde la mesa.' },
  { f: 49, img: 'w-bambu', h: 'Salón El Bambú', chip: 'Eventos', d: 'El salón de eventos de La Perla: cumpleaños, encuentros, masterclass y noches como la Oasis Night.', ev: true },
  { f: 7, img: 'w-jardin', h: 'La galería', chip: 'Jardín', d: 'Livings bajo la pérgola y parrilleros para la tarde larga, con el verde a un paso.' },
  { f: 45, img: 'w-noche', h: 'De noche', chip: 'Noche', d: 'Faroles en las pasarelas y los domos encendidos: cuando baja el sol, La Perla se prende.' }
];

/* ---------- red de triángulos equiláteros con un vértice en C ---------- */
function red(Wd, Hd, s, C) {
  const h = s * Math.sqrt(3) / 2;
  const rC = Math.round(C[1] / h);
  const y0 = C[1] - rC * h;
  const par = r => ((r % 2) + 2) % 2;
  const x0 = C[0] - par(rC) * s / 2 - Math.round((C[0] - par(rC) * s / 2) / s) * s;
  const tris = [];
  for (let r = -1; r * h + y0 < Hd + h; r++) {
    const yr = y0 + r * h, y1 = yr + h;
    for (let m = -2; m * s < Wd + 2 * s; m++) {
      const a = x0 + par(r) * s / 2 + m * s;
      tris.push([[a, yr], [a - s / 2, y1], [a + s / 2, y1]]);
      tris.push([[a, yr], [a + s, yr], [a + s / 2, y1]]);
    }
  }
  return tris.filter(t => { const c = cen(t); return c[0] > -s && c[0] < Wd + s && c[1] > -h && c[1] < Hd + h; })
    .map(t => ({ p: t, c: cen(t), hex: t.some(q => Math.hypot(q[0] - C[0], q[1] - C[1]) < 1) }));
}

/* ---------- logo: tres domos geodésicos ---------- */
let nClip = 0;
function domos(g) {
  g.innerHTML = '';
  const id = 'cl' + (nClip++);
  const cp = el('clipPath', { id }, el('defs', {}, g));
  let i = 0;
  [[62, 112, 96], [238, 112, 96], [150, 112, 150]].forEach(([cx, by, w], n) => {
    const k = w / 1000;
    el('rect', { x: cx - w / 2 - 2, y: 0, width: w + 4, height: by }, cp);
    const gg = el('g', {}, g);
    DOMO.forEach(t => {
      if (Math.min(...t.map(p => p[1])) > 60) return;
      const d = 'M' + t.map(p => (cx - w / 2 + p[0] * k).toFixed(1) + ' ' + (by + p[1] * k).toFixed(1)).join(' L') + ' Z';
      const p = el('path', { d, pathLength: 1, 'clip-path': `url(#${id})`, class: n === 2 ? 'tapa' : '' }, gg);
      p.style.setProperty('--i', i++);
    });
  });
}

/* ---------- carga de fotos con brillo ---------- */
function ph(src, alt, cls = '', grande = false, lazy = true) {
  return `<div class="ph ${cls}"><img src="${src}" alt="${esc(alt)}" width="760" height="570" ${lazy ? 'loading="lazy"' : ''} decoding="async" draggable="false"></div>`;
}
function marcarCargas(root = document) {
  $$('.ph:not(.ok) img', root).forEach(im => {
    const ok = () => im.closest('.ph').classList.add('ok');
    if (im.complete && im.naturalWidth) ok(); else { im.addEventListener('load', ok, { once: true }); im.addEventListener('error', ok, { once: true }); }
  });
}

/* ---------- arrastre con mouse para cualquier pista ---------- */
function arrastrable(pista, alSoltar) {
  let x0 = 0, s0 = 0, mov = false, activo = false;
  pista.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    activo = true; mov = false; x0 = e.clientX; s0 = pista.scrollLeft;
    pista.setPointerCapture(e.pointerId);
  });
  pista.addEventListener('pointermove', e => {
    if (!activo) return;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 4) { mov = true; pista.classList.add('arrastra'); }
    if (mov) pista.scrollLeft = s0 - dx;
  });
  const fin = e => {
    if (!activo) return; activo = false;
    if (!mov) return;
    const ancho = pista.clientWidth;
    const kids = [...pista.children];
    const paso = kids[1] ? kids[1].offsetLeft - kids[0].offsetLeft : ancho;
    const dx = e.clientX - x0;
    let idx = Math.round(s0 / paso) + (Math.abs(dx) > paso * 0.12 ? (dx < 0 ? 1 : -1) : 0);
    idx = Math.max(0, Math.min(kids.length - 1, idx));
    pista.scrollTo({ left: idx * paso, behavior: 'smooth' });
    setTimeout(() => pista.classList.remove('arrastra'), 420);
    pista.__sinClick = true; setTimeout(() => pista.__sinClick = false, 60);
    if (alSoltar) alSoltar(idx);
  };
  pista.addEventListener('pointerup', fin);
  pista.addEventListener('pointercancel', fin);
  pista.addEventListener('dragstart', e => e.preventDefault());
}
const idxDe = pista => { const k = pista.children; const paso = k[1] ? k[1].offsetLeft - k[0].offsetLeft : pista.clientWidth; return Math.round(pista.scrollLeft / paso); };

/* ---------- arranque ---------- */
const precargar = srcs => Promise.all(srcs.map(s => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = s; })));
let introC = null, introS = 0, introRed = null;

function introRedDibujar() {
  const svg = $('#introRed');
  svg.setAttribute('viewBox', `0 0 ${W()} ${H()}`);
  introRed = red(W(), H(), introS, introC).map(t => { const p = el('path', { d: 'M' + pts(t.p) + 'Z' }, svg); p._c = t.c; return p; });
}
function abrirIntro() {
  const intro = $('#intro');
  intro.classList.add('abre');
  const dk = esDesk(), maxD = Math.hypot(W(), H());
  let fin = 0;
  introRed.forEach(p => {
    const d = Math.hypot(p._c[0] - introC[0], p._c[1] - introC[1]) / maxD;
    const delay = 120 + d * (dk ? 620 : 480) + Math.random() * 70;
    fin = Math.max(fin, delay + 380);
    p.animate([{ transform: 'scale(1)' }, { transform: 'scale(.02) rotate(60deg)' }], { duration: 380, delay, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' });
  });
  setTimeout(abierto, 220);
  setTimeout(() => intro.remove(), fin + 60);
}
function abierto() { D.classList.add('intro-listo'); $('.ha').classList.add('listo'); }

/* ---------- HERO · facetas (caras en HTML: giran en la GPU) ---------- */
let haTimer = null;
function heroA() {
  const sec = $('.ha'), svg = $('#haRed');
  const dk = esDesk();
  const w = W(), h = sec.getBoundingClientRect().height;
  let s, C;
  if (dk) { s = Math.min(h / 4 / 0.866, w / 4.2); C = [w / 2, h / 2]; }
  else { s = Math.min(w * 0.45, h / 4.6 / 0.866); C = [w / 2, h - s * 0.866 * 1.5]; }
  introS = s; introC = C;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.innerHTML = '';
  let cont = $('.ha__caras'); if (cont) cont.remove();
  cont = document.createElement('div'); cont.className = 'ha__caras'; sec.insertBefore(cont, svg);
  const tris = red(w, h, s, C);
  const fotos = dk ? ['h33', 'h16', 'h40'] : ['h11', 'h15', 'h69'];
  const src = f => dk ? `img/${f}-${devicePixelRatio > 1.3 ? 1600 : 900}.webp` : `img/${f}-900.webp`;
  const zona = t => dk ? (t.c[0] < w * 0.36 ? 0 : t.c[0] > w * 0.64 ? 2 : 1) : 0;
  const nz = dk ? 3 : 1;
  const zonas = [];
  for (let z = 0; z < nz; z++) {
    const zt = tris.filter(t => !t.hex && zona(t) === z);
    const xs = zt.flatMap(t => t.p.map(q => q[0]));
    const b = dk ? [Math.max(0, Math.min(...xs)), 0, Math.min(w, Math.max(...xs)) - Math.max(0, Math.min(...xs)), h] : [0, 0, w, h];
    const caja = (lay, x0, y0) => { const f = document.createElement('i'); Object.assign(f.style, { left: (b[0] - x0) + 'px', top: (b[1] - y0) + 'px', width: b[2] + 'px', height: `calc(${b[3]}px * var(--esc,1))` }); return f; };
    const capa = (cls) => {
      const lay = document.createElement('div'); lay.className = 'ha__capa ' + cls; cont.appendChild(lay);
      const caras = zt.map(t => {
        const x0 = Math.min(...t.p.map(q => q[0])), y0 = Math.min(...t.p.map(q => q[1]));
        const x1 = Math.max(...t.p.map(q => q[0])), y1 = Math.max(...t.p.map(q => q[1]));
        const d = document.createElement('div'); d.className = 'cara';
        Object.assign(d.style, { left: x0 + 'px', top: y0 + 'px', width: (x1 - x0 + .6) + 'px', height: (y1 - y0 + .6) + 'px',
          clipPath: `polygon(${t.p.map(q => `${(q[0] - x0).toFixed(1)}px ${(q[1] - y0).toFixed(1)}px`).join(',')})` });
        d.appendChild(caja(lay, x0, y0)); lay.appendChild(d); d._c = t.c;
        return d;
      });
      return { lay, caras };
    };
    // la de abajo: un solo bloque recortado con la forma de toda la zona
    const ab = document.createElement('div'); ab.className = 'ha__capa abajo'; cont.appendChild(ab);
    ab.style.clipPath = `path('${zt.map(t => 'M' + t.p.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L') + 'Z').join(' ')}')`;
    const abi = caja(ab, 0, 0); ab.appendChild(abi);
    const abajo = { lay: ab, caras: [] };
    const arriba = capa('arriba');
    zonas.push({ abajo, arriba, i: dk ? z : 0 });
  }
  const fondo = (capa, idx) => {
    const f = fotos[idx];
    capa.lay.style.setProperty('--foto', `url("${new URL(src(f), location.href).href}")`);
    capa.lay.style.setProperty('--pos', f === 'h16' && dk ? '50% 100%' : '50% 50%');
    capa.lay.style.setProperty('--esc', f === 'h16' && dk ? '1.07' : '1');
    capa.i = idx;
  };
  const listos = {};
  const decodificar = idx => listos[idx] || (listos[idx] = new Promise(r => { const im = new Image(); im.src = src(fotos[idx]); (im.decode ? im.decode() : Promise.resolve()).then(r, r); heroA._keep = (heroA._keep || []).concat(im); }));
  zonas.forEach(zn => { fondo(zn.arriba, zn.i); });
  setTimeout(() => zonas.forEach(zn => { decodificar((zn.i + 1) % 3).then(() => fondo(zn.abajo, (zn.i + 1) % 3)); }), 2200);
  el('path', { d: tris.filter(t => !t.hex).map(t => 'M' + pts(t.p) + 'Z').join(''), class: 'l' }, svg);
  el('path', { d: tris.filter(t => t.hex).map(t => 'M' + pts(t.p) + 'Z').join(''), class: 'hx' }, svg);
  Object.assign($('#haHex').style, { left: (C[0] - s) + 'px', top: (C[1] - s * 0.866) + 'px', width: 2 * s + 'px', height: 2 * s * 0.866 + 'px' });
  $$('.ha__hexin > *').forEach((n, i) => n.style.setProperty('--d', i));
  clearInterval(haTimer);
  if (REDUCE) return;
  haTimer = setInterval(() => {
    if (document.hidden || scrollY > h) return;
    zonas.forEach(zn => (zn.abajo.i === undefined ? Promise.reject() : decodificar(zn.abajo.i)).then(() => {
      let fin = 0;
      zn.arriba.caras.forEach(d => {
        const delay = (d._c[0] / w) * 900 + (d._c[1] / h) * 300 + Math.random() * 80;
        fin = Math.max(fin, delay + 440);
        d.animate([{ transform: 'scale(1)' }, { transform: 'scale(.02) rotate(-60deg)' }], { duration: 440, delay, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' });
      });
      setTimeout(() => {
        const nuevo = zn.abajo.i;
        fondo(zn.arriba, nuevo);
        requestAnimationFrame(() => {
          zn.arriba.caras.forEach(d => d.getAnimations().forEach(a => a.cancel()));
          const sig = (nuevo + 1) % 3;
          decodificar(sig).then(() => fondo(zn.abajo, sig));
        });
      }, fin + 40);
    }, () => {}));
  }, 6500);
}

/* ---------- UNIDADES ---------- */
function unidades() {
  const grid = $('#uGrid');
  grid.innerHTML = UNIDADES.map(u => `
    <article class="u rv" data-u="${u.id}" data-pers="${u.pers}">
      <div class="u__car">
        <div class="pista" aria-label="Fotos de ${esc(u.nom)}">${u.fotos.map((f, i) => ph(FOTO(f), `${u.nom}, foto ${i + 1}`)).join('')}</div>
        <span class="u__tag">${u.tag}</span>
        <span class="u__cnt">1 / ${u.fotos.length}</span>
        <button type="button" class="u__fl u__fl--izq" aria-label="Foto anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
        <button type="button" class="u__fl u__fl--der" aria-label="Foto siguiente"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
        <div class="u__dots">${u.fotos.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
      </div>
      <div class="u__body">
        <h3 class="u__nom">${u.nom}</h3>
        <p class="u__sis">${u.sis}</p>
        <p class="u__lin">${u.lin}</p>
        <p class="u__precio">desde <b>US$ ${u.precio}</b> la noche, con desayuno</p>
        <div class="u__acc">
          <button type="button" class="link-sub" data-ver="${u.id}">Ver las ${u.fotos.length} fotos</button>
          <a class="btn-hex" href="#noches" data-fechas="${u.id}"><span>Ver fechas</span></a>
        </div>
      </div>
    </article>`).join('');
  $$('.u', grid).forEach(card => {
    const u = UNIDADES.find(x => x.id === card.dataset.u);
    const pista = $('.pista', card), cnt = $('.u__cnt', card), dots = $$('.u__dots i', card);
    const marca = () => { const i = idxDe(pista); cnt.textContent = `${i + 1} / ${u.fotos.length}`; dots.forEach((d, j) => d.classList.toggle('on', j === i)); };
    pista.addEventListener('scroll', () => requestAnimationFrame(marca), { passive: true });
    arrastrable(pista);
    const ir = d => pista.scrollTo({ left: Math.max(0, Math.min(u.fotos.length - 1, idxDe(pista) + d)) * pista.clientWidth, behavior: 'smooth' });
    $('.u__fl--izq', card).onclick = () => ir(-1);
    $('.u__fl--der', card).onclick = () => ir(1);
    pista.addEventListener('click', () => { if (!pista.__sinClick) abrirVisor(u.nom, u.fotos, idxDe(pista), u.id); });
    $('[data-ver]', card).onclick = () => abrirVisor(u.nom, u.fotos, 0, u.id);
  });
  $$('.filtro button').forEach(b => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    $$('.filtro button').forEach(x => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    const p = on ? +b.dataset.p : 0;
    $$('.u', grid).forEach(c => c.classList.toggle('no', p > 0 && +c.dataset.pers < p));
    $('#filtroNota').textContent = !p ? '' : p <= 2 ? 'Para dos, las tres opciones les quedan.' : 'Para 3 o 4: el Domo Máster Suite.';
  }));
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-fechas]');
    if (a) elegirTipo(a.dataset.fechas);
  });
}

/* ---------- VISOR ---------- */
let visorPrev = null;
function visorInit() {
  const v = $('#visor'), pista = $('#vPista');
  arrastrable(pista);
  pista.addEventListener('scroll', () => requestAnimationFrame(() => { $('#vCnt').textContent = `${idxDe(pista) + 1} / ${pista.children.length}`; }), { passive: true });
  const ir = d => pista.scrollTo({ left: Math.max(0, Math.min(pista.children.length - 1, idxDe(pista) + d)) * pista.clientWidth, behavior: 'smooth' });
  $('#vPrev').onclick = () => ir(-1); $('#vNext').onclick = () => ir(1);
  $('#vX').onclick = cerrarVisor;
  v.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') ir(-1); if (e.key === 'ArrowRight') ir(1); });
  $('#vFechas').addEventListener('click', () => { cerrarVisor(); });
}
function abrirVisor(tit, fotos, i = 0, unidad = null) {
  const v = $('#visor'), pista = $('#vPista');
  $('#vTit').textContent = tit;
  pista.innerHTML = fotos.map((f, j) => ph(FOTO(f, true), `${tit}, foto ${j + 1}`, '', true, false)).join('');
  marcarCargas(pista);
  const fe = $('#vFechas');
  $('#vPie').hidden = false;
  if (unidad) { fe.dataset.fechas = unidad; } else { delete fe.dataset.fechas; }
  visorPrev = document.activeElement;
  v.hidden = false; bloquear(true);
  requestAnimationFrame(() => { pista.scrollLeft = i * pista.clientWidth; $('#vCnt').textContent = `${i + 1} / ${fotos.length}`; $('#vX').focus(); });
}
function cerrarVisor() { $('#visor').hidden = true; bloquear(false); visorPrev && visorPrev.focus && visorPrev.focus({ preventScroll: true }); }
let yBloq = 0;
function bloquear(on) {
  const b = document.body;
  if (on) { yBloq = scrollY; Object.assign(b.style, { position: 'fixed', top: -yBloq + 'px', left: '0', right: '0' }); }
  else { Object.assign(b.style, { position: '', top: '', left: '', right: '' }); D.style.scrollBehavior = 'auto'; scrollTo(0, yBloq); D.style.scrollBehavior = ''; }
}
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!$('#visor').hidden) cerrarVisor();
  const p = $('.pop:not([hidden])'); if (p) cerrarPop(p);
});

/* ---------- GALERÍA ---------- */
function galeria() {
  const chips = $('#cChips'), mos = $('#mosaico');
  chips.innerHTML = GALERIA.map((g, i) => `<button type="button" role="tab" aria-selected="${i ? 'false' : 'true'}" data-g="${g.id}">${g.nom}</button>`).join('');
  let actual = GALERIA[0];
  const pintar = anim => {
    mos.innerHTML = actual.fotos.map((f, i) => `<button type="button" class="m ph" style="--i:${i}" aria-label="${esc(actual.nom)}, foto ${i + 1}"><img src="${FOTO(f, i === 0 && esDesk())}" alt="" width="760" height="950" loading="lazy" decoding="async" draggable="false"></button>`).join('');
    marcarCargas(mos);
    mos.scrollLeft = 0;
    if (anim) { mos.classList.remove('cambia'); void mos.offsetWidth; mos.classList.add('cambia'); }
    $('#cTodas').textContent = `Ver las ${actual.fotos.length} fotos`;
  };
  pintar(false);
  chips.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', chips).forEach(x => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
    actual = GALERIA.find(g => g.id === b.dataset.g); pintar(true);
  });
  arrastrable(mos);
  mos.addEventListener('click', e => { const m = e.target.closest('.m'); if (!m || mos.__sinClick) return; abrirVisor(actual.nom, actual.fotos, [...mos.children].indexOf(m)); $('#vPie').hidden = true; });
  $('#cTodas').onclick = () => { abrirVisor(actual.nom, actual.fotos, 0); $('#vPie').hidden = true; };
}

/* ---------- WOW · el domo de las perlas (foto con máscara de caras) ---------- */
let wowSel = -1, wowCaras = [], wowPerlas = [], wowFotoG = null, wowDefs = null, wowN = 0;
function wow() {
  const svg = $('#domoSvg');
  const dk = esDesk();
  const BASE = 104;
  svg.innerHTML = '';
  const defs = wowDefs = el('defs', {}, svg);
  const g = el('radialGradient', { id: 'gPerla', cx: '35%', cy: '30%', r: '75%' }, defs);
  [['0', '#ffffff'], ['.35', '#f3eee8'], ['.6', '#ddd2da'], ['.8', '#cbd9d4'], ['1', '#a9b2a6']].forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, g));
  const cp = el('clipPath', { id: 'cBase' }, defs);
  el('path', { d: DOMO.map(t => 'M' + pts(t) + 'Z').join('') }, cp);
  const cb = el('clipPath', { id: 'cCorte' }, defs); el('rect', { x: -20, y: -520, width: 1040, height: 520 + BASE }, cb);
  const gC = el('g', { 'clip-path': 'url(#cCorte)' }, svg);
  const mix = (a, b, t) => '#' + [0, 2, 4].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const gF = el('g', {}, gC);
  wowCaras = DOMO.map(t => {
    const z = t.reduce((a, p) => a + p[2], 0) / 3;
    const base = mix('d9cdbb', 'fbf7f0', Math.min(1, Math.max(0, (z - 0.05) / 0.9)));
    const p = el('path', { d: 'M' + pts(t) + 'Z', fill: base }, gF);
    p._base = base; p._c = cen(t); p._t = t;
    return p;
  });
  wowFotoG = el('g', { 'clip-path': 'url(#cBase)' }, gC);
  el('path', { d: DOMO.map(t => 'M' + pts(t) + 'Z').join(''), class: 'ln' }, gC);
  const gP = el('g', {}, svg);
  wowPerlas = RINCONES.map((r, i) => {
    const c = wowCaras[r.f]._c;
    const pg = el('g', { class: 'perla', tabindex: 0, role: 'button', 'aria-label': r.h, transform: `translate(${c[0].toFixed(1)} ${c[1].toFixed(1)})` }, gP);
    pg.style.setProperty('--pd', (i * 0.27) + 's');
    el('circle', { class: 'pulso', r: 12 }, pg);
    el('circle', { class: 'h', r: 30 }, pg);
    el('circle', { class: 'r', r: 20 }, pg);
    el('circle', { class: 'p', r: 12 }, pg);
    pg.addEventListener('click', () => elegir(i));
    pg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(i); } });
    pg.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') tip(i, true); });
    pg.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') tip(i, false); });
    return pg;
  });
  escalarPerlas();
  $('#fPrev').onclick = () => elegir((wowSel + RINCONES.length - 1) % RINCONES.length);
  $('#fNext').onclick = () => elegir((wowSel + 1) % RINCONES.length);
  $('#fCta').addEventListener('click', e => { const r = RINCONES[wowSel]; if (r && r.ev) { e.preventDefault(); abrirPop('eventos'); } });
  const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { precargar(RINCONES.map(r => FOTO(r.img, dk))); io.disconnect(); } }, { rootMargin: '900px 0px' });
  io.observe(svg);
}
function escalarPerlas() {
  const k = $('#domoSvg').getBoundingClientRect().width / 1000 || 1;
  const px = v => (v / k).toFixed(1);
  const dk = esDesk();
  wowPerlas.forEach(pg => {
    pg.querySelector('.p').setAttribute('r', px(dk ? 12 : 10));
    pg.querySelector('.pulso').setAttribute('r', px(dk ? 12 : 10));
    pg.querySelector('.r').setAttribute('r', px(dk ? 20 : 16));
    pg.querySelector('.h').setAttribute('r', px(24));
  });
}
function tip(i, on) {
  const t = $('#domoTip');
  if (!on) { t.hidden = true; return; }
  const c = wowCaras[RINCONES[i].f]._c; const k = $('#domoSvg').getBoundingClientRect().width / 1000;
  t.textContent = RINCONES[i].h; t.hidden = false;
  t.style.left = (c[0] * k) + 'px'; t.style.top = ((c[1] + 490) * k) + 'px';
}
function elegir(i) {
  if (i === wowSel) return;
  wowSel = i;
  $('#domoSvg').classList.add('elegido');
  wowPerlas.forEach((p, j) => p.classList.toggle('sel', j === i));
  const r = RINCONES[i];
  const o = wowCaras[r.f]._c;
  // nueva foto con máscara de caras que crecen desde la perla
  const id = 'wm' + (wowN++);
  const mk = el('mask', { id, maskUnits: 'userSpaceOnUse', x: 0, y: -490, width: 1000, height: 600 }, wowDefs);
  const caras = wowCaras.map(c => { const p = el('path', { d: 'M' + pts(c._t) + 'Z', fill: '#fff', class: 'f' }, mk); p._c = c._c; return p; });
  const im = el('image', { x: 0, y: -490, width: 1000, height: 594, preserveAspectRatio: 'xMidYMid slice', mask: `url(#${id})` }, wowFotoG);
  const lista = () => {
    let fin = 0;
    if (!REDUCE) caras.forEach(p => {
      const delay = Math.hypot(p._c[0] - o[0], p._c[1] - o[1]) * 0.7;
      fin = Math.max(fin, delay + 380);
      p.animate([{ transform: 'scale(.02) rotate(60deg)' }, { transform: 'scale(1)' }], { duration: 380, delay, easing: 'cubic-bezier(.2,.6,.2,1)', fill: 'backwards' });
    });
    setTimeout(() => {
      // la foto ya está completa: sacamos la máscara y las fotos de atrás
      im.removeAttribute('mask'); mk.remove();
      [...wowFotoG.children].forEach(n => { if (n !== im) n.remove(); });
    }, fin + 60);
  };
  const src = FOTO(r.img, esDesk());
  const pre = new Image(); pre.onload = pre.onerror = () => { im.setAttribute('href', src); requestAnimationFrame(lista); }; pre.src = src;
  $('#deckIdle').hidden = true;
  const f = $('#deckFicha'); f.hidden = false;
  $('#fN').textContent = String(i + 1).padStart(2, '0') + ' / 0' + RINCONES.length;
  $('#fChip').textContent = r.chip;
  $('#fH').textContent = r.h;
  $('#fD').textContent = r.d;
  const cta = $('#fCta'); cta.firstElementChild.textContent = r.ev ? 'Consultar un evento' : 'Ver noches libres'; cta.href = r.ev ? '#eventos-cta' : '#noches';
  [...f.children].forEach((n, j) => n.style.setProperty('--d', j));
  f.classList.remove('entra'); void f.offsetWidth; f.classList.add('entra');
}

/* ---------- EVENTOS (popup → WhatsApp) ---------- */
let popPrev = null;
function abrirPop(id) { const p = $('#pop-' + id); popPrev = document.activeElement; p.hidden = false; bloquear(true); setTimeout(() => $('select,input', p).focus({ preventScroll: true }), 60); }
function cerrarPop(p) { p.hidden = true; bloquear(false); popPrev && popPrev.focus && popPrev.focus({ preventScroll: true }); }
function eventos() {
  $$('[data-abre]').forEach(b => b.addEventListener('click', () => abrirPop(b.dataset.abre)));
  $$('.pop').forEach(p => {
    p.addEventListener('click', e => { if (e.target === p || e.target.closest('[data-cierra]')) cerrarPop(p); });
  });
  const hoy = new Date(); $('#evFecha').min = iso(hoy);
  $('#fEv').addEventListener('submit', e => {
    e.preventDefault();
    const tipo = $('#evTipo').value, fecha = $('#evFecha').value, pers = $('#evPers').value, nom = $('#evNom').value.trim();
    const err = $('#evErr');
    if (!tipo || !fecha || !pers || !nom) { err.textContent = 'Completá los cuatro datos así te responden con todo.'; return; }
    err.innerHTML = '&nbsp;';
    const txt = `Hola La Perla Domos, soy ${nom}. Quería consultar por un evento en El Bambú: ${tipo.toLowerCase()}, el ${fechaLarga(new Date(fecha + 'T12:00'))}, para unas ${pers} personas.`;
    window.open(WA + encodeURIComponent(txt), '_blank', 'noopener');
  });
}

/* ---------- LA CUENTA ---------- */
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fechaCorta = d => `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`;
const fechaLarga = d => `${d.getDate()} de ${MESES[d.getMonth()]}`;
const est = { tipo: 'deluxe', ini: null, fin: null, mes: 0 };
let hoy0;
function cuenta() {
  const t = new Date(); hoy0 = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  $('#calTipos').innerHTML = UNIDADES.map(u => `<button type="button" role="radio" aria-checked="${u.id === est.tipo}" data-t="${u.id}">${u.nom.replace('Domo ', 'Domo ')} · hasta ${u.pers}</button>`).join('');
  $('#calTipos').addEventListener('click', e => { const b = e.target.closest('button'); if (b) elegirTipo(b.dataset.t); });
  $('#calPrev').onclick = () => { est.mes = Math.max(0, est.mes - 1); pintarCal(); };
  $('#calNext').onclick = () => { est.mes = Math.min(11, est.mes + 1); pintarCal(); };
  $('#calMeses').addEventListener('click', e => {
    const b = e.target.closest('.dia'); if (!b || b.disabled || !b.dataset.d) return;
    const d = new Date(b.dataset.d + 'T00:00');
    if (!est.ini || est.fin || d <= est.ini) { est.ini = d; est.fin = null; }
    else est.fin = d;
    pintarCal(); pintarTicket();
  });
  pintarCal(); pintarTicket();
}
function elegirTipo(id) {
  est.tipo = id;
  $$('#calTipos button').forEach(b => b.setAttribute('aria-checked', b.dataset.t === id ? 'true' : 'false'));
  pintarTicket();
}
function pintarCal() {
  const nMeses = esDesk() ? 2 : 1;
  let html = '';
  for (let k = 0; k < nMeses; k++) {
    const m0 = new Date(hoy0.getFullYear(), hoy0.getMonth() + est.mes + k, 1);
    const off = (m0.getDay() + 6) % 7;
    const dim = new Date(m0.getFullYear(), m0.getMonth() + 1, 0).getDate();
    let dias = '';
    for (let i = 0; i < 42; i++) {
      const n = i - off + 1;
      if (n < 1 || n > dim) { dias += '<span class="dia vacio"></span>'; continue; }
      const d = new Date(m0.getFullYear(), m0.getMonth(), n);
      const pas = d < hoy0;
      let c = 'dia';
      if (est.ini && +d === +est.ini || est.fin && +d === +est.fin) c += ' ext';
      else if (est.ini && est.fin && d > est.ini && d < est.fin) c += ' rango';
      dias += `<button type="button" class="${c}" data-d="${iso(d)}" ${pas ? 'disabled' : ''} aria-label="${fechaCorta(d)}">${n}</button>`;
    }
    html += `<div class="mes"><p class="mes__nom">${MESES[m0.getMonth()][0].toUpperCase() + MESES[m0.getMonth()].slice(1)} ${m0.getFullYear()}</p><div class="mes__sem"><span>lu</span><span>ma</span><span>mi</span><span>ju</span><span>vi</span><span>sá</span><span>do</span></div><div class="mes__dias">${dias}</div></div>`;
  }
  $('#calMeses').innerHTML = html;
  $('#calPrev').disabled = est.mes === 0;
  $('#calAyuda').textContent = !est.ini ? 'Tocá el día que llegás' : !est.fin ? 'Ahora, el día que te vas' : 'Listo. Podés cambiar tocando otro día.';
}
function pintarTicket() {
  const u = UNIDADES.find(x => x.id === est.tipo);
  const img = $('#tFoto'); if (!img.src.endsWith(FOTO(u.fotos[0]))) img.src = FOTO(u.fotos[0]);
  $('#tNom').textContent = u.nom;
  $('#tIn').textContent = est.ini ? fechaCorta(est.ini) : '—';
  $('#tOut').textContent = est.fin ? fechaCorta(est.fin) : '—';
  const n = est.ini && est.fin ? Math.round((est.fin - est.ini) / 864e5) : 0;
  $('#tCalc').textContent = n ? `${n} ${n === 1 ? 'noche' : 'noches'} × US$ ${u.precio}` : 'Elegí tus noches';
  $('#tSub').textContent = n ? `US$ ${(n * u.precio).toLocaleString('es-UY')}` : '—';
  $('#tTotal').innerHTML = n ? `US$ ${(n * u.precio).toLocaleString('es-UY')} <small>total</small>` : `desde US$ ${u.precio} <small>la noche</small>`;
  $('#tCta').href = n ? `${MOTOR}?checkin=${iso(est.ini)}&checkout=${iso(est.fin)}&currency=usd` : MOTOR;
  const msg = n ? `Hola La Perla Domos, quería consultar por el ${u.nom} del ${fechaLarga(est.ini)} al ${fechaLarga(est.fin)} (${n} ${n === 1 ? 'noche' : 'noches'}).` : `Hola La Perla Domos, quería consultar por el ${u.nom}.`;
  $('#tWa').href = WA + encodeURIComponent(msg);
}

/* ---------- botón fijo de reservar ---------- */
function reservarFijo() {
  const b = $('#reservarFijo');
  const vis = new Set();
  const f = () => b.classList.toggle('on', scrollY > H() * 0.85 && vis.size === 0);
  const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); f(); }, { rootMargin: '0px 0px -12% 0px' });
  io.observe($('#noches')); io.observe($('.pie'));
  if (!esDesk()) io.observe($('#asomate .deck'));
  addEventListener('scroll', f, { passive: true }); f();
  b.addEventListener('click', () => $('#noches').scrollIntoView({ behavior: 'smooth' }));
}

/* ---------- entradas y barra ---------- */
function revelar() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const t = e.target; t.classList.add('visto'); io.unobserve(t); setTimeout(() => t.classList.add('fin'), 1100); } }), { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(n => io.observe(n));
}
function barra() {
  const b = $('#barra');
  const f = () => b.classList.toggle('solida', scrollY > H() - 70);
  addEventListener('scroll', f, { passive: true }); f();
}

let anchoPrevio = innerWidth, dkPrevio = esDesk();
addEventListener('resize', () => {
  escalarPerlas();
  if (dkPrevio !== esDesk()) { dkPrevio = esDesk(); pintarCal(); }
  if (Math.abs(innerWidth - anchoPrevio) < 40 && !esDesk()) return;
  anchoPrevio = innerWidth;
  clearTimeout(window.__rz); window.__rz = setTimeout(() => { heroA(); $('.ha').classList.add('listo'); }, 200);
});
// logo: la intro dibuja sus propios trazos; el resto usa un único símbolo
$$('.intro .trazo').forEach(domos);
(() => {
  const sv = el('svg', { width: 0, height: 0, style: 'position:absolute', 'aria-hidden': 'true' });
  const sym = el('symbol', { id: 'logoDomos', viewBox: '0 0 300 120' }, sv);
  const g = el('g', { class: 'trazo' }, sym); domos(g);
  document.body.prepend(sv);
  $$('.trazo').forEach(t => { if (t.closest('.intro') || t.closest('symbol')) return; const svgp = t.ownerSVGElement; t.remove(); el('use', { href: '#logoDomos' }, svgp); });
})();
heroA(); barra(); reservarFijo();
const resto = () => {
  unidades(); wow(); galeria(); eventos(); cuenta(); visorInit(); revelar(); marcarCargas();
  // adelantar las fotos que se ven primero al bajar, sin competir con la carga inicial
  setTimeout(() => {
    $$('.u .pista .ph:first-child img, .mosaico img, .eventos__foto img').forEach(i => { i.loading = 'eager'; });
    const dk = esDesk();
    setTimeout(() => precargar(GALERIA.slice(1).flatMap(g => g.fotos.map((f, i) => FOTO(f, i === 0 && dk)))), 2500);
  }, 1800);
};
if ('requestIdleCallback' in window) requestIdleCallback(resto, { timeout: 1200 }); else setTimeout(resto, 300);
(() => {
  const dk = esDesk();
  const t0 = performance.now();
  if (!D.classList.contains('con-intro')) { abierto(); return; }
  introRedDibujar();
  const minimo = dk ? 1050 : 900, tope = dk ? 1800 : 1400;
  Promise.race([
    Promise.all([dk ? precargar(['h33', 'h16', 'h40'].map(f => `img/${f}-${devicePixelRatio > 1.3 ? 1600 : 900}.webp`)) : 0, document.fonts ? document.fonts.ready : 0]),
    new Promise(r => setTimeout(r, tope))
  ]).then(() => setTimeout(abrirIntro, Math.max(0, minimo - (performance.now() - t0))));
})();

})();
