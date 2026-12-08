// Banderas del mundo. Los países, dibujos y parecidos están en datos.js (PAISES, NIVELES, SVG, NEAR).
{
const by = Object.fromEntries(PAISES.map(([id, n, w, k]) => [id, { id, n, w, k }]));
const ALL = Object.keys(by);
const LV = [
  { n: 'Fácil', d: 'Banderas famosas', size: 3 },
  { n: 'Medio', d: 'Más países', size: 4 },
  { n: 'Difícil', d: 'También buscás la bandera', size: 4 },
  { n: 'Experto', d: 'Banderas rarísimas', size: 6 },
  { n: 'Leyenda', d: '195 países parecidos y una sola vida', size: 6 }];
const LEG = 4, N = 10, REV = 10, SUBE = 5;
const COL = ['#b93c0a', '#1d4ed8', '#7a2a9c', '#0f6b63'];
const OF = { nl: 'de los Países Bajos', ae: 'de los Emiratos Árabes Unidos', gb: 'del Reino Unido', cf: 'de la República Centroafricana', cz: 'de la República Checa', cg: 'de la República del Congo', cd: 'de la República Democrática del Congo', do: 'de la República Dominicana', va: 'de la Ciudad del Vaticano', mh: 'de las Islas Marshall', sb: 'de las Islas Salomón' };
// Notas para una bandera
const NOTA = { sy: 'Siria cambió su bandera en 2025. La de antes tenía dos estrellas verdes; la de ahora tiene tres estrellas rojas.', np: 'Es la única bandera de un país que no es un rectángulo ni un cuadrado.', bt: 'El animal del medio es un dragón.', cy: 'En el centro está dibujado el mapa de la isla.', lb: 'El árbol del centro es un cedro.', ca: 'La hoja del centro es de arce.', kh: 'El edificio del centro es el templo de Angkor Wat.' };
// Cómo distinguir dos banderas parecidas
const T = {
  'ie-ci': 'Junto al mástil, Irlanda tiene verde y Costa de Marfil tiene naranja.', 'ie-it': 'Irlanda termina en naranja; Italia, en rojo.', 'it-mx': 'México tiene un águila en el centro; Italia no tiene dibujo.',
  'ml-gn': 'Tienen los mismos colores al revés: Malí empieza con verde y Guinea, con rojo.', 'ml-sn': 'Senegal tiene una estrella verde en el medio; Malí no.', 'sn-cm': 'La estrella de Senegal es verde; la de Camerún es amarilla, sobre rojo.',
  'au-nz': 'Las estrellas de Nueva Zelanda son rojas y son cuatro. Las de Australia son blancas y son seis.', 'id-pl': 'Indonesia tiene el rojo arriba; Polonia lo tiene abajo.', 'mc-pl': 'Mónaco tiene el rojo arriba; Polonia lo tiene abajo.', 'id-sg': 'Singapur tiene una luna y cinco estrellas; Indonesia no.', 'mc-sg': 'Singapur tiene una luna y cinco estrellas; Mónaco no.',
  'nl-lu': 'El azul de Luxemburgo es más claro, casi celeste.', 'nl-py': 'Paraguay tiene un escudo en el centro; Países Bajos no.', 'ro-md': 'Moldavia tiene un águila en el centro; Rumania no.', 'ro-ad': 'Andorra tiene un escudo en el centro; Rumania no.', 'td-ad': 'Andorra tiene un escudo en el centro; Chad no.', 'td-md': 'Moldavia tiene un águila en el centro; Chad no.', 'md-ad': 'Moldavia tiene un águila; Andorra, un escudo con cuatro partes.',
  'be-de': 'Las franjas de Bélgica son verticales; las de Alemania, horizontales.', 'co-ec': 'Ecuador tiene un escudo con un cóndor; Colombia no.', 'co-ve': 'Venezuela tiene estrellas en arco; Colombia no.', 'ec-ve': 'Venezuela tiene estrellas en arco; Ecuador, un escudo con un cóndor.',
  'no-is': 'Noruega tiene fondo rojo; Islandia tiene fondo azul.', 'no-dk': 'La cruz de Noruega tiene azul adentro; la de Dinamarca es toda blanca.', 'sk-si': 'El escudo de Eslovenia tiene montañas blancas; el de Eslovaquia, una cruz doble.', 'ru-si': 'Eslovenia tiene un escudo con montañas; Rusia no.', 'ru-sk': 'Eslovaquia tiene un escudo con una cruz doble; Rusia no.',
  'hn-sv': 'Honduras tiene cinco estrellas; El Salvador, un escudo.', 'hn-ni': 'Honduras tiene cinco estrellas; Nicaragua, un escudo.', 'sv-ni': 'El escudo de Nicaragua es un triángulo con un arcoíris, sin ramas de laurel alrededor.', 'gt-ni': 'Las franjas de Guatemala son verticales; las de Nicaragua, horizontales.', 'gt-sv': 'Las franjas de Guatemala son verticales; las de El Salvador, horizontales.',
  'qa-bh': 'Catar es de color granate y tiene más puntas; Baréin es rojo y tiene cinco.', 'us-lr': 'Liberia tiene una sola estrella grande.', 'us-my': 'Malasia tiene una luna y una estrella amarillas.', 'my-lr': 'Malasia tiene una luna y una estrella amarillas; Liberia, una estrella blanca.', 'jo-ps': 'Jordania tiene una estrella blanca en el triángulo; Palestina no.',
  'eg-iq': 'Egipto tiene un águila dorada; Irak, letras verdes.', 'eg-ye': 'Egipto tiene un águila dorada; Yemen no tiene dibujo.', 'iq-ye': 'Irak tiene letras verdes; Yemen no tiene dibujo.', 'sy-iq': 'Siria empieza con verde y tiene tres estrellas rojas; Irak empieza con rojo y tiene letras verdes.',
  'jp-bd': 'Japón tiene fondo blanco; Bangladés, fondo verde.', 'jp-pw': 'Japón tiene un círculo rojo; Palaos, un círculo amarillo sobre celeste.', 'tn-tr': 'En Túnez la luna está dentro de un círculo blanco; en Turquía no.', 'at-lv': 'El rojo de Letonia es más oscuro y su franja blanca es más finita.', 'hu-it': 'Las franjas de Hungría son horizontales; las de Italia, verticales.', 'hu-bg': 'Hungría empieza con rojo; Bulgaria, con blanco.',
  'in-ne': 'India tiene una rueda azul; Níger, un círculo naranja.', 'gh-bo': 'Ghana tiene una estrella negra; Bolivia, un escudo.', 'th-cr': 'La franja ancha del medio es azul en Tailandia y roja en Costa Rica.', 'cl-cz': 'Chile tiene un cuadrado azul con una estrella; República Checa, un triángulo azul.', 'cl-pa': 'Panamá tiene dos estrellas; Chile, una sola.', 'gr-uy': 'Uruguay tiene un sol; Grecia, una cruz blanca.', 'ar-uy': 'En Argentina el sol está en el centro; en Uruguay, en la esquina.', 'ar-hn': 'Argentina tiene un sol; Honduras, cinco estrellas.', 'ch-dk': 'La cruz de Suiza no toca los bordes; la de Dinamarca sí.', 'ch-to': 'La cruz de Suiza es blanca; la de Tonga es roja y está en una esquina.', 'kp-th': 'Corea del Norte tiene una estrella roja; Tailandia no.', 'cn-vn': 'China tiene cinco estrellas; Vietnam, una sola en el centro.', 'ma-vn': 'La estrella de Marruecos es verde; la de Vietnam, amarilla.', 'fi-is': 'Finlandia tiene una cruz azul sobre blanco; Islandia, una cruz roja y blanca sobre azul.', 'ng-ie': 'Nigeria es verde, blanca y verde; Irlanda termina en naranja.', 'om-ae': 'Omán tiene un escudo en la esquina y no tiene negro.', 'kw-ae': 'Kuwait tiene el negro junto al mástil; Emiratos tiene ahí el rojo.'
};
const tip = (a, b) => T[a + '-' + b] || T[b + '-' + a] || '';

const P = { x: 'M18.3 5.700 12 12l6.300 6.300-1.800 1.800L10.200 13.800l-6.300 6.300-1.800-1.800L8.400 12 2.100 5.700 3.900 3.900l6.300 6.300 6.300-6.300z', ok: 'M9 16.200 4.800 12l-2 2L9 20.200 21.200 8l-2-2z', heart: 'M12 21 3.500 12.600a5.600 5.600 0 0 1 8-7.900l.5.6.5-.6a5.600 5.600 0 0 1 8 7.900z', back: 'M15.500 3.500 7 12l8.500 8.500 2-2L11 12l6.500-6.500z', son: 'M3 9v6h4l6 5V4L7 9zm13-1.500v9a5 5 0 0 0 0-9z', mute: 'M3 9v6h4l6 5V4L7 9zm18 .9-1.400-1.400-2.100 2.100-2.100-2.100L14 9.900l2.100 2.100-2.100 2.100 1.400 1.400 2.100-2.100 2.100 2.100 1.400-1.400-2.100-2.100z', say: 'M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 5V17a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 6v2h10V9z' };
const ic = (k, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k]}"/></svg>`;
const stars = (n, big) => `<span class="stars ${big ? 'big' : ''}" role="img" aria-label="${n} de 3 estrellas">${[1, 2, 3].map(i => `<svg class="star ${i <= n ? 'on' : ''}" viewBox="0 0 24 24"><path d="M12 1.800l3.100 6.500 7.100.9-5.200 4.900 1.300 7.100L12 17.700l-6.300 3.500L7 14.100 1.800 9.200l7.100-.9z"/></svg>`).join('')}</span>`;
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const urls = {};
const url = id => urls[id] || (urls[id] = URL.createObjectURL(new Blob([SVG[id]], { type: 'image/svg+xml' })));
const fig = (id, extra = '') => `<figure><img src="${url(id)}" alt="Bandera ${OF[id] || 'de ' + by[id].n}" loading="lazy">${by[id].n}${extra}</figure>`;
const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const put = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

