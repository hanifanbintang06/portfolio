// Bahasa mengikuti perangkat pengunjung: Indonesia -> id, selain itu -> en. ?lang=id / ?lang=en untuk mencoba
const asked = new URLSearchParams(location.search).get("lang");
const LANG = ["id", "en"].includes(asked) ? asked : /^(id|in)\b/i.test(navigator.language || "") ? "id" : "en";
const pick = v => Array.isArray(v) ? v.map(pick) : v && typeof v === "object" ? ("id" in v && "en" in v ? v[LANG] : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x)]))) : v;
const C = pick(window.CONTENT), $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };

/* ---------- gambar contoh: medan cahaya yang di-dither jadi hitam putih ---------- */
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j);
  return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
const ART = {
  flower(x, y) {
    let l = .08 + .1 * noise(x * 3 + 5, y * 3);
    const stem = Math.abs(x - .1 * Math.sin(y * 2)) < .025 && y > 0; if (stem) l = .5;
    y += .15; const r = Math.hypot(x, y), a = Math.atan2(y, x);
    for (let k = 0; k < 5; k++) {
      const R = .82 - k * .15, p = Math.abs(Math.cos(a * 3 + k * .9)), edge = R * (.62 + .38 * Math.pow(p, .5));
      if (r < edge) l = .22 + .75 * Math.pow(r / edge, 1.6) * (.55 + .45 * p);
    }
    return l;
  },
  ripple(x, y) {
    const a = Math.hypot(x + .5, y + .55), b = Math.hypot(x - .55, y - .4);
    return .48 + .3 * Math.sin(a * 24) + .26 * Math.sin(b * 19) - .15 * y;
  },
  vase(x, y) {
    let l = .78 - .3 * smooth(-1, 1, x) ; if (y > .55) l = .42 + .2 * x;
    if (y > .55 && Math.hypot((x - .4) / .6, (y - .72) / .09) < 1) l = .1;
    const w = y > -.25 && y < .72 ? .13 + .3 * Math.pow(Math.sin(clamp((y + .25) / 1.02) * Math.PI), 1.3) + (y < -.17 ? .05 : 0) : 0;
    if (Math.abs(x) < w) { const n = x / w; l = .06 + .75 * Math.pow(clamp(1 - Math.abs(n + .45)), 1.7); }
    for (const [dx, top] of [[-.4, -.72], [.02, -.9], [.38, -.62]]) {
      const t = clamp((y + .25) / (top + .25)); if (y < -.25 && y > top && Math.abs(x - dx * t * t) < .015) l = .1;
      const r = Math.hypot(x - dx, y - top), a = Math.atan2(y - top, x - dx);
      if (r < .13 + .05 * Math.cos(a * 6)) l = r < .05 ? .9 : .12 + r;
    }
    return l;
  },
  moon(x, y) {
    const r = Math.hypot(x, y) / .74; if (r > 1) return hash(Math.round(x * 60), Math.round(y * 60)) > .994 ? 1 : .03 + .1 * Math.exp(-(r - 1) * 5);
    const z = Math.sqrt(1 - r * r), light = clamp(x * -.75 + y * -.45 + z * .72);
    return light * (.6 + .65 * noise(x * 5 + 9, y * 5 + 3)) + .02;
  },
  arch(x, y) {
    let l = .9;
    for (let k = 0; k < 6; k++) {
      const s = 1.05 - k * .17, cx = .1 * k * .4, cy = .1 - k * .03, dx = Math.abs(x - cx);
      const inside = y > cy ? dx < s * .8 : Math.hypot(dx / .8, (y - cy)) < s;
      if (inside) l = k % 2 ? .75 - k * .06 + x * .25 : .2 + k * .05 + x * .2;
    }
    if (y > .72) l = .5 - x * .25 + .3 * (Math.abs((x / (y - .3)) * 4 % 1) < .08);
    return l;
  },
  cloth(x, y) {
    const w = noise(x * 1.6 + 4, y * 1.6) * 5 + x * 4 + y * 2.2, v = Math.sin(w * 1.7) * .5 + .5;
    return .05 + .9 * Math.pow(v, 1.5) + .1 * noise(x * 7, y * 7) - .05;
  },
  eye(x, y) {
    const lid = .62 * Math.pow(clamp(1 - (x / 1.12) ** 2), .8), low = .5 * clamp(1 - (x / 1.12) ** 2), r = Math.hypot(x, y + .04), a = Math.atan2(y + .04, x);
    if (y < -lid || y > low) {
      const d = y < 0 ? -lid - y : y - low;
      if (d < .05) return .04;
      if (y < 0 && d < .3 && Math.abs(x) < 1.1 && Math.sin((x + x * d * -.6) * 34) > .72) return .06;
      return .8 - .35 * Math.exp(-d * 4) - .1 * Math.abs(x);
    }
    if (Math.hypot(x + .14, y + .2) < .08) return 1;
    if (r < .19) return .02;
    if (r < .46) return r > .42 ? .06 : .3 + .35 * noise(a * 9 + 40, r * 4) + .3 * (r - .19);
    return .97 - .3 * Math.abs(x) - .5 * smooth(.22, 0, y + lid);
  },
  hills(x, y) {
    let l = .92 - .3 * smooth(.2, -1, y);
    if (Math.hypot(x - .55, y + .42) < .26) l = .08 + .5 * smooth(-.7, -.15, y);
    for (let k = 0; k < 6; k++) {
      const top = -.25 + k * .22 + .2 * Math.sin(x * (1.5 + k * .35) + k * 2.1) + .09 * (noise(x * 3 + k * 7, k) - .5);
      if (y > top) l = clamp(.12 + (y - top) * 1.7 + .05 * k, 0, .9);
    }
    return l;
  },
  portrait(x, y) {
    let l = .8 - .35 * Math.hypot(x, y * .7);
    const sh = y > .42 && Math.abs(x) < .25 + .75 * Math.sqrt(clamp((y - .42) / .5)); if (sh) l = .07 + .12 * smooth(.2, -.8, x);
    if (Math.abs(x) < .15 && y > .15 && y < .6) l = .42 - x;
    const hair = Math.hypot(x / .47, (y + .3) / .53); if (hair < 1) l = .05 + .16 * (Math.sin(x * 50 + y * 9) > .8);
    const face = Math.hypot(x / .32, (y + .13) / .41); if (face < 1 && y > -.34 + .12 * Math.sin(x * 5 + 1)) l = .86 - .55 * smooth(-.15, .32, x) - .25 * smooth(.1, .3, y);
    return l;
  }
};
function art(name, w, h) {
  const c = el("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"), im = g.createImageData(w, h), f = new Float32Array(w * h), m = Math.min(w, h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) f[j * w + i] = clamp(ART[name]((2 * i - w) / m, (2 * j - h) / m));
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i, on = f[k] > .5, e = f[k] - on, o = k * 4;
    if (i + 1 < w) f[k + 1] += e * 7 / 16;
    if (j + 1 < h) { if (i) f[k + w - 1] += e * 3 / 16; f[k + w] += e * 5 / 16; if (i + 1 < w) f[k + w + 1] += e / 16; }
    im.data.set(on ? [232, 228, 217, 255] : [28, 27, 25, 255], o);
  }
  g.putImageData(im, 0, 0); return c;
}
function fillPic(box, src, name, w, h, alt) {
  if (src) { const i = el("img"); i.decoding = "async"; i.src = src; i.alt = alt; box.append(i); }
  else { const c = art(name, w, h); c.setAttribute("aria-hidden", "true"); box.append(c); }
}

