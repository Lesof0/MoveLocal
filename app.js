// MoveLocal : prototype PWA (7 écrans du cours).
// Ajouter un écran : 1) une <section class="scr" id="mon-ecran"> dans index.html,
// 2) si besoin une fonction RENDER["mon-ecran"] ci-dessous, 3) un bouton data-go="mon-ecran".
// Lien direct vers un écran (captures) : .../MoveLocal/#detail
"use strict";

/* ---------- Données de démo (valeurs simulées, hypothèses) ---------- */
const BORNES = [
  { id: "lanterne", nom: "Tour de la Lanterne", tags: ["Monument", "XVe siècle"], dist: "800 m", course: 5, pied: 10, n: 12, quartier: "Vieux-Port", x: 112, y: 150 },
  { id: "chaine",   nom: "Tour de la Chaîne",   tags: ["Monument", "XIVe siècle"], dist: "650 m", course: 4, pied: 8,  n: 7,  quartier: "Vieux-Port", x: 168, y: 172 },
  { id: "nicolas",  nom: "Tour Saint-Nicolas",  tags: ["Monument", "XIVe siècle"], dist: "700 m", course: 4, pied: 9,  n: 8,  quartier: "Vieux-Port", x: 214, y: 186 },
  { id: "horloge",  nom: "Grosse Horloge",      tags: ["Porte de ville", "Centre-ville"], dist: "450 m", course: 3, pied: 6, n: 3, quartier: "Centre-ville", x: 236, y: 112 },
];
const DEFIS = [
  { nom: "3 bornes cette semaine", info: "Débloque un badge", fait: 1, total: 3 },
  { nom: "La boucle des tours", info: "Lanterne, Chaîne, Saint-Nicolas", fait: 0, total: 3 },
  { nom: "Défie un ami", info: "Parrainage : 1 mois premium offert à vous deux", fait: 0, total: 1 },
  { nom: "Inter-quartiers : Vieux-Port contre Minimes", info: "Fais gagner ton quartier ce week-end", fait: 0, total: 5, premium: true },
  { nom: "La Rochelle médiévale", info: "Parcours thématique : 6 bornes, 7 km, l'histoire de chaque lieu", fait: 0, total: 6, premium: true },
];
// Comparatif de l'écran Premium : [fonction, incluse dans le gratuit ?]. Gratuit = carte, bornes, récompenses de base (Doc du groupe).
const OFFRE = [
  ["Carte, bornes NFC et % de ville", 1],
  ["Récompenses des paliers (−5 % chez Intersport)", 1],
  ["Cœur, sommeil, pas et énergie du jour", 1],
  ["Défis de la semaine", 1],
  ["Défis exclusifs : inter-quartiers, parcours thématiques", 0],
  ["Analyses avancées : tendances sur 30 jours, variabilité cardiaque", 0],
];
const PAS = 5; // % de ville gagné par borne
const PALIERS = [{ pct: 50, txt: "−5 % chez Intersport" }, { pct: 100, txt: "La Rochelle complète" }];
const DEFAUT = { prenom: "", niveau: "", ready: false, paired: false, sante: false, geo: false, notifs: false, premium: false, plan: "an", pct: 45, km: 5.2, pas: 7500, rewards: 3, done: [], next: "lanterne", last: null };