let best = get('banderas-estrellas', []), rec = +get('banderas-record', 0) || 0, mem = get('banderas-memoria', {}) || {};
best = LV.map((_, i) => +(Array.isArray(best) ? best[i] : 0) || 0);
let sound = get('banderas-sonido', true), g = null, ac = null, filtro = 'todas', ask4exit = false;
let setup = get('banderas-competencia', null);
if (!setup || !Array.isArray(setup.pl)) setup = { num: 2, lives: 3, pl: [0, 1, 2, 3].map(() => ({ n: '', lv: 0 })) };

// Repaso espaciado: cada acierto en un día distinto aleja el próximo repaso; un error lo trae a hoy.
const hoy = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
const ESPERA = [0, 1, 3, 7, 21, 45];
const due = () => ALL.filter(i => mem[i] && mem[i].d <= hoy()).sort((a, b) => mem[a].b - mem[b].b || mem[a].d - mem[b].d);
const sabe = i => mem[i] && mem[i].b >= 2;
const learn = (id, ok) => {
  const m = mem[id], h = hoy();
  if (!ok) mem[id] = { b: 0, d: h };
  else if (!m || m.d <= h) { const b = Math.min((m ? m.b : 0) + 1, 5); mem[id] = { b, d: h + ESPERA[b] }; }
  put('banderas-memoria', mem);
};

const hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };
const beep = notes => { if (!sound) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); notes.forEach((f, i) => { const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + i * .12; o.type = 'triangle'; o.frequency.value = f; v.gain.setValueAtTime(.15, t); v.gain.exponentialRampToValueAtTime(.001, t + .25); o.connect(v).connect(ac.destination); o.start(t); o.stop(t + .26); }); } catch (e) {} };
const save = () => put('banderas-partida', g && g.st !== 'end' ? g : null);
const draw = (html, focus = 'h1,h2') => { hush(); app.innerHTML = html; scrollTo(0, 0); app.querySelectorAll('h1,h2').forEach(h => h.tabIndex = -1); app.querySelector(focus)?.focus({ preventScroll: true }); };

const mk = (id, lv, find) => {
  const size = LV[lv].size, pool = lv === LEG ? NEAR[id] : NIVELES[lv].filter(x => x !== id);
  return { id, find, o: mix([id, ...mix(pool).slice(0, size - 1)]) };
};

/* Inicio */
const home = () => {
  g = null; ask4exit = false;
  const saved = get('banderas-partida', null), d = due().length, s = ALL.filter(sabe).length;
  const nextLv = best.findIndex(x => x < 3), lv = nextLv < 0 ? LEG : nextLv;
  const r = Math.min(d, REV);
  const main = saved ? `<button class="go" data-a="resume">Seguir la partida<small>${saved.m === 'multi' ? 'Competencia, ronda ' + (+saved.round || 1) : 'Quedó por la mitad'}</small></button>`
    : d ? `<button class="go" data-a="review">Repasar ${r === 1 ? '1 bandera' : r + ' banderas'}<small>Recordarlas hoy ayuda a no olvidarlas</small></button>`
    : `<button class="go" data-a="solo" data-v="${lv}">Jugar<small>Nivel ${LV[lv].n.toLowerCase()}</small></button>`;
  draw(`<div class="masts" aria-hidden="true">${['uy', 'jp', 'br'].map(i => `<div class="mast"><img src="${url(i)}" alt=""></div>`).join('')}</div>
  <div class="panel" style="display:grid;gap:14px"><h1>Banderas del mundo</h1>${main}<button class="go dark" data-a="setup">Competencia<small>De 2 a 4 jugadores, en este celular</small></button></div>
  <div class="levels">${LV.map((l, i) => i === LEG
    ? `<button class="lv leg" data-a="solo" data-v="4"><span><b>${l.n}</b>${l.d}</span><span>Récord: ${rec}${stars(best[i])}</span></button>`
    : `<button class="lv" data-a="solo" data-v="${i}"><b>${l.n}</b>${l.d}${stars(best[i])}</button>`).join('')}</div>
  <button class="panel" data-a="album" style="text-align:left"><b>Mi álbum: sabés ${s} de ${ALL.length}</b><span class="bar" style="display:block"><i style="width:${s / ALL.length * 100}%"></i></span><span style="font-size:16px">Una bandera cuenta cuando la acertás en dos días distintos.</span></button>`);
};