/* ---------- huruf tempel ala patch varsity ---------- */
// [isi, garis tepi, pinggir luar, font, miring, naik-turun]
const PATCH = [
  ["#d9ac3c", "#a9552f", "#fbf7ee", "Alfa Slab One", -4, 2],
  ["#bcc6d4", "#24344a", "#f7f5ee", "Graduate", 3, -3],
  ["#182636", "#182636", "#d9dcdb", "Alfa Slab One", -2, 3],
  ["#4f86a8", "#f4f1e8", "#4f86a8", "Graduate", 5, -2],
  ["#742329", "#742329", "#efe2d3", "Graduate", -3, 1],
  ["#748a72", "#46352c", "#f4f0e6", "Alfa Slab One", 4, -3],
  ["#b5603a", "#742329", "#fbf3ec", "Graduate", -3, 3],
  ["#1f3449", "#c9d6df", "#1f3449", "Graduate", 3, -2],
  ["#cf9a2e", "#1f3449", "#fbf7ee", "Alfa Slab One", -5, 2]
];
function patchTitle(box) {
  const g = el("canvas").getContext("2d"), S = 100, Y = 1.18, GAP = 17, ROW = 116;
  let k = +box.dataset.from || 0, w = 0;
  const rows = box.dataset.patch.split(" ").map(word => {
    let x = 0;
    const ls = [...word].map(ch => {
      const p = PATCH[k++ % PATCH.length]; g.font = `${S}px "${p[3]}"`;
      const m = g.measureText(ch), l = m.actualBoundingBoxLeft, r = m.actualBoundingBoxRight;
      const o = { ch, p, x: x + l, mid: (r - l) / 2 }; x += l + r + GAP; return o;
    });
    w = Math.max(w, x - GAP); return { ls, w: x - GAP };
  });
  const body = rows.map((row, j) => row.ls.map(({ ch, p: [fill, line, rim, font, rot, dy], x, mid }) => {
    // font-weight 400 wajib: judul (h1/h2) tebal bawaan membuat garis huruf, dan jahitannya, jadi dobel
    const t = (a) => `<text font-weight="400" font-family="'${font}',Rockwell,serif" font-size="${S}" ${a}>${ch}</text>`;
    return `<g class="patch" transform="translate(${x + (w - row.w) / 2} ${j * ROW + 86 + dy}) rotate(${rot} ${mid} -40) scale(1 ${Y})">
      ${t(`fill="${rim}" stroke="${rim}" stroke-width="18"`)}${t(`fill="${line}" stroke="${line}" stroke-width="12"`)}${t(`fill="${fill}" stroke="${fill}" stroke-width="5.500"`)}
      ${t('fill="url(#twill)"')}${t(`fill="none" stroke="${rim}" stroke-opacity=".85" stroke-width="1.100" stroke-dasharray="4 2.800"`)}</g>`;
  }).join("")).join("");
  box.innerHTML = `<svg viewBox="-14 -14 ${w + 28} ${rows.length * ROW + 14}" aria-hidden="true" stroke-linejoin="round"><defs><pattern id="twill" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 .7H3" stroke="#fff" stroke-opacity=".2" stroke-width=".9"/><path d="M0 2.200H3" stroke="#000" stroke-opacity=".13" stroke-width=".9"/></pattern></defs>${body}</svg>`;
}