/* ---------- État (gardé sur le téléphone) ---------- */
const KEY = "movelocal-v2";
let st = load();
function load() { try { return { ...DEFAUT, ...JSON.parse(localStorage.getItem(KEY)) }; } catch (e) { return { ...DEFAUT }; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const bind = (k, v) => $$(`[data-bind="${k}"]`).forEach(e => { e.textContent = v; });
const width = (k, pct) => $$(`[data-width="${k}"]`).forEach(e => { e.style.width = Math.min(100, pct) + "%"; });
const fr = n => n.toLocaleString("fr-FR");
const borne = id => BORNES.find(b => b.id === id) || BORNES[0];
const palier = pct => PALIERS.find(p => p.pct > pct) || PALIERS[PALIERS.length - 1];

/* ---------- Navigation ---------- */
let timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
function go(id, replace) {
  if (replace) history.replaceState(null, "", "#" + id);
  if (replace || location.hash === "#" + id) show(id); else location.hash = id;
}
function show(id) {
  const scr = document.getElementById(id);
  if (!scr || !scr.classList.contains("scr")) return go(st.ready ? "accueil" : "lancement", true);
  timers.forEach(clearTimeout); timers = [];
  $$(".scr").forEach(s => s.classList.toggle("on", s === scr));
  scr.scrollTop = 0;
  const tabs = $(".tabs");
  tabs.classList.toggle("on", scr.classList.contains("has-tabs"));
  $$("button", tabs).forEach(b => { if (b.dataset.go === id) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
  $(".restart").hidden = id === "lancement";
  document.body.dataset.scr = id; // couleur de la barre d'état du faux iPhone
  fermerIos();
  if (id === "position") chargerLeaflet().catch(() => {}); // précharge la vraie carte
  $('meta[name="theme-color"]').content = ["lancement", "onboarding", "premium"].includes(id) ? "#0b1220" : "#ffffff";
  document.body.classList.toggle("is-pro", !!st.premium); // affiche les blocs data-pro="on" ou "off"
  if (id === "onboarding") photos(); else clearInterval(photoTimer);
  if (RENDER[id]) RENDER[id](scr);
  const h = $("h1", scr);
  if (h && id !== "lancement") { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
addEventListener("hashchange", () => show(location.hash.slice(1)));

/* ---------- Rendu de chaque écran ---------- */
const RENDER = {
  lancement() { later(start, 2600); },

  bienvenue() {
    $("#prenom").value = st.prenom;
    $$("[data-niveau]").forEach(c => c.setAttribute("aria-checked", String(c.dataset.niveau === st.niveau)));
    $("#bienvenue-next").disabled = !(st.prenom && st.niveau);
  },

  appairage() { setPair(st.paired ? "connecte" : "permission"); },

  accueil() {
    const b = borne(st.next);
    bind("prenom", st.prenom || "Manon");
    bind("initiale", (st.prenom || "M")[0].toUpperCase());
    const d = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
    bind("date", d[0].toUpperCase() + d.slice(1));
    $("[data-rings]").innerHTML = rings();
    $("[data-gauge-live]").innerHTML = gauge(st.pct);
    const p = palier(st.pct), reste = Math.max(1, Math.ceil((p.pct - st.pct) / PAS));
    bind("h-palier", `Palier ${p.pct} % : ${p.txt}`);
    bind("h-reste", reste === 1 ? "Plus qu'une borne" : `Encore ${reste} bornes`);
    width("h-palier", st.pct / p.pct * 100);
    bind("km", fr(st.km) + " km"); bind("pas-txt", fr(st.pas) + " pas aujourd'hui");
    $("[data-map=mini]").innerHTML = map({ pins: BORNES, me: true });
    bind("next-nom", b.nom); bind("next-dist", `${b.dist} · ${b.course} min en courant`);
  },

  detail() {
    const b = borne(st.next), p = palier(st.pct), reste = Math.max(1, Math.ceil((p.pct - st.pct) / PAS));
    $("[data-hero]").innerHTML = hero();
    bind("d-nom", b.nom); bind("d-type", b.tags[0]); bind("d-epoque", b.tags[1]);
    bind("d-dist", b.dist); bind("d-pied", b.pied + " min");
    bind("palier-txt", `Palier ${p.pct} % : ${p.txt}`);
    bind("palier-reste", reste === 1 ? "Plus qu'une borne !" : `Encore ${reste} bornes`);
    width("palier", st.pct / p.pct * 100);
  },

  borne(scr) {
    const b = borne(st.next);
    scr.classList.remove("scan");
    $("[data-action=scan]", scr).disabled = false;
    bind("borne-chip", `Borne n°${b.n} · ${b.quartier}`);
    bind("scan-msg", "Garde-le à moins de 2 cm de la borne.");
    $("[data-map=borne]").innerHTML = map({ route: true, pins: [b], me: true });
  },

  confirmation() {
    const l = st.last || { id: "lanterne", reward: true };
    bind("c-sub", `${borne(l.id).nom} · +${PAS} %`);
    bind("c-pct", `${st.pct} % de La Rochelle explorée`);
    width("pct", st.pct);
    $("[data-show-if=reward]").hidden = !l.reward;
    $("[data-show-if=noreward]").hidden = !!l.reward;
    bind("c-next", `Prochain palier : ${palier(st.pct).pct} % de la ville.`);
    $("[data-qr]").innerHTML = qr();
  },

  carte() {
    $("[data-map=carte]").innerHTML = map({ pins: BORNES, me: true });
    $("[data-list=bornes]").innerHTML = BORNES.map(b => `<li><button data-borne="${b.id}">
      <svg class="i" style="color:var(--blue)" aria-hidden="true"><use href="#i-map"/></svg>
      <span class="grow"><b>${b.nom}</b><small>Borne n°${b.n} · ${b.dist}</small></span>
      ${st.done.includes(b.id) ? '<span class="done">Validée</span>' : '<svg class="i" aria-hidden="true"><use href="#i-chev"/></svg>'}</button></li>`).join("");
  },

  defis() {
    $("[data-list=defis]").innerHTML = DEFIS.map(d => d.premium && !st.premium
      ? `<li><button data-go="premium"><span class="grow"><b>${d.nom}</b><small>${d.info}</small></span>
        <span class="lock-pill"><svg class="i" aria-hidden="true"><use href="#i-lock"/></svg>Premium</span></button></li>`
      : `<li class="item"><span class="grow"><b>${d.nom}</b><small>${d.info}</small>
      <span class="bar" aria-hidden="true"><i style="width:${d.fait / d.total * 100}%"></i></span></span>
      <span class="done" style="color:var(--mute)">${d.fait}/${d.total}</span></li>`).join("");
  },

  premium() {
    $("[data-offre]").innerHTML = OFFRE.map(([f, gratuit]) => `<tr><th scope="row">${f}</th>
      <td>${gratuit ? '<svg class="i y" aria-hidden="true"><use href="#i-check"/></svg><span class="sr">Inclus</span>' : '<span class="n" aria-hidden="true">—</span><span class="sr">Non inclus</span>'}</td>
      <td><svg class="i y" aria-hidden="true"><use href="#i-check"/></svg><span class="sr">Inclus</span></td></tr>`).join("");
    ctaPro();
    bind("pro-plan", st.plan === "mois" ? "Formule mensuelle, 3,99 € par mois." : "Formule annuelle, 29,99 € par an.");
  },

  profil() {
    bind("prenom", st.prenom || "Manon");
    bind("initiale", (st.prenom || "M")[0].toUpperCase());
    bind("niveau-txt", st.niveau === "debut" ? "Je débute" : "Je cours déjà");
    $("#geo-toggle").checked = st.geo;
    bind("pro-txt", st.premium ? (st.plan === "mois" ? "Premium · mensuel" : "Premium · annuel") : "Gratuit · découvrir Premium");
  },
};

/* ---------- Actions ---------- */
function start() { go(st.ready ? "accueil" : "onboarding", true); }

function setPair(state) {
  const scr = $("#appairage");
  scr.dataset.state = state;
  $$("[data-show]", scr).forEach(e => { e.hidden = !e.dataset.show.split(" ").includes(state); });
  $(".pair-status", scr).textContent = {
    permission: "", recherche: "Recherche du bracelet…", trouve: "Bracelet trouvé.",
    connecte: "Bracelet connecté !", echec: "Échec de la connexion.", refus: "",
  }[state];
  if (state === "recherche") later(() => setPair("trouve"), 2500);
}

const ACTIONS = {
  start,
  demo() { st = { ...DEFAUT, prenom: "Manon", niveau: "confirme", ready: true, paired: true, geo: true }; save(); go("accueil"); },
  async "bt-ask"() {
    const ok = await iosAlert({
      titre: "« MoveLocal » souhaite utiliser le Bluetooth",
      msg: "Le Bluetooth relie ton bracelet MoveLocal à l'app pour synchroniser tes pas, ton cœur, ton sommeil et tes bornes.",
      boutons: ["Ne pas autoriser", { txt: "OK", gras: true }],
    });
    if ($("#appairage").classList.contains("on")) setPair(ok ? "recherche" : "refus");
  },
  "bt-search"() { setPair("recherche"); },
  "bt-fail"() { timers.forEach(clearTimeout); setPair("echec"); },
  "bt-connect"() { st.paired = true; save(); setPair("connecte"); },
  async "sante-ask"() { const ok = await iosSante(); if (ok === null) return; st.sante = ok; save(); go("position"); },
  "sante-later"() { st.sante = false; save(); go("position"); },
  async "geo-ask"() {
    const choix = await iosAlert({
      titre: "Autoriser « MoveLocal » à utiliser votre position ?",
      msg: "Ta position sert à afficher les bornes autour de toi et l'itinéraire jusqu'à la prochaine.",
      carte: true,
      boutons: ["Autoriser une fois", "Autoriser lorsque l'app est active", "Ne pas autoriser"],
    });
    if (choix === null) return;
    st.geo = choix < 2; save(); go("notifs");
  },
  "geo-later"() { st.geo = false; save(); go("notifs"); },
  async "notif-ask"() {
    const choix = await iosAlert({
      titre: "« MoveLocal » souhaite vous envoyer des notifications",
      msg: "Les notifications peuvent inclure des alertes, des sons et des pastilles d'icônes. Celles-ci peuvent être configurées dans Réglages.",
      boutons: ["Ne pas autoriser", { txt: "Autoriser", gras: true }],
    });
    if (choix === null) return;
    st.notifs = choix === 1; st.ready = true; save(); go("accueil");
  },
  "notif-later"() { st.notifs = false; st.ready = true; save(); go("accueil"); },
  async "pro-buy"() {
    const mois = $('input[name="plan"]:checked').value === "mois";
    const choix = await iosAlert({
      titre: "Confirmer ton abonnement",
      msg: `MoveLocal Premium, ${mois ? "3,99 € par mois" : "29,99 € par an"}. Prototype : aucun paiement n'est effectué.`,
      boutons: ["Annuler", { txt: "S'abonner", gras: true }],
    });
    if (choix !== 1) return;
    st.premium = true; st.plan = mois ? "mois" : "an"; save();
    document.body.classList.toggle("is-pro", true); RENDER.premium();
  },
  "pro-stop"() { st.premium = false; save(); document.body.classList.toggle("is-pro", false); RENDER.premium(); },
  aide() { $("#aide").showModal(); },
  close() { $("#aide").close(); },
  scan(btn) {
    const scr = $("#borne");
    btn.disabled = true; scr.classList.add("scan");
    bind("scan-msg", "Scan en cours… garde ton bracelet contre la borne.");
    later(() => {
      const avant = st.pct, b = st.next;
      st.pct = Math.min(100, st.pct + PAS);
      const reward = avant < 50 && st.pct >= 50;
      if (reward) st.rewards += 1;
      if (!st.done.includes(b)) st.done.push(b);
      st.next = (BORNES.find(x => !st.done.includes(x.id)) || BORNES[0]).id;
      st.last = { id: b, reward }; save();
      if (navigator.vibrate) navigator.vibrate(80);
      go("confirmation");
    }, 1600);
  },
  export() {
    const blob = new Blob([JSON.stringify({ app: "MoveLocal (prototype)", exporte_le: new Date().toISOString(), donnees: st }, null, 2)], { type: "application/json" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "movelocal-mes-donnees.json" });
    a.click(); URL.revokeObjectURL(a.href);
  },
  restart() { // bouton latéral : tout effacer et revoir le parcours complet, sans confirmation
    timers.forEach(clearTimeout); st = { ...DEFAUT }; save(); fermerIos();
    $("#carousel").scrollLeft = 0; if ($("#aide").open) $("#aide").close();
    go("lancement", true);
  },
  reset() {
    if (!confirm("Effacer tes données et recommencer la démo ?")) return;
    st = { ...DEFAUT }; save(); go("lancement");
  },
};

document.addEventListener("click", e => {
  const t = e.target.closest("[data-go],[data-action],[data-borne]");
  if (!t || t.disabled) return;
  if (t.dataset.borne) { st.next = t.dataset.borne; save(); return go("detail"); }
  if (t.dataset.action) return ACTIONS[t.dataset.action](t);
  go(t.dataset.go);
});

// Étape 1 : prénom + niveau obligatoires
$("#prenom").addEventListener("input", e => { st.prenom = e.target.value.trim(); save(); RENDER.bienvenue(); });
$$("[data-niveau]").forEach(c => c.addEventListener("click", () => { st.niveau = c.dataset.niveau; save(); RENDER.bienvenue(); }));
$("#geo-toggle").addEventListener("change", e => { st.geo = e.target.checked; save(); });

// Points du carrousel
$("#carousel").addEventListener("scroll", e => {
  const i = Math.round(e.target.scrollLeft / e.target.clientWidth);
  $$(".pager i").forEach((d, j) => d.classList.toggle("on", i === j));
}, { passive: true });

/* ---------- Alertes système iOS (simulées : l'app native les déclenchera pour de vrai) ---------- */
let iosFin = null; // promesse en cours : résolue à null si on quitte l'écran sans répondre
function fermerIos() {
  const l = $("#ios"); if (!l || l.hidden) return;
  l.hidden = true; l.innerHTML = "";
  if (iosFin) { const f = iosFin; iosFin = null; f(null); }
}
function ouvrirIos(html, onClick) {
  return new Promise(res => {
    const l = $("#ios");
    iosFin = res;
    l.innerHTML = html; l.hidden = false;
    l.onclick = e => {
      const r = onClick(e); if (r === undefined) return;
      iosFin = null; l.hidden = true; l.innerHTML = ""; res(r);
    };
    const b = $("button:not([disabled])", l); if (b) b.focus();
  });
}
// boutons : texte ou { txt, gras }. Résout l'index du bouton touché.
function iosAlert({ titre, msg, carte = false, boutons }) {
  const btn = boutons.map((b, i) => `<button data-i="${i}"${b.gras ? ' class="b"' : ""}>${b.txt || b}</button>`).join("");
  const p = ouvrirIos(`<div class="ios-alert" role="alertdialog" aria-modal="true" aria-labelledby="ios-t" aria-describedby="ios-m">
    <p class="ios-t" id="ios-t">${titre}</p><p class="ios-m" id="ios-m">${msg}</p>
    ${carte ? '<div class="ios-map"><div class="ios-map-in"></div><span class="ios-pill"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l18-8-8 18-2-8z"/></svg>Position exacte : activée</span></div>' : ""}
    <div class="ios-btns${boutons.length === 2 ? " row" : ""}">${btn}</div></div>`,
    e => { const b = e.target.closest("[data-i]"); return b ? +b.dataset.i : undefined; });
  if (carte) vraieCarte($("#ios .ios-map-in"));
  return p;
}
// Feuille « Accès Santé » d'iOS. Résout true si au moins une catégorie est autorisée.
const SANTE = {
  ecrire: [["Pas", "steps", "i-run"], ["Distance (marche et course)", "steps", "i-run"], ["Entraînements", "steps", "i-run"]],
  lire: [["Fréquence cardiaque", "heart", "i-heart"], ["Fréquence cardiaque au repos", "heart", "i-heart"], ["Variabilité de la fréquence cardiaque", "heart", "i-heart"], ["Sommeil", "moon", "i-moon"]],
};
function iosSante() {
  const rows = l => l.map(([t, c, ico]) => `<label class="ios-row"><span class="m-ico m-${c}"><svg class="i"><use href="#${ico}"/></svg></span><span class="grow">${t}</span><input type="checkbox" role="switch"></label>`).join("");
  return ouvrirIos(`<div class="ios-sheet" role="dialog" aria-modal="true" aria-labelledby="ios-st">
    <div class="ios-nav"><button data-r="0">Ne pas autoriser</button><button class="b" data-r="1" disabled>Autoriser</button></div>
    <div class="ios-body">
      <span class="ios-app" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#i-heart"/></svg></span>
      <h2 id="ios-st">Accès Santé</h2>
      <p class="ios-intro">« MoveLocal » aimerait accéder à vos données Santé et les mettre à jour dans les catégories ci-dessous.</p>
      <div class="ios-group"><button class="ios-all" data-all>Activer toutes les catégories</button></div>
      <p class="ios-cap">Autoriser « MoveLocal » à écrire des données :</p><div class="ios-group">${rows(SANTE.ecrire)}</div>
      <p class="ios-cap">Autoriser « MoveLocal » à lire des données :</p><div class="ios-group">${rows(SANTE.lire)}</div>
      <p class="ios-cap">Explication de l'app :<br>MoveLocal lit ton cœur et ton sommeil pour calculer ton énergie du jour, et enregistre tes pas et tes sorties dans Santé.</p>
    </div></div>`,
    e => {
      const l = $("#ios"), cases = $$("input", l);
      if (e.target.closest("[data-all]")) cases.forEach(c => { c.checked = true; });
      // comme iOS : « Autoriser » reste grisé tant qu'aucune catégorie n'est cochée
      $("[data-r='1']", l).disabled = !cases.some(c => c.checked);
      const r = e.target.closest("[data-r]");
      return r && !r.disabled ? r.dataset.r === "1" : undefined;
    });
}

/* ---------- Vraie carte (Leaflet + OpenStreetMap, chargée seulement quand il faut) ---------- */
const ICI = [46.13973, -1.15269]; // démo : IAE La Rochelle (bâtiment OpenStreetMap), position simulée, aucune vraie demande
const LEAFLET = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/";
let leaflet = null;
function chargerLeaflet() {
  return leaflet || (leaflet = new Promise((ok, ko) => {
    document.head.append(Object.assign(document.createElement("link"), { rel: "stylesheet", href: LEAFLET + "leaflet.min.css" }));
    document.head.append(Object.assign(document.createElement("script"), { src: LEAFLET + "leaflet.min.js", onload: ok, onerror: () => { leaflet = null; ko(); } }));
  }));
}
async function vraieCarte(el) {
  try { await chargerLeaflet(); } catch (e) { el.innerHTML = map({ me: true }); return; } // hors ligne : carte dessinée
  if (!el.isConnected) return;
  const m = L.map(el, { zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, touchZoom: false, boxZoom: false, keyboard: false });
  m.attributionControl.setPrefix(false);
  // Tuiles OpenStreetMap (gratuites, attribution obligatoire). shortcut: usage léger de démo ; l'app native prendra Apple Plans.
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(m);
  L.circleMarker(ICI, { radius: 22, stroke: false, fillColor: "#007aff", fillOpacity: .16 }).addTo(m);
  L.circleMarker(ICI, { radius: 7, color: "#fff", weight: 3, fillColor: "#007aff", fillOpacity: 1 }).addTo(m);
  m.setView(ICI, 16);
}

/* ---------- Illustrations SVG ---------- */
function pin(x, y, c = "#4a86f7") {
  return `<g transform="translate(${x} ${y})"><path d="M0 0c-2-7-11-11-11-19a11 11 0 0 1 22 0c0 8-9 12-11 19z" fill="${c}"/><circle cy="-19" r="4.5" fill="#fff"/></g>`;
}
function map({ route = false, pins = [], me = false } = {}) {
  return `<svg viewBox="0 0 360 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="360" height="260" fill="#eef1f6"/>
  <path d="M0 200 Q90 175 150 205 T360 215 V260 H0z" fill="#cfe0fb"/>
  <rect x="24" y="30" width="78" height="56" rx="10" fill="#d6efd9"/><rect x="250" y="40" width="80" height="50" rx="10" fill="#d6efd9"/>
  <g stroke="#fff" stroke-width="11" stroke-linecap="round" fill="none">
    <path d="M-10 110 L370 96"/><path d="M60 -10 L150 270"/><path d="M200 -10 L230 200"/><path d="M-10 40 L370 150"/><path d="M290 -10 L320 210"/>
  </g>
  ${route ? '<path d="M80 230 L112 150 L170 128 L236 70 L300 40" stroke="#4a86f7" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : ""}
  ${pins.map(b => pin(b.x, b.y, st.done.includes(b.id) ? "#15803d" : "#4a86f7")).join("")}
  ${me ? '<circle cx="80" cy="230" r="16" fill="#4a86f7" opacity=".2"/><circle cx="80" cy="230" r="7" fill="#4a86f7" stroke="#fff" stroke-width="3"/>' : ""}
</svg>`;
}
function gauge(pct) {
  return `<svg class="gauge" viewBox="0 0 200 116" role="img" aria-label="${pct} % de La Rochelle explorée">
  <path d="M20 106 A80 80 0 0 1 180 106" fill="none" stroke="#dce8fd" stroke-width="22"/>
  <path d="M20 106 A80 80 0 0 1 180 106" fill="none" stroke="#4a86f7" stroke-width="22" pathLength="100" stroke-dasharray="${pct} 100"/>
  <text x="100" y="98" text-anchor="middle" font-size="34">${pct} %</text></svg>`;
}
function hero() {
  return `<svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMax slice">
  <rect width="360" height="220" fill="#1e2b5c"/>
  <g fill="#2f4a8a"><rect x="0" y="140" width="46" height="60"/><rect x="40" y="120" width="34" height="80"/><rect x="80" y="150" width="56" height="50"/>
  <rect x="222" y="145" width="44" height="55"/><rect x="262" y="125" width="34" height="75"/><rect x="300" y="150" width="60" height="50"/></g>
  <path d="M180 30 L186 70 L190 70 L190 92 L196 92 L196 200 L164 200 L164 92 L170 92 L170 70 L174 70z" fill="#9db8f5"/>
  <rect y="196" width="360" height="24" fill="#263a75"/></svg>`;
}
function qr() {
  let s = 7, r = () => (s = (s * 9301 + 49297) % 233280) / 233280, c = "";
  const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#0f1a33"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#0f1a33"/>`;
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    const inFinder = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
    if (!inFinder && r() > 0.5) c += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  }
  return `<svg viewBox="-1 -1 23 23" shape-rendering="crispEdges"><rect x="-1" y="-1" width="23" height="23" fill="#fff"/><g fill="#0f1a33">${c}</g>${finder(0, 0)}${finder(14, 0)}${finder(0, 14)}</svg>`;
}

// Illustrations statiques de l'onboarding
$$("[data-gauge]").forEach(e => { e.innerHTML = gauge(+e.dataset.gauge); });

/* ---------- Écran « Commencer » : photos de fond en fondu enchaîné ---------- */
let photoTimer = null;
// Anneaux de forme du jour (valeurs simulées) : [libellé, valeur, unité, % de l'anneau, couleur]
function rings() {
  return [
    ["Énergie", "78", "%", 78, "#30d158"],
    ["Sommeil", "7 h 32", "", 94, "#5e5ce6"],
    ["Activité", fr(st.pas), "pas", Math.min(100, st.pas / 100), "#ff9500"],
  ].map(([l, v, u, p, c]) => `<li><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="33" stroke="${c}" opacity=".18"/>
    <circle class="arc" cx="40" cy="40" r="33" stroke="${c}" pathLength="100" stroke-dasharray="${p} 100" transform="rotate(-90 40 40)"/></svg>
    <b>${v}<small>${u}</small></b><span>${l}</span></li>`).join("");
}
function ctaPro() { bind("pro-cta", $('input[name="plan"]:checked').value === "mois" ? "S'abonner pour 3,99 €/mois" : "S'abonner pour 29,99 €/an"); }
$$('input[name="plan"]').forEach(i => i.addEventListener("change", ctaPro));

function photos() {
  const box = $("[data-photos]"), liste = box.dataset.photos.split(" ").filter(Boolean);
  if (!liste.length) return;
  if (!box.children.length) box.innerHTML = liste.map(f => `<i style="background-image:url('${f}')"></i>`).join("");
  const imgs = [...box.children]; let i = imgs.findIndex(e => e.classList.contains("on"));
  const suivante = () => { imgs.forEach(e => e.classList.remove("on")); i = (i + 1) % imgs.length; imgs[i].classList.add("on"); };
  suivante(); clearInterval(photoTimer);
  if (imgs.length > 1) photoTimer = setInterval(suivante, 5000);
}

/* ---------- Démarrage ---------- */
// Heure réelle dans la barre d'état du faux iPhone
function heure() { $(".sb-time").textContent = new Date().toLocaleTimeString("fr-FR", { hour: "numeric", minute: "2-digit" }); }
heure(); setInterval(heure, 10000);
// Ordinateur : le faux iPhone (393 × 852) est réduit pour tenir dans la fenêtre
function ajuster() { document.documentElement.style.setProperty("--s", Math.min(1, (innerHeight - 40) / 880, (innerWidth - 40) / 421).toFixed(3)); }
addEventListener("resize", ajuster); ajuster();
show(location.hash.slice(1) || "lancement");
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");