/* Jugar solo y repasar */
const solo = lv => {
  const ids = mix(lv === LEG ? ALL : NIVELES[lv]).slice(0, lv === LEG ? ALL.length : N);
  g = { m: 'solo', lv, i: 0, n: ids.length, res: [], pick: null, old: rec, st: 'ask', qs: ids.map((id, i) => mk(id, lv, lv > 1 && i % 2 === 1)) }; ask();
};
const review = () => {
  const ids = due().slice(0, REV); if (!ids.length) return home();
  g = { m: 'rev', lv: LEG, i: 0, n: ids.length, res: [], pick: null, st: 'ask', qs: mix(ids).map((id, i) => { const q = mk(id, LEG, i % 2 === 1); q.o = mix([id, ...q.o.filter(x => x !== id).slice(0, 3)]); return q; }) }; ask();
};
const q0 = () => g.m === 'multi' ? g.q : g.qs[g.i];
const hearts = (l, t) => `<span class="hearts" role="img" aria-label="${l} de ${t} vidas">${Array.from({ length: t }, (_, i) => ic('heart', i < l ? '' : 'off')).join('')}</span>`;
const top = () => {
  let mid;
  if (g.m === 'multi') { const p = g.pl[g.ord[g.k]]; mid = `<span class="who" style="--p:${COL[g.ord[g.k]]}">${esc(p.n)}</span><small>${hearts(p.l, g.lives)}</small>`; }
  else if (g.m === 'solo' && g.lv === LEG) mid = `Racha: ${g.res.filter(Boolean).length}<small>Récord: ${rec}</small>`;
  else if (g.i >= g.n) mid = 'Segunda oportunidad<small>Las que fallaste</small>';
  else mid = `${g.i + 1} de ${g.n}<div class="dots" aria-hidden="true">${Array.from({ length: g.n }, (_, i) => `<i class="${i < g.res.length ? (g.res[i] ? 'ok' : 'no') : i === g.i ? 'now' : ''}"></i>`).join('')}</div>`;
  return `<div class="top"><button class="sm" data-a="exit" aria-label="Salir">${ic('back')}</button><div class="mid">${mid}</div>${'speechSynthesis' in window ? `<button class="sm" data-a="say" aria-label="Leer en voz alta">${ic('say')}</button>` : ''}<button class="sm" data-a="sound" aria-label="Sonido" aria-pressed="${sound}">${ic(sound ? 'son' : 'mute')}</button></div>`;
};
const ask = () => {
  save(); const q = q0(), c = by[q.id];
  draw(`${top()}<h2 class="q">${q.find ? `¿Cuál es la bandera ${OF[q.id] || 'de ' + c.n}?` : '¿De qué país es esta bandera?'}</h2>
  ${q.find ? '' : `<div class="pole"><div><img src="${url(q.id)}" alt="Bandera para adivinar"></div></div>`}
  <div class="answers ${q.find || q.o.length > 3 ? 'two' : ''} ${q.o.length === 4 ? 'four' : ''}">${q.o.map((id, i) => `<button class="ans" data-a="ans" data-v="${id}">${q.find ? `<img src="${url(id)}" alt="Opción ${i + 1}">` : by[id].n}</button>`).join('')}</div>`);
  if (g.pick) sheet();
};
const answer = id => {
  if (!g || g.pick) return; hush();
  const q = q0(), ok = id === q.id; g.pick = id;
  if (g.m === 'multi') {
    const p = g.pl[g.ord[g.k]];
    if (ok) p.ok++; else { p.l--; p.miss.push(q.id); if (!p.l) p.out = g.round; }
  } else if (g.i < g.n) {
    g.res.push(ok); learn(q.id, ok);
    if (g.m === 'solo' && g.lv === LEG) { if (ok && g.res.length > rec) { rec = g.res.length; put('banderas-record', rec); } }
    else if (!ok) g.qs.push({ ...q, o: mix(q.o), retry: true });
  }
  save(); beep(ok ? [659, 880] : [300, 240]); ask();
};
const sheet = () => {
  const q = q0(), c = by[q.id], ok = g.pick === q.id, p = g.m === 'multi' ? g.pl[g.ord[g.k]] : null;
  for (const b of app.querySelectorAll('.ans')) { b.disabled = true; if (b.dataset.v === q.id) b.classList.add('good'); else if (b.dataset.v === g.pick) b.classList.add('bad'); }
  const t = ok ? '' : tip(q.id, g.pick);
  const status = p && !ok ? `<p><b>${p.l ? `${esc(p.n)}, te ${p.l === 1 ? 'queda 1 vida' : `quedan ${p.l} vidas`}.` : `${esc(p.n)} se quedó sin vidas.`}</b></p>` : '';
  const last = g.m !== 'multi' && (g.lv === LEG && g.m === 'solo' ? !ok || g.i === g.n - 1 : g.i === g.qs.length - 1);
  app.insertAdjacentHTML('beforeend', `<section class="sheet" aria-live="polite"><div>
  <div class="ver ${ok ? '' : 'x'}">${ic(ok ? 'ok' : 'x')}<span>${ok ? '¡Correcto!' : 'No era esa.'} Es ${c.n}.</span></div>
  ${ok ? '' : `<div class="pair">${fig(q.id, '<small>La correcta</small>')}${fig(g.pick, '<small>La que elegiste</small>')}</div>`}
  ${t ? `<p class="tip"><b>Para no confundirlas:</b> ${t}</p>` : ''}
  <p>Queda en ${c.w}.${c.k ? ` Su capital es ${c.k}.` : ''}${NOTA[q.id] ? ' ' + NOTA[q.id] : ''}</p>${status}
  <button class="go" data-a="next">${last ? 'Ver resultado' : 'Seguir'}</button></div></section>`);
  app.querySelector('.sheet .go').focus({ preventScroll: true });
};
const next = () => {
  const ok = g.pick === q0().id;
  if (g.m === 'multi') { g.pick = null; return step(); }
  if (g.m === 'solo' && g.lv === LEG && !ok) { g.fin = [q0().id, g.pick]; g.pick = null; return end(); }
  g.pick = null; g.i++; g.i < g.qs.length ? ask() : end();
};
const end = () => {
  g.st = 'end'; save();
  const n = g.res.filter(Boolean).length, leg = g.m === 'solo' && g.lv === LEG, miss = leg ? [] : g.qs.slice(0, g.n).filter((_, i) => !g.res[i]).map(q => q.id);
  const s = leg ? (n >= 50 ? 3 : n >= 25 ? 2 : n >= 10 ? 1 : 0) : n >= 9 ? 3 : n >= 6 ? 2 : n >= 3 ? 1 : 0;
  if (g.m === 'solo' && s > best[g.lv]) { best[g.lv] = s; put('banderas-estrellas', best); }
  if (s > 1) beep([523, 659, 784, 1047]);
  const left = due().length, up = g.m === 'solo' && !leg && s > 1;
  const title = g.m === 'rev' ? 'Repaso terminado' : leg ? (n === g.n ? '¡Las acertaste todas!' : n > g.old ? '¡Nuevo récord!' : 'Fin de la racha') : `${n} de ${g.n} banderas`;
  const sub = g.m === 'rev' ? `Recordaste ${n} de ${g.n}. Las que acertaste vuelven más adelante.` : leg ? `${n === 1 ? '1 bandera seguida' : n + ' banderas seguidas'}. Tu récord es ${rec}.` : `Nivel ${LV[g.lv].n.toLowerCase()}`;
  draw(`<div class="panel c" style="display:grid;gap:12px;margin:auto 0"><h1>${title}</h1>${g.m === 'solo' ? stars(s, true) : ''}<p>${sub}</p>
  ${leg ? '<p>1 estrella con 10 seguidas, 2 con 25 y 3 con 50.</p>' : ''}
  ${g.fin ? `<div class="pair">${g.fin.map(i => fig(i)).join('')}</div>${tip(...g.fin) ? `<p class="tip">${tip(...g.fin)}</p>` : ''}` : ''}
  ${miss.length ? `<p>Estas quedaron para repasar:</p><div class="grid">${miss.map(i => fig(i)).join('')}</div>` : ''}
  ${g.m === 'rev' ? (left ? '<button class="go" data-a="review">Repasar más</button>' : '') : up ? `<button class="go" data-a="solo" data-v="${g.lv + 1}">Pasar a ${LV[g.lv + 1].n.toLowerCase()}</button><button class="sm" style="background:#e3eff5" data-a="solo" data-v="${g.lv}">Jugar otra vez</button>` : `<button class="go" data-a="solo" data-v="${g.lv}">Jugar otra vez</button>`}
  <button class="sm" style="background:#e3eff5" data-a="home">Volver al inicio</button></div>`);
};