/* ---------- ornamen ---------- */
const ringOf = (n, f) => Array.from({ length: n }, (_, i) => f(i * 360 / n, i)).join("");
// Badge bordir berbentuk balon chat, tulisannya mendatar
function badge(text) {
  const shape = "M30 6H122Q146 6 146 30V54Q146 78 122 78H34Q24 94 7 97Q15 84 10 70Q6 64 6 54V30Q6 6 30 6Z";
  const label = a => `<text transform="translate(76.5 43)" text-anchor="middle" dominant-baseline="central" font-family="Helvetica Neue,Helvetica,Arial,sans-serif" font-weight="500" font-size="${text.length > 5 ? 43 : 48}" letter-spacing="1" ${a}>${text}</text>`;
  return `<svg viewBox="0 0 152 102" aria-hidden="true"><defs>
    <pattern id="satin" width="5" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><path d="M0 .6H3.600" stroke="#8fd0ff" stroke-opacity=".5" stroke-width=".8"/><path d="M2 1.800H5" stroke="#0b3f78" stroke-opacity=".4" stroke-width=".8"/></pattern>
    <pattern id="thread" width="2" height="2" patternUnits="userSpaceOnUse"><path d="M0 .5H2" stroke="#8a99ab" stroke-opacity=".5" stroke-width=".6"/></pattern></defs>
    <path d="${shape}" fill="#2b83cf" stroke="#1c64a8" stroke-width="8" stroke-linejoin="round"/>
    <path d="${shape}" fill="url(#satin)"/>
    <path d="${shape}" fill="none" stroke="#4c9fe3" stroke-width="7" stroke-dasharray="1.3 1.100"/>
    ${label('fill="#123f70" fill-opacity=".45" dx="1.500" dy="1.500"')}${label('fill="#fdfdfb"')}${label('fill="url(#thread)"')}</svg>`;
}
// Tambalan profesi, segaya huruf PORTFOLIO: kain twill, garis tepi, jahitan; kata terakhir masuk ke pita
function sticker(role) {
  const words = role.toUpperCase().split(" "), last = words.length > 1 ? words.pop() : "", main = words.join(" ");
  const n = 18, R = 88, r = R * Math.sin(Math.PI / n) * 1.04, at = (i, q = R) => [q * Math.sin(i * 2 * Math.PI / n), -q * Math.cos(i * 2 * Math.PI / n)].map(v => v.toFixed(1));
  const lace = `M${at(0)}` + Array.from({ length: n }, (_, i) => `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${at(i + 1)}`).join("") + "Z";
  const pita = 'x="-110" y="12" width="220" height="54" rx="9"', star = "M0-73L5.300-60.300L19-59.200L8.600-50.200L11.800-36.800L0-44L-11.800-36.800L-8.600-50.200L-19-59.200L-5.300-60.300Z";
  const word = (t, font, size, y, w, fill, line) => {
    const x = a => `<text x="0" y="${y}" text-anchor="middle" font-family="'${font}',Rockwell,serif" font-size="${size}" textLength="${w}" lengthAdjust="spacingAndGlyphs" ${a}>${t}</text>`;
    return (line ? x(`fill="${line}" stroke="${line}" stroke-width="6.500"`) : "") + x(`fill="${fill}" stroke="${fill}" stroke-width="${line ? 1.8 : 1.1}"`) + (line ? x('fill="url(#twill2)"') : "");
  };
  return `<svg viewBox="-120 -112 240 224" aria-hidden="true" stroke-linejoin="round"><defs><pattern id="twill2" width="3.400" height="3.400" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 .8H3.400" stroke="#fff" stroke-opacity=".2" stroke-width="1"/><path d="M0 2.500H3.400" stroke="#000" stroke-opacity=".13" stroke-width="1"/></pattern></defs>
    <path d="${lace}" fill="#fbf7ee" stroke="#fbf7ee" stroke-width="15"/><rect ${pita} fill="#fbf7ee" stroke="#fbf7ee" stroke-width="13"/>
    <path d="${lace}" fill="#b5603a" stroke="#742329" stroke-width="6"/><path d="${lace}" fill="url(#twill2)"/>
    <circle r="80" fill="none" stroke="#fbf3ec" stroke-width="1.800" stroke-dasharray="6 4"/>
    <g transform="translate(0 -17.500) scale(.76)"><path d="${star}" fill="#e0b444" stroke="#1f3449" stroke-width="4"/><path d="${star}" fill="url(#twill2)"/></g>
    ${word(main, "Graduate", 46, 1, Math.min(128, main.length * 27), "#fbf7ee", "#1f3449")}
    <rect ${pita} fill="#1f3449"/><rect ${pita} fill="url(#twill2)"/><rect x="-105" y="17" width="210" height="44" rx="6" fill="none" stroke="#9fb4c4" stroke-width="1.500" stroke-dasharray="6 4"/>
    ${word(last, "Graduate", 33, 50, Math.min(182, last.length * 22.8), "#fff4cf")}</svg>`;
}
const CLIP = `<svg viewBox="0 0 26 74" aria-hidden="true"><path d="M7 20V56a6 6 0 0 0 12 0V12A8.500 8.500 0 0 0 2 12V60a11 11 0 0 0 22 0V22" fill="none" stroke="#4e4a44" stroke-width="2.6" stroke-linecap="round"/><path d="M7 20V56a6 6 0 0 0 12 0V12A8.500 8.500 0 0 0 2 12V60a11 11 0 0 0 22 0V22" transform="translate(-.5 -.5)" fill="none" stroke="#d9d5cb" stroke-width="1.1" stroke-linecap="round"/></svg>`;
// Klip yang menjepit tepi kertas: lengkung atas menonjol di luar kertas,
// kawat bagian dalam ada di depan foto, kawat luar tersembunyi di belakang kertas (di bawah garis `edge`)
const gripClip = edge => {
  const front = "M7 24V56a6 6 0 0 0 12 0V12A8.5 8.5 0 0 0 2 12";
  const wire = d => `<path d="${d}" stroke="#45413b" stroke-width="3.3"/><path d="${d}" stroke="#a7a298" stroke-width="2.2"/><path d="${d}" transform="translate(-.4 -.4)" stroke="#f3f0e8" stroke-width=".9"/>`;
  return `<svg viewBox="0 0 26 74" aria-hidden="true" fill="none"><path d="M7 26V56a6 6 0 0 0 12 0V${edge + 1}" transform="translate(1.6 1.8)" stroke="#2a2015" stroke-opacity=".4" stroke-width="3.6"/>${wire(`M2 12V${edge}`)}${wire(front).replaceAll("<path", '<path stroke-linecap="round"')}</svg>`;
};
const TAB = `<svg viewBox="0 0 300 52" preserveAspectRatio="none" aria-hidden="true"><path d="M0 52C18 52 20 42 25 24C30 6 34 0 50 0H250C266 0 270 6 275 24C280 42 282 52 300 52Z"/><path class="edge" d="M0 52C18 52 20 42 25 24C30 6 34 0 50 0H250C266 0 270 6 275 24C280 42 282 52 300 52"/></svg>`;