/* Competencia */
const setupView = focus => draw(`<div class="top"><button class="sm" data-a="home" aria-label="Volver">${ic('back')}</button><h2 class="mid">Competencia</h2><span style="width:48px"></span></div>
  <form class="panel" id="f"><b>¿Cuántos juegan?</b><div class="seg">${[2, 3, 4].map(n => `<button type="button" data-a="num" data-v="${n}" aria-pressed="${setup.num === n}">${n}</button>`).join('')}</div>
  ${setup.pl.slice(0, setup.num).map((p, i) => `<div class="pl" style="--p:${COL[i]}"><label for="n${i}">Nombre<input id="n${i}" data-i="${i}" maxlength="14" autocomplete="off" placeholder="Jugador ${i + 1}" value="${esc(p.n)}"></label><label for="l${i}">Empieza en<select id="l${i}" data-i="${i}">${LV.map((l, j) => `<option value="${j}" ${p.lv === j ? 'selected' : ''}>${l.n}</option>`).join('')}</select></label></div>`).join('')}
  <p style="margin:14px 0 0"><b>Vidas para cada uno</b></p><div class="seg">${[1, 2, 3, 5].map(n => `<button type="button" data-a="lives" data-v="${n}" aria-pressed="${setup.lives === n}">${n}</button>`).join('')}</div></form>
  <div class="panel" style="font-size:16px"><p>Responden una pregunta cada uno y se pasan el celular. Cada error cuesta una vida, y sin vidas quedás afuera. Gana el último que queda.</p><p style="margin-top:6px">Cada ${SUBE} rondas sube el nivel. Para que sea parejo, cada uno puede empezar en un nivel distinto.</p></div>
  <button class="go push" data-a="begin">Empezar</button>`, focus);
const begin = () => {
  put('banderas-competencia', setup);
  g = { m: 'multi', lives: setup.lives, round: 1, k: 0, used: [], pick: null, st: 'pass', msg: '', pl: setup.pl.slice(0, setup.num).map((p, i) => ({ n: p.n.trim() || `Jugador ${i + 1}`, lv: p.lv, l: setup.lives, ok: 0, miss: [], out: 0 })) };
  g.ord = g.pl.map((_, i) => i); pass();
};
const lvOf = p => Math.min(p.lv + Math.floor((g.round - 1) / SUBE), LEG);
const board = () => g.pl.map((p, i) => `<div class="score ${p.l ? '' : 'out'}" style="--p:${COL[i]}"><b>${esc(p.n)}</b>${p.l ? hearts(p.l, g.lives) : '<span>Afuera</span>'}</div>`).join('');
const pass = () => {
  g.st = 'pass'; save(); const i = g.ord[g.k], p = g.pl[i];
  draw(`<div class="top"><button class="sm" data-a="exit" aria-label="Salir">${ic('back')}</button><div class="mid">Ronda ${g.round}</div><span style="width:48px"></span></div>
  ${g.msg ? `<p class="tip c"><b>${g.msg}</b></p>` : ''}
  <div class="turn" style="--p:${COL[i]}"><p>Le toca a</p><h1>${esc(p.n)}</h1><p>Nivel ${LV[lvOf(p)].n.toLowerCase()}</p></div>
  <div class="panel">${board()}</div><button class="go push" data-a="ready">Ver mi pregunta</button>`);
};
const ready = () => {
  const lv = lvOf(g.pl[g.ord[g.k]]), pool = lv === LEG ? ALL : NIVELES[lv];
  let free = pool.filter(x => !g.used.includes(x));
  if (!free.length) { g.used = g.used.filter(x => !pool.includes(x)); free = pool; }
  const id = mix(free)[0]; g.used.push(id);
  g.q = mk(id, lv, lv > 1 && g.round % 2 === 0); g.st = 'ask'; g.msg = ''; ask();
};
// El ganador se decide al cerrar la ronda, así todos responden la misma cantidad de preguntas.
const step = () => {
  g.k++; if (g.k < g.ord.length) return pass();
  const alive = g.ord.filter(i => g.pl[i].l > 0);
  if (alive.length === 1) return win(alive[0]);
  if (!alive.length) { g.ord.forEach(i => { g.pl[i].l = 1; g.pl[i].out = 0; }); g.msg = '¡Desempate! Se quedaron sin vidas en la misma ronda: vuelven con una cada uno.'; }
  else { g.ord = alive; if (g.round % SUBE === 0) g.msg = '¡Sube el nivel!'; }
  g.round++; g.k = 0; pass();
};
const win = w => {
  g.st = 'end'; save(); beep([523, 659, 784, 1047]);
  const order = g.pl.map((p, i) => i).sort((a, b) => (b === w) - (a === w) || g.pl[b].out - g.pl[a].out || g.pl[b].ok - g.pl[a].ok);
  const miss = [...new Set(g.pl.flatMap(p => p.miss))];
  draw(`<div class="turn" style="--p:${COL[w]}"><p>Ganó</p><h1>${esc(g.pl[w].n)}</h1><p>${g.round === 1 ? 'en 1 ronda' : `en ${g.round} rondas`}</p></div>
  <div class="panel">${order.map(i => { const p = g.pl[i]; return `<div class="score" style="--p:${COL[i]}"><b>${esc(p.n)}</b><span>${p.ok === 1 ? '1 acierto' : p.ok + ' aciertos'}</span>${p.out ? `<small>Quedó afuera en la ronda ${p.out}</small>` : ''}</div>`; }).join('')}</div>
  ${miss.length ? `<div class="panel"><b>Para mirar entre todos</b><div class="grid" style="margin-top:10px">${miss.map(i => fig(i)).join('')}</div></div>` : ''}
  <button class="go" data-a="begin">Revancha</button><button class="sm" data-a="setup">Cambiar jugadores</button><button class="sm" data-a="home">Volver al inicio</button>`);
};