/* ---------- isi halaman ---------- */
document.documentElement.lang = LANG;
$$("[data-ui]").forEach(e => e.textContent = C.ui[e.dataset.ui]);
$$("[data-ui-label]").forEach(e => e.setAttribute("aria-label", C.ui[e.dataset.uiLabel]));
$$("[data-ui-patch]").forEach(e => { const t = e.dataset.uiPatch.split(" ").map(k => C.ui[k]).join(" "); e.dataset.patch = t; e.setAttribute("aria-label", t); });
const T = { name: C.name, handle: C.handle, email: C.email };
$("#copyright").textContent = `© ${C.year} ${C.name}`;
$$("[data-t]").forEach(e => e.textContent = T[e.dataset.t]);
document.title = `${C.name}, Portfolio ${C.year}`;
$$("[data-portrait]").forEach(b => fillPic(b, C[b.dataset.portrait], "portrait", 78, 104, C.name));
$$(".clip").forEach(e => e.innerHTML = e.closest(".photo,.polaroid") ? gripClip(18) : CLIP);
$$(".tab").forEach(t => { const s = el("span", "", t.textContent); t.innerHTML = TAB; t.append(s); });
{ const b = $("[data-badge]"); b.innerHTML = badge(C.ui.badge); b.setAttribute("role", "img"); b.setAttribute("aria-label", C.ui.badge); }
{ const b = $("[data-sticker]"); b.innerHTML = sticker(C.role); b.setAttribute("role", "img"); b.setAttribute("aria-label", C.role); }
$("[data-bio]").append(...C.bio.map(p => el("p", "", p)));
$("[data-cols]").append(...C.details.map(b => {
  const d = el("div"); d.append(el("h3", "", b.head));
  if (b.list) { const u = el("ul"); u.append(...b.list.map(t => el("li", "", t))); d.append(u); }
  (b.items || []).forEach(([a, n, y, points]) => {
    const l = el("dl"), place = el("dd", "", points ? "" : n);
    if (points) { const t = el("button", "more", n); t.setAttribute("aria-haspopup", "dialog"); t.onclick = () => openNote({ label: b.head, title: n, points }); place.append(t); }
    l.append(el("dt", "", a), place, el("dd", "", y)); d.append(l);
  });
  return d;
}));
const ICON = {
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.500 7L12 13L20.500 7"/>',
  instagram: '<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7V7.010"/>',
  linkedin: '<rect x="3.500" y="3.500" width="17" height="17" rx="3"/><path d="M8 11V16.500M8 7.700V7.710M12 16.500V11M12 13.500C12 10.300 16.500 10.300 16.500 13.500V16.500"/>',
  dribbble: '<circle cx="12" cy="12" r="9"/><path d="M8.500 3.700C12 8 14.500 13 15.800 20.200M3.200 10.500C9 10.700 15 9.700 18.500 5.800M5.700 18.500C8.500 13.500 14 11.500 21 12.700"/>'
};
$("[data-contact]").append(...[["email", "Email", "mailto:" + C.email], ["instagram", "Instagram", C.contact.instagram], ["linkedin", "LinkedIn", C.contact.linkedin], ["dribbble", "Dribbble", C.contact.dribbble]].filter(c => c[2]).map(([key, label, href]) => {
  const li = el("li"), a = el("a"); a.href = href;
  if (key !== "email") { a.target = "_blank"; a.rel = "noopener"; }
  a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[key]}</svg>`; a.append(el("span", "", label)); li.append(a); return li;
}));
$("[data-namecard]").append(el("span", "", C.ui.hello), el("b", "", C.name), el("span", "", C.role), el("span", "", C.city));

$(".prints").append(...C.projects.slice(0, 8).map(p => {
  const w = el("div", "it print"), b = el("button", "shot"), pic = el("span", "pic"), cap = el("span", "cap");
  if (p.latest) b.append(el("span", "newtag", C.ui.latest));
  fillPic(pic, p.image && p.image.replace("karya/", "karya/kecil/"), p.art, 128, 96, p.title);
  const thumb = $("img", pic); if (thumb) thumb.onerror = () => { thumb.onerror = null; thumb.src = p.image; }; // belum ada versi kecilnya: pakai foto aslinya
  cap.append(el("b", "", p.title), el("span", "", p.type)); b.append(pic, cap);
  b.setAttribute("aria-haspopup", "dialog"); b.onclick = () => openViewer(p);
  w.append(b, el("i", "tape")); return w;
}));

/* HP bisa menghentikan animasi di tengah jalan (pindah aplikasi, hemat baterai, layar mati).
   Jadi jangan menunggu animasi selamanya: lewat batas waktu, atau saat halaman disembunyikan, langsung diselesaikan */
const done = (runs, ms) => new Promise(ok => {
  const end = () => { clearTimeout(timer); document.removeEventListener("visibilitychange", end); runs.forEach(r => r.cancel()); ok(); };
  const timer = setTimeout(end, ms + 350);
  document.addEventListener("visibilitychange", end);
  Promise.allSettled(runs.map(r => r.finished)).then(end);
});

/* ---------- pop up karya: map naik dari bawah layar ---------- */
const viewer = $(".viewer"), map = $(".map"), veil = $(".veil");
let closing = false;
$(".maptab").insertAdjacentHTML("afterbegin", TAB);
// Nama karya selalu satu baris: kalau terlalu panjang, hurufnya mengecil sampai muat
function fitTitle() {
  const h = $("#v-title"); h.style.fontSize = "";
  if (h.scrollWidth > h.clientWidth) h.style.fontSize = `${Math.floor(parseFloat(getComputedStyle(h).fontSize) * h.clientWidth / h.scrollWidth * .99)}px`;
}
addEventListener("resize", () => viewer.open && fitTitle());
function openViewer(p) {
  if (viewer.open) return;
  let loadFull = () => {}; // gambar panjang baru dimuat setelah pop up berhenti bergerak
  $("#v-title").textContent = p.title; $("#v-tab").textContent = p.title;
  $("#v-meta").textContent = [p.type, p.year].filter(Boolean).join(", "); $("#v-text").textContent = p.text;
  $("#v-pic").replaceChildren(); fillPic($("#v-pic"), p.image, p.art, 240, 180, p.title);
  $("#v-link").hidden = !p.link; if (p.link) $("#v-link").href = p.link;
  $("#v-site").hidden = !p.site; if (p.site) $("#v-site").href = p.site;
  const design = ["purpose", "approach"].filter(k => p[k]);
  $("#v-design").hidden = !design.length;
  $("#v-design").replaceChildren(...design.map(k => { const s = el("section"); s.append(el("h3", "", C.ui[k]), el("p", "", p[k])); return s; }));
  $("#v-full").hidden = !p.full; $("#v-fullpic").replaceChildren();
  if (p.full) { const i = el("img"); i.alt = `${C.ui.full}: ${p.title}`; i.decoding = "async"; loadFull = () => { i.src = p.full; };
    const wrap = el("div", "spots"); wrap.append(i); $("#v-fullpic").append(wrap);
    // Titik baru dipasang setelah gambar termuat, supaya posisinya langsung tepat
    i.onload = () => wrap.append(...(p.points || []).map(d => {
      const b = el("button", "spot"); b.style.left = d.x + "%"; b.style.top = d.y + "%";
      b.setAttribute("aria-label", `${C.ui.decision}: ${d.title}`); b.setAttribute("aria-haspopup", "dialog");
      b.onclick = () => openNote({ label: C.ui.decision, title: d.title, text: d.text, images: d.images });
      return b;
    }));
  }
  viewer.showModal(); $(".mapbody").scrollTop = 0; fitTitle();
  const still = () => { if (viewer.open && !closing) { viewer.classList.add("still"); loadFull(); } };
  if (reduce.matches) return still();
  done([veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease-out" }),
  map.animate([{ transform: "translateY(105%) rotate(2.5deg)" }, { transform: "none" }], { duration: 700, easing: "cubic-bezier(.2,.85,.25,1)" })], 700).then(still);
}
// Pop up kertas untuk keputusan desain dan pengalaman kerja, ditutup lewat X, Esc, atau area di luar kertas
const decision = $(".decision");
function openNote({ label, title, text = "", points = [], images = [] }) {
  $("#d-label").textContent = label; $("#d-title").textContent = title; $("#d-text").textContent = text;
  $("#d-points").replaceChildren(...points.map(t => el("li", "", t)));
  $("#d-pics").replaceChildren(...images.map((src, n) => { const m = el("img"); m.src = src; m.alt = `${title} ${n + 1}`; return m; }));
  decision.showModal(); decision.scrollTop = $("#d-pics").scrollLeft = 0;
}
$(".close", decision).onclick = $(".goback", decision).onclick = () => decision.close();
decision.onclick = e => { if (e.target === decision) decision.close(); };
// Cadangan untuk browser lama tanpa overflow:clip
viewer.addEventListener("scroll", () => { viewer.scrollTop = 0; });
async function closeViewer() {
  if (!viewer.open || closing) return;
  closing = true; viewer.classList.remove("still");
  if (!reduce.matches) {
    const o = { duration: 420, easing: "cubic-bezier(.5,0,.8,.4)", fill: "forwards" };
    const runs = [veil.animate([{ opacity: 1 }, { opacity: 0 }], { ...o, easing: "ease-in" }), map.animate([{ transform: "none" }, { transform: "translateY(105%) rotate(-1.5deg)" }], o)];
    await done(runs, 420);
  }
  viewer.close();
  $("#v-fullpic").replaceChildren(); // gambar panjang dilepas supaya memori HP lega
  closing = false;
}
$(".close").onclick = $(".goback", viewer).onclick = veil.onclick = closeViewer;
// Satu kali Esc hanya menutup pop up paling depan
let escNote = false;
decision.addEventListener("cancel", () => { escNote = true; setTimeout(() => { escNote = false; }, 100); });
viewer.addEventListener("cancel", e => { e.preventDefault(); if (!escNote && !decision.open) closeViewer(); });
Promise.allSettled([document.fonts.load('40px "Alfa Slab One"'), document.fonts.load('40px "Graduate"')]).then(() => $$("[data-patch]").forEach(patchTitle));

/* ---------- tumpukan folder ---------- */
const camera = $(".camera"), tilt = $(".tilt");
let order = ["home", "profil", "portfolio"], busy = false;
// Selama animasi semua tab terkunci: klik, keyboard, dan perubahan alamat diabaikan
function lock(on) {
  busy = on; document.documentElement.classList.toggle("busy", on);
  $$(".tab").forEach(t => t.setAttribute("aria-disabled", on));
}
// Di HP tab ada di kanan, jadi folder belakang mengintip di kanan, bukan di atas (syaratnya sama dengan di style.css)
const phone = matchMedia("(max-aspect-ratio:7/10),(max-width:820px) and (max-aspect-ratio:11/10)");
const peek = i => phone.matches ? [1.5 * i, 0] : [0, -2.7 * i]; // [x, y]
const slot = i => `translate3d(${peek(i).map(v => v + "rem")},${-5 * i}rem) rotateX(0deg) rotateZ(${[0, -.5, .45][i]}deg)`;
function settle() {
  order.forEach((id, i) => {
    const s = document.getElementById(id); s.style.transform = slot(i);
    $(".body", s).inert = i > 0; s.classList.toggle("front", !i);
    const t = $(".tab", s); i ? t.removeAttribute("aria-current") : t.setAttribute("aria-current", "page");
  });
}
async function go(id) {
  if (busy) { history.replaceState(null, "", "#" + order[0]); return; }
  if (order[0] === id) return;
  const before = order, from = before.indexOf(id);
  order = [id, ...before.filter(o => o !== id)];
  history.replaceState(null, "", "#" + id);
  settle();
  if (!reduce.matches) {
    lock(true);
    const D = 1550, [x0, y0] = peek(from), z0 = -5 * from, up = "cubic-bezier(.5,0,.6,.9)", down = "cubic-bezier(.3,.1,.2,1)";
    const move = (y, z, rx, rz, x = 0) => `translate3d(${x}rem,${y}rem,${z}rem) rotateX(${rx}deg) rotateZ(${rz}deg)`;
    const runs = [
      // tarik lurus ke atas, lewat di atas tumpukan, lalu turun di paling depan
      document.getElementById(id).animate([
        { transform: slot(from), easing: up },
        { transform: move(y0 - 46, z0, 0, -1, x0), offset: .25, easing: "linear" },
        { transform: move(-78, z0 + 3, -10, -3), offset: .42, easing: "ease-in-out" },
        { transform: move(-74, 20, -12, 2.5), offset: .58, easing: down },
        { transform: slot(0) }], D),
      camera.animate([
        { transform: "translate3d(0,0,0) rotateX(0deg) rotateY(0deg)", easing: "cubic-bezier(.4,0,.3,1)" },
        { transform: "translate3d(0,17rem,-95rem) rotateX(-13deg) rotateY(-20deg)", offset: .45, easing: "cubic-bezier(.5,0,.25,1)" },
        { transform: "translate3d(0,0,0) rotateX(0deg) rotateY(0deg)" }], D)
    ];
    before.forEach((o, i) => { if (i < from) runs.push(document.getElementById(o).animate(
      [{ transform: slot(i) }, { transform: slot(i), offset: .4, easing: "cubic-bezier(.4,0,.2,1)" }, { transform: slot(i + 1), offset: .68 }, { transform: slot(i + 1) }], D)); });
    await done(runs, D);
    lock(false);
  }
}
// Tonjolan tab maupun tepi folder yang terlihat di belakang bisa ditekan
$$(".sheet").forEach(s => s.onclick = e => { if (e.target.closest(".tab") || order[0] !== s.id) go(s.id); });
const NAV = ["home", "profil", "portfolio"];
addEventListener("keydown", e => {
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d || viewer.open || decision.open || e.metaKey || e.altKey || e.ctrlKey) return;
  go(NAV[(NAV.indexOf(order[0]) + d + 3) % 3]);
});
const start = location.hash.slice(1);
if (NAV.includes(start)) order = [start, ...NAV.filter(n => n !== start)];
settle();
phone.addEventListener("change", settle);
addEventListener("hashchange", () => { const h = location.hash.slice(1); if (NAV.includes(h)) go(h); });

/* di HP, geseran di luar kertas (tab, tepi folder, area kosong) ikut menggulir isi kertas terdepan, atau isi pop up yang terbuka */
let drag = null, glide = 0;
const outside = target => {
  if (!phone.matches || busy || closing || decision.open) return null;
  const box = viewer.open ? $(".mapbody") : $(".front .body");
  return box.contains(target) || box.scrollHeight <= box.clientHeight ? null : box; // di dalam kertas: gulir bawaan browser
};
addEventListener("wheel", e => { const box = !e.ctrlKey && outside(e.target); if (box) box.scrollTop += e.deltaY * (e.deltaMode ? 16 : 1); }, { passive: true });
const limit = (box, p) => Math.max(0, Math.min(box.scrollHeight - box.clientHeight, p));
function dragStart(target, y, t) {
  cancelAnimationFrame(glide);
  const box = outside(target);
  drag = box && { box, y, t, pos: box.scrollTop, v: 0, on: false };
}
function dragMove(y, t) { // true kalau geserannya sudah dipakai untuk menggulir
  if (!drag || busy) { drag = null; return false; }
  const dy = drag.y - y, dt = Math.max(1, t - drag.t);
  if (!drag.on && Math.abs(dy) < 8) return false; // gerakan kecil tetap dihitung sebagai ketukan
  if (drag.on) { drag.v = drag.v * .3 + dy / dt * .7; drag.box.scrollTop = drag.pos = limit(drag.box, drag.pos + dy); }
  drag.on = true; drag.y = y; drag.t = t;
  return true;
}
function dragEnd(t) { // setelah dilepas, gulirannya melambat pelan seperti gulir biasa
  const d = drag; drag = null;
  if (!d || !d.on || t - d.t > 80 || reduce.matches) return;
  let last = performance.now();
  const step = now => {
    const dt = Math.min(40, Math.max(0, now - last)); last = now;
    const next = limit(d.box, d.pos + d.v * dt); d.v *= .998 ** dt;
    if (next === d.pos && dt) return;
    d.box.scrollTop = d.pos = next;
    if (Math.abs(d.v) > .02 && !busy) glide = requestAnimationFrame(step);
  };
  glide = requestAnimationFrame(step);
}
addEventListener("touchstart", e => { if (e.touches.length > 1) drag = null; else dragStart(e.target, e.touches[0].clientY, e.timeStamp); }, { passive: true });
addEventListener("touchmove", e => { if (e.touches.length > 1) drag = null; else if (!drag) dragStart(e.target, e.touches[0].clientY, e.timeStamp); // jari menempel sejak animasi berjalan
  else if (dragMove(e.touches[0].clientY, e.timeStamp) && e.cancelable) e.preventDefault(); }, { passive: false });
addEventListener("touchend", e => dragEnd(e.timeStamp), { passive: true });
addEventListener("touchcancel", () => { drag = null; }, { passive: true });
// tarik dengan mouse, untuk jendela sempit di laptop; klik setelah menarik tidak memindahkan kertas
let dragged = false;
const mouse = e => e.pointerType === "mouse";
addEventListener("pointerdown", e => { dragged = false; if (mouse(e) && !e.button) dragStart(e.target, e.clientY, e.timeStamp); });
addEventListener("pointermove", e => { if (mouse(e) && dragMove(e.clientY, e.timeStamp)) { dragged = true; getSelection().removeAllRanges(); } });
addEventListener("pointerup", e => { if (mouse(e)) dragEnd(e.timeStamp); });
addEventListener("click", e => { if (dragged) { dragged = false; e.stopPropagation(); e.preventDefault(); } }, true);

/* kemiringan mengikuti kursor */
let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
function lean() {
  cx += (tx - cx) * .08; cy += (ty - cy) * .08;
  tilt.style.transform = `rotateX(${-cy * 5}deg) rotateY(${cx * 7}deg)`;
  raf = Math.abs(tx - cx) + Math.abs(ty - cy) > .001 ? requestAnimationFrame(lean) : 0;
}
if (!reduce.matches && matchMedia("(hover:hover)").matches) {
  addEventListener("pointermove", e => { if (viewer.open) return; tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; raf ||= requestAnimationFrame(lean); });
  document.documentElement.addEventListener("pointerleave", () => { tx = ty = 0; raf ||= requestAnimationFrame(lean); });
}