/* Álbum */
const album = () => {
  const h = hoy(), F = { todas: ['Todas', () => true], repasar: ['Para repasar', i => mem[i] && mem[i].d <= h], practica: ['En práctica', i => mem[i] && !sabe(i)], se: ['Las sé', sabe] };
  const ids = ALL.filter(F[filtro][1]).sort((a, b) => by[a].n.localeCompare(by[b].n, 'es'));
  const st = i => !mem[i] ? 'Sin jugar' : mem[i].d <= h ? 'Para repasar' : sabe(i) ? '✓ La sabés' : 'En práctica';
  draw(`<div class="top"><button class="sm" data-a="home" aria-label="Volver">${ic('back')}</button><h2 class="mid">Mi álbum</h2><span style="width:48px"></span></div>
  <div class="chips">${Object.entries(F).map(([k, [n, f]]) => `<button class="sm" data-a="filtro" data-v="${k}" aria-pressed="${filtro === k}">${n} ${ALL.filter(f).length}</button>`).join('')}</div>
  ${due().length ? '<button class="go" data-a="review">Repasar ahora</button>' : ''}
  <div class="panel">${ids.length ? `<div class="grid">${ids.map(i => fig(i, `<small>${st(i)}</small>`)).join('')}</div>` : '<p class="c">Todavía no hay banderas acá. Jugá un nivel y se va llenando.</p>'}</div>`);
};

const exit = () => {
  if (app.querySelector('.sheet.out')) return;
  app.insertAdjacentHTML('beforeend', `<section class="sheet out" role="dialog" aria-label="Salir de la partida" style="z-index:9"><div><h2>¿Salir de la partida?</h2><p>Queda guardada en este dispositivo y podés seguirla después.</p><button class="go" data-a="stay">Seguir jugando</button><button class="sm" style="background:#e3eff5" data-a="home">Guardar y salir</button></div></section>`);
  app.querySelector('.out .go').focus();
};
const say = () => { hush(); const q = q0(); const u = new SpeechSynthesisUtterance(app.querySelector('.q').textContent + (q.find ? '' : ' ' + q.o.map(x => by[x].n).join(', ') + '.')); u.lang = 'es-UY'; const v = speechSynthesis.getVoices().find(v => v.lang.startsWith('es')); if (v) u.voice = v; u.rate = .9; speechSynthesis.speak(u); };
const load = s => { g = s; if (g.st === 'pass') pass(); else ask(); };
const valid = s => s && ['solo', 'rev', 'multi'].includes(s.m) && s.st !== 'end' && (s.m === 'multi' ? Array.isArray(s.pl) && (s.st === 'pass' || s.q) : Array.isArray(s.qs) && s.qs[s.i]);
const A = {
  home, album, setup: () => setupView(), begin, ready, next, exit, say, review,
  solo: v => solo(+v), ans: answer, resume: () => { const s = get('banderas-partida', null); if (valid(s)) load(s); else { put('banderas-partida', null); home(); } },
  stay: () => { app.querySelector('.out').remove(); app.querySelector('.go,.ans').focus(); },
  sound: () => { sound = !sound; put('banderas-sonido', sound); const b = app.querySelector('[data-a=sound]'); b.innerHTML = ic(sound ? 'son' : 'mute'); b.setAttribute('aria-pressed', sound); },
  num: v => { setup.num = +v; setupView(`[data-a=num][data-v="${v}"]`); }, lives: v => { setup.lives = +v; setupView(`[data-a=lives][data-v="${v}"]`); },
  filtro: v => { filtro = v; album(); }
};
app.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b.dataset.v); });
app.addEventListener('input', e => { const i = e.target.dataset.i; if (i === undefined) return; if (e.target.tagName === 'SELECT') setup.pl[i].lv = +e.target.value; else setup.pl[i].n = e.target.value; });
app.addEventListener('submit', e => e.preventDefault());
addEventListener('keydown', e => { if (e.target.matches?.('input,select') || app.querySelector('.sheet')) return; const b = app.querySelectorAll('.ans')[+e.key - 1]; if (b) answer(b.dataset.v); });

window.claude?.hot?.snapshot?.(() => ({ partida: g && g.st !== 'end' ? g : null }));
const boot = s => valid(s?.partida) ? load(s.partida) : home();
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot({});
// Sin conexión: solo en la versión publicada en GitHub Pages.
if ('serviceWorker' in navigator && location.hostname.endsWith('.github.io')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
