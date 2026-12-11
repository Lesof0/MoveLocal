// MoveLocal : PWA (parcours complet de l'app connectée).
// Ajouter un écran : 1) une <section class="scr" id="mon-ecran"> dans index.html,
// 2) si besoin une fonction RENDER["mon-ecran"] ci-dessous, 3) un bouton data-go="mon-ecran".
// Lien direct vers un écran (captures) : .../MoveLocal/#detail
"use strict";

/* ---------- Données ----------
   Bornes : vrais lieux de La Rochelle et des communes voisines, coordonnées OpenStreetMap (Nominatim, 10 et 11/12/2026).
   Santé et progression : valeurs simulées. +2 % de ville par borne, 50 bornes = 100 %. */
const BORNES = [
  { id: "lanterne",    nom: "Tour de la Lanterne",        tags: ["Monument", "XVe siècle"],          quartier: "Vieux-Port",   n: 1,  ll: [46.15578, -1.15712] },
  { id: "chaine",      nom: "Tour de la Chaîne",          tags: ["Monument", "XIVe siècle"],         quartier: "Vieux-Port",   n: 2,  ll: [46.15581, -1.15419] },
  { id: "nicolas",     nom: "Tour Saint-Nicolas",         tags: ["Monument", "XIVe siècle"],         quartier: "Vieux-Port",   n: 3,  ll: [46.15577, -1.15333] },
  { id: "horloge",     nom: "Grosse Horloge",             tags: ["Porte de ville", "Vieux-Port"],    quartier: "Vieux-Port",   n: 4,  ll: [46.15814, -1.15340] },
  { id: "concurrence", nom: "Plage de la Concurrence",    tags: ["Plage", "Front de mer"],           quartier: "Front de mer", n: 5,  ll: [46.15504, -1.16061] },
  { id: "delmas",      nom: "Parc Franck Delmas",         tags: ["Parc", "Front de mer"],            quartier: "Front de mer", n: 6,  ll: [46.15585, -1.17227] },
  { id: "hotel",       nom: "Hôtel de Ville",             tags: ["Monument", "Renaissance"],         quartier: "Centre-ville", n: 7,  ll: [46.15988, -1.15125] },
  { id: "sauveur",     nom: "Église Saint-Sauveur",       tags: ["Édifice religieux", "Centre-ville"], quartier: "Centre-ville", n: 8, ll: [46.15886, -1.15031] },
  { id: "cathedrale",  nom: "Cathédrale Saint-Louis",     tags: ["Édifice religieux", "Centre-ville"], quartier: "Centre-ville", n: 9, ll: [46.16138, -1.15333] },
  { id: "nouveau",     nom: "Musée du Nouveau Monde",     tags: ["Musée", "Centre-ville"],           quartier: "Centre-ville", n: 10, ll: [46.16159, -1.15104] },
  { id: "marche",      nom: "Marché central",             tags: ["Halle", "Centre-ville"],           quartier: "Centre-ville", n: 11, ll: [46.16153, -1.14896] },
  { id: "charruyer",   nom: "Parc Charruyer",             tags: ["Parc", "Centre-ville"],            quartier: "Centre-ville", n: 12, ll: [46.16186, -1.15717] },
  { id: "royale",      nom: "Porte Royale",               tags: ["Porte de ville", "Saint-Éloi"],    quartier: "Porte Royale", n: 13, ll: [46.16224, -1.14313] },
  { id: "aquarium",    nom: "Aquarium",                   tags: ["Culture", "Le Gabut"],             quartier: "Le Gabut",     n: 14, ll: [46.15252, -1.15005] },
  { id: "mediatheque", nom: "Médiathèque Michel-Crépeau", tags: ["Culture", "Le Gabut"],             quartier: "Le Gabut",     n: 15, ll: [46.15309, -1.15338] },
  { id: "encan",       nom: "Espace Encan",               tags: ["Événements", "Le Gabut"],          quartier: "Le Gabut",     n: 16, ll: [46.15127, -1.15074] },
  { id: "musee",       nom: "Musée Maritime",             tags: ["Musée", "Le Gabut"],               quartier: "Le Gabut",     n: 17, ll: [46.15060, -1.15069] },
  { id: "gare",        nom: "Gare de La Rochelle",        tags: ["Patrimoine", "Tasdon"],            quartier: "Gare",         n: 18, ll: [46.15274, -1.14565] },
  { id: "port",        nom: "Port des Minimes",           tags: ["Port de plaisance", "Les Minimes"], quartier: "Les Minimes", n: 19, ll: [46.14681, -1.16684] },
  { id: "plage",       nom: "Plage des Minimes",          tags: ["Plage", "Les Minimes"],            quartier: "Les Minimes",  n: 20, ll: [46.14074, -1.17100] },
  // Agglomération (ajout du 11/12/2026, coordonnées OpenStreetMap via Nominatim)
  { id: "museum",      nom: "Muséum d'histoire naturelle", tags: ["Musée", "Jardin des Plantes"],     quartier: "Lafond",       n: 21, ll: [46.16481, -1.15114] },
  { id: "notredame",   nom: "Église Notre-Dame",           tags: ["Édifice religieux", "Lafond"],     quartier: "Lafond",       n: 22, ll: [46.16369, -1.14613] },
  { id: "dauphine",    nom: "Porte Dauphine",              tags: ["Porte de ville", "Fétilly"],       quartier: "Fétilly",      n: 23, ll: [46.16807, -1.15057] },
  { id: "esplanade",   nom: "Esplanade des Parcs",         tags: ["Parc", "La Trompette"],            quartier: "La Trompette", n: 24, ll: [46.16517, -1.15674] },
  { id: "coursive",    nom: "La Coursive",                 tags: ["Scène nationale", "Vieux-Port"],   quartier: "Vieux-Port",   n: 25, ll: [46.15683, -1.15517] },
  { id: "orbigny",     nom: "Parc d'Orbigny",              tags: ["Parc", "La Genette"],              quartier: "La Genette",   n: 26, ll: [46.15477, -1.17039] },
  { id: "deflandre",   nom: "Stade Marcel-Deflandre",      tags: ["Stade", "Port-Neuf"],              quartier: "Port-Neuf",    n: 27, ll: [46.15817, -1.17800] },
  { id: "mireuil",     nom: "Parc de Mireuil",             tags: ["Parc", "Mireuil"],                 quartier: "Mireuil",      n: 28, ll: [46.16819, -1.18071] },
  { id: "laleu",       nom: "Église Saint-Pierre-de-Laleu", tags: ["Édifice religieux", "Laleu"],     quartier: "Laleu",        n: 29, ll: [46.17033, -1.20251] },
  { id: "pampin",      nom: "Marais de Pampin",            tags: ["Nature", "Laleu"],                 quartier: "Laleu",        n: 30, ll: [46.18778, -1.19831] },
  { id: "basesm",      nom: "Base sous-marine",            tags: ["Patrimoine", "La Pallice"],        quartier: "La Pallice",   n: 31, ll: [46.15886, -1.20937] },
  { id: "chefdebaie",  nom: "Plage de Chef de Baie",       tags: ["Plage", "La Pallice"],             quartier: "La Pallice",   n: 32, ll: [46.14757, -1.21053] },
  { id: "peche",       nom: "Port de pêche",               tags: ["Port", "Chef de Baie"],            quartier: "La Pallice",   n: 33, ll: [46.14943, -1.22052] },
  { id: "sole",        nom: "Lac de la Sole",              tags: ["Nature", "Les Minimes"],           quartier: "Les Minimes",  n: 34, ll: [46.14491, -1.15494] },
  { id: "campus",      nom: "Campus universitaire",        tags: ["Université", "Les Minimes"],       quartier: "Les Minimes",  n: 35, ll: [46.14841, -1.15682] },
  { id: "medlagord",   nom: "Médiathèque de Lagord",       tags: ["Culture", "Lagord"],               quartier: "Lagord",       n: 36, ll: [46.18217, -1.15710] },
  { id: "pointe",      nom: "Pointe des Minimes",          tags: ["Point de vue", "Les Minimes"],     quartier: "Les Minimes",  n: 37, ll: [46.13855, -1.17413] },
  { id: "tasdon",      nom: "Marais de Tasdon",            tags: ["Nature", "Tasdon"],                quartier: "Tasdon",       n: 38, ll: [46.14851, -1.13506] },
  { id: "magnan",      nom: "Parc Louise Magnan",          tags: ["Parc", "Tasdon"],                  quartier: "Tasdon",       n: 39, ll: [46.14315, -1.13605] },
  { id: "villeneuve",  nom: "Médiathèque de Villeneuve",   tags: ["Culture", "Villeneuve-les-Salines"], quartier: "Villeneuve", n: 40, ll: [46.15150, -1.12480] },
  { id: "garnier",     nom: "Stade Marc Garnier",          tags: ["Stade", "Villeneuve-les-Salines"], quartier: "Villeneuve",   n: 41, ll: [46.14939, -1.11813] },
  { id: "lagord",      nom: "Mairie de Lagord",            tags: ["Centre-bourg", "Lagord"],          quartier: "Lagord",       n: 42, ll: [46.19074, -1.15319] },
  { id: "benoist",     nom: "Stade du Moulin Benoist",     tags: ["Stade", "Lagord"],                 quartier: "Lagord",       n: 43, ll: [46.19563, -1.15390] },
  { id: "puilboreau",  nom: "Mairie de Puilboreau",        tags: ["Centre-bourg", "Puilboreau"],      quartier: "Puilboreau",   n: 44, ll: [46.18789, -1.11913] },
  { id: "perigny",     nom: "Église Saint-Cybard",         tags: ["Édifice religieux", "Périgny"],    quartier: "Périgny",      n: 45, ll: [46.15194, -1.10824] },
  { id: "aytre",       nom: "Église Saint-Étienne",        tags: ["Édifice religieux", "Aytré"],      quartier: "Aytré",        n: 46, ll: [46.13455, -1.11322] },
  { id: "jeanmace",    nom: "Parc Jean Macé",              tags: ["Parc", "Aytré"],                   quartier: "Aytré",        n: 47, ll: [46.13392, -1.11004] },
  { id: "maraisaytre", nom: "Marais salant d'Aytré",       tags: ["Nature", "Aytré"],                 quartier: "Aytré",        n: 48, ll: [46.12799, -1.13091] },
  { id: "plageaytre",  nom: "Plage d'Aytré",               tags: ["Plage", "Aytré"],                  quartier: "Aytré",        n: 49, ll: [46.11599, -1.12178] },
  { id: "angoulins",   nom: "Plage de la Platère",         tags: ["Plage", "Angoulins"],              quartier: "Angoulins",    n: 50, ll: [46.10427, -1.13338] },
];
const PARTENAIRES = [ // commerces réels de La Rochelle (lieux OpenStreetMap) ; offres = hypothèses à négocier
  { id: "ernest", nom: "Ernest le Glacier", lieu: "Cours des Dames, Vieux-Port", ll: [46.15657, -1.15453] },
  { id: "yelo", nom: "Yélo", lieu: "Vélos en libre-service, quai Valin", ll: [46.15777, -1.15061] },
  { id: "intersport", nom: "Intersport Beaulieu", lieu: "Zone commerciale de Beaulieu", ll: [46.17750, -1.11504] },
  { id: "paix", nom: "Café de la Paix", lieu: "Rue Chaudrier, centre-ville", ll: [46.16261, -1.15199] },
];
const partenaire_ = id => PARTENAIRES.find(p => p.id === id);
// Compte de démonstration (« J'ai déjà un compte ») : Manon, 13 bornes validées = 26 % (paliers glace et vélo atteints)
const MANON = ["horloge", "hotel", "sauveur", "cathedrale", "marche", "charruyer", "chaine", "nicolas", "aquarium", "concurrence", "royale", "coursive", "mediatheque"];
const nb = ids => ids.filter(id => st.done.includes(id)).length;
const DEFIS = [ // chaque défi réussi donne un badge (visible dans Profil)
  { nom: "3 bornes cette semaine", info: "Badge Explorateur", fin: "Se termine dimanche", total: 3, fait: () => st.semaine, badge: "Explorateur" },
  { nom: "La boucle des tours", info: "Lanterne, Chaîne et Saint-Nicolas · badge Gardien des tours", fin: "Sans limite de temps", total: 3, fait: () => nb(["lanterne", "chaine", "nicolas"]), badge: "Gardien des tours" },
  { nom: "Parraine un ami", info: "−10 € par ami qui rejoint MoveLocal · badge Ambassadeur", fin: "Touche pour partager ton code", total: 1, fait: () => 0, action: "parrain", badge: "Ambassadeur" },
  { nom: "Inter-quartiers : Vieux-Port contre Minimes", info: "Chaque borne validée cette semaine compte pour ton quartier", fin: "Se termine dimanche", total: 5, fait: () => st.semaine, premium: true, badge: "Champion de quartier" },
  { nom: "La Rochelle médiévale", info: "Les 3 tours, la Grosse Horloge et la Porte Royale", fin: "Sans limite de temps", total: 5, fait: () => nb(["lanterne", "chaine", "nicolas", "horloge", "royale"]), premium: true, badge: "Rochelais médiéval" },
];
// Comparatif de l'écran Premium : [fonction, incluse dans le plan standard ?]. Standard = carte, bornes, récompenses de base (Doc du groupe).
const OFFRE = [
  ["Carte, bornes NFC et % de ville", 1],
  ["Récompenses des paliers chez les commerçants partenaires", 1],
  ["Cœur, sommeil, pas et énergie du jour", 1],
  ["Défis de la semaine", 1],
  ["Récompenses renforcées à chaque palier (2 glaces, −10 % puis −25 % Intersport…)", 0],
  ["Défis exclusifs : inter-quartiers, parcours thématiques", 0],
  ["Analyses avancées : tendances sur 30 jours, variabilité cardiaque", 0],
];
const PAS = 2; // % de ville gagné par borne (50 bornes = 100 %)
// Paliers de récompense (offres = hypothèses à négocier avec chaque partenaire ; −5 % Intersport à 50 % = décision du groupe)
const PALIERS = [
  // pro / proCourt : version Premium du même palier (hypothèse, plus généreuse)
  { pct: 15, p: "ernest", txt: "Une boule de glace offerte", court: "Glace offerte", pro: "Deux boules de glace offertes", proCourt: "2 glaces offertes" },
  { pct: 25, p: "yelo", txt: "Une journée de vélo Yélo offerte", court: "Vélo offert", pro: "Un week-end de vélo Yélo offert", proCourt: "Week-end vélo" },
  { pct: 50, p: "intersport", txt: "−5\u00a0% chez Intersport", court: "−5\u00a0% Intersport", pro: "−10\u00a0% chez Intersport", proCourt: "−10\u00a0% Intersport" },
  { pct: 75, p: "paix", txt: "Un petit-déjeuner offert au Café de la Paix", court: "Petit-déj offert", pro: "Un petit-déjeuner pour deux au Café de la Paix", proCourt: "Petit-déj pour deux" },
  { pct: 100, p: "intersport", txt: "−15\u00a0% chez Intersport et badge La Rochelle complète", court: "−15\u00a0% Intersport", pro: "−25\u00a0% chez Intersport et badge La Rochelle complète", proCourt: "−25\u00a0% Intersport" },
];
/* ---------- Rétention après 100 % (onglet T4 du Doc) ----------
   Carte permanente (BORNES, le % ne se perd jamais) + carte de saison (3 mois, 10 bornes, objectif 8).
   Offres de saison et de la borne mystère = hypothèses à négocier avec les partenaires. */
const SAISON = { id: "hiver-2026", nom: "Hiver 2026-2027", court: "Saison d'hiver", theme: "Centre-ville", debut: "2026-12-01", fin: "2027-02-28", finTxt: "28 février",
  bornes: ["hotel", "sauveur", "cathedrale", "nouveau", "marche", "horloge", "royale", "dauphine", "museum", "notredame"], objectif: 8,
  recompense: { p: "paix", txt: "Un chocolat chaud offert au Café de la Paix", pro: "Un chocolat chaud et une viennoiserie offerts au Café de la Paix" } };
// Borne NFC nomade cachée chez un partenaire pour la saison ; zone = centre du cercle de 200 m, décalé exprès de la borne
const MYSTERE = { quartier: "Vieux-Port", enigme: "Son nom est un prénom, et c'est chez lui que tu gagnes ta glace au palier 15 %.",
  ll: [46.15657, -1.15453], zone: [46.15700, -1.15380], deja: 11, // 11 personnes l'ont déjà trouvée (simulé)
  recompense: { p: "ernest", txt: "Une boule de glace offerte", pro: "Deux boules de glace offertes" } };
// Maîtrise d'une borne : passages comptés sur des jours différents
const NIVEAUX = [{ n: 10, nom: "Or", c: "or", le: "l'or" }, { n: 3, nom: "Argent", c: "argent", le: "l'argent" }, { n: 1, nom: "Bronze", c: "bronze", le: "le bronze" }];
const DEFAUT = { prenom: "", niveau: "", ready: false, paired: false, sante: false, geo: false, notifs: false, premium: false, plan: "an", off: false, proches: false, theme: "sombre", metrique: "energie", periode: 30,
  pc: { type: "boucle", dep: "ici", arr: "ici", km: 8 }, parcours: null,
  valid: {}, vjour: {}, saison: { id: SAISON.id, valid: {} }, carnet: [], mystere: { trouvee: false }, inscrit: null, classement: true,
  pct: 0, km: 5.2, pas: 7500, semaine: 0, done: [], next: "lanterne", last: null, coupons: [] };

/* ---------- État (gardé sur le téléphone) ---------- */
const KEY = "movelocal-v3"; // v3 : nouvelle structure (coupons) ; 50 bornes depuis la v23, le % est recalculé au chargement
const neuf = () => structuredClone(DEFAUT); // copie profonde : rien de partagé entre deux comptes
let st = load();
function load() {
  let s; try { s = { ...neuf(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch (e) { s = neuf(); }
  s.pct = Math.min(100, s.done.length * PAS); // passage de 20 à 50 bornes : le % suit le nombre de bornes validées
  s.done.forEach(id => { if (!s.valid[id]) s.valid[id] = 1; }); // comptes d'avant la maîtrise : 1 passage par borne
  if (s.saison.id !== SAISON.id) s.saison = { id: SAISON.id, valid: {} }; // nouvelle saison (l'ancienne irait dans le carnet)
  return s;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const bind = (k, v) => $$(`[data-bind="${k}"]`).forEach(e => { e.textContent = v; });
const width = (k, pct) => $$(`[data-width="${k}"]`).forEach(e => { e.style.width = Math.min(100, pct) + "%"; });
const fr = n => n.toLocaleString("fr-FR");
const borne = id => BORNES.find(b => b.id === id) || BORNES[0];
const gain = x => st.premium ? x.pro : x.txt; // texte du palier selon l'abonnement
const gainCourt = x => st.premium ? x.proCourt : x.court;
const palier = pct => PALIERS.find(p => p.pct > pct) || PALIERS[PALIERS.length - 1];

/* ---------- Navigation ---------- */
let timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
function go(id, replace) {
  if (replace) history.replaceState(null, "", "#" + id);
  if (replace || location.hash === "#" + id) show(id); else location.hash = id;
}
let curId = null, prevId = null;
function show(id) {
  const scr = document.getElementById(id);
  if (!scr || !scr.classList.contains("scr")) return go(st.ready ? "accueil" : "lancement", true);
  // compte déjà inscrit (ex. retour arrière de Safari) : pas de retour dans l'inscription, sinon l'étape 6 perd ses deux boutons
  if (st.ready && ["onboarding", "bienvenue", "appairage", "sante", "position", "notifs"].includes(id)) return go("accueil", true);
  if (id !== curId) { prevId = curId; curId = id; }
  timers.forEach(clearTimeout); timers = [];
  $$(".scr").forEach(s => s.classList.toggle("on", s === scr));
  scr.scrollTop = 0;
  const tabs = $(".tabs");
  tabs.classList.toggle("on", scr.classList.contains("has-tabs"));
  $$("button", tabs).forEach(b => { if (b.dataset.go === id) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
  $(".restart").hidden = id === "lancement";
  document.body.dataset.scr = id;
  document.body.classList.toggle("onb", !st.ready); // écran Premium = étape 6 tant que l'inscription n'est pas finie // couleur de la barre d'état du faux iPhone
  fermerIos();
  if (id === "position") chargerLeaflet().catch(() => {}); // précharge la vraie carte
  teinte(["lancement", "onboarding", "premium"].includes(id) ? "#0b1220" : st.theme === "clair" ? "#f5f7fb" : "#0e1626");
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
    const b = borne(st.next), p = palier(st.pct), reste = Math.max(1, Math.ceil((p.pct - st.pct) / PAS));
    bind("prenom", st.prenom || "Manon");
    bind("initiale", (st.prenom || "M")[0].toUpperCase());
    const d = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
    bind("date", d[0].toUpperCase() + d.slice(1));
    $("[data-donut]").innerHTML = donut(st.pct);
    bind("pct", st.pct + "\u00a0%");
    bind("h-count", `${st.done.length} bornes validées sur ${BORNES.length}`);
    bind("h-reste", st.pct >= 100 ? "Toute la ville est à toi !" : reste === 1 ? "Plus qu'une borne pour" : `Encore ${reste} bornes pour`);
    bind("h-reward", gainCourt(p));
    width("h-palier", st.pct / p.pct * 100);
    bind("next-nom", b.nom); bind("next-dist", trajet(b)); bind("next-plan", plan(b));
    $("#accueil [data-saison-card]").innerHTML = saisonCarte();
    carteReelle($("[data-lmap=accueil]"), (g, m) => {
      zones(g);
      BORNES.forEach(x => epingle(g, x, { jour: x.id === b.id }));
      if (st.geo) { trace(g, b); moi(g); m.fitBounds(L.latLngBounds([ICI, b.ll]).pad(.3), { paddingBottomRight: [0, 80] }); }
      else m.setView(b.ll, 15);
    });
    $$("[data-if-sante]").forEach(e => { e.hidden = String(!!st.sante) !== e.dataset.ifSante; });
    if (st.sante) { $("[data-rings]").innerHTML = rings(); $("[data-tiles]").innerHTML = tuiles(); }
  },

  detail() {
    const b = borne(st.next), p = palier(st.pct), reste = Math.max(1, Math.ceil((p.pct - st.pct) / PAS)), fait = st.done.includes(b.id);
    bind("d-n", `Borne n°${b.n} · ${b.quartier}`);
    bind("d-nom", b.nom); bind("d-type", b.tags[0]); bind("d-epoque", b.tags[1]);
    bind("d-dist", st.geo ? dist(b) : "Position désactivée");
    bind("d-course", minutes(b, 6) + " min"); bind("d-pied", minutes(b, 12) + " min");
    bind("d-rec", fait ? "Déjà validée" : `+${PAS} % de ville`);
    bind("palier-txt", `Palier ${p.pct} % : ${gain(p)}`);
    bind("palier-reste", st.pct >= 100 ? "Ville complète !" : reste === 1 ? "Plus qu'une borne !" : `Encore ${reste} bornes`);
    width("palier", st.pct / p.pct * 100);
    const v = st.valid[b.id] || 0, mv = maitrise(b.id), pn = prochainNiveau(b.id);
    $("[data-maitrise]").innerHTML = `${medaille(mv && mv.c)}<span class="grow"><b>${mv ? "Maîtrise " + mv.nom.toLowerCase() : "Pas encore validée"}</b>
      <small>${v} passage${v > 1 ? "s" : ""}${pn ? ` · encore ${pn.reste} pour ${pn.le}` : " · niveau maximum"}</small>
      <span class="bar" aria-hidden="true"><i style="width:${pn ? v / pn.n * 100 : 100}%"></i></span></span>`;
    const top = legendes(b.id), rang = top.findIndex(x => x[2]), ligne = (x, i) => `<li${x[2] ? ' class="moi"' : ""}><span class="rang">${i + 1}</span>
      <span class="grow">${x[2] ? "Toi" : x[0]}${i === 0 ? ' <span class="leg">Légende</span>' : ""}</span><span>${x[1]} passage${x[1] > 1 ? "s" : ""}</span></li>`;
    $("[data-legendes]").innerHTML = top.slice(0, 10).map(ligne).join("") + (rang >= 10 ? ligne(top[rang], rang) : "");
    bind("d-leg", !st.classement ? "Tu n'apparais pas dans les classements (réglage dans Profil)." : rang < 0 ? "Valide la borne pour entrer au classement."
      : rang === 0 ? "Tu es la Légende de cette borne : reviens pour garder ton titre." : `Tu es ${rang + 1}e : encore ${top[0][1] - top[rang][1] + 1} passages pour devenir la Légende.`);
    carteReelle($("[data-lmap=detail]"), (g, m) => {
      zones(g); epingle(g, b, { jour: true });
      if (st.geo) { trace(g, b); moi(g); m.fitBounds(L.latLngBounds([ICI, b.ll]).pad(.25), { paddingTopLeft: [0, 50] }); }
      else m.setView(b.ll, 16);
    });
  },

  borne(scr) {
    const b = borne(st.next);
    scr.classList.remove("scan");
    $("[data-action=scan]", scr).disabled = false;
    bind("borne-chip", `Borne n°${b.n} · ${b.nom}`);
    bind("scan-msg", "Garde-le à moins de 2 cm de la borne.");
    const el = $("[data-lmap=borne]");
    carteReelle(el, (g, m) => {
      zones(g); epingle(g, b, { jour: true }); trace(g, b); moi(g);
      m.fitBounds(L.latLngBounds([ICI, b.ll]).pad(.15), { paddingTopLeft: [0, 80], paddingBottomRight: [0, Math.round(el.clientHeight * .5)] }); // le panneau NFC couvre la moitié basse
    });
  },

  confirmation() {
    const l = st.last || { id: st.next, reward: false, neuf: false };
    bind("c-sub", l.neuf === false ? `${borne(l.id).nom} · déjà validée : +1 passage pour la maîtrise` : `${borne(l.id).nom} · +${PAS} % de ville`);
    const n = l.n || st.valid[l.id] || 1, mv = maitrise(l.id), pn = prochainNiveau(l.id), s = (k, m) => `${k} ${m}${k > 1 ? "s" : ""}`;
    const lignes = [["run", "Passage vérifié en courant : cœur et vitesse cohérents avec un effort à pied."],
      ["medal", l.niveau ? `Nouveau niveau de maîtrise : ${l.niveau} (${s(n, "passage")}).` : `Maîtrise ${mv ? mv.nom.toLowerCase() : ""} · ${s(n, "passage")}${pn ? ` · encore ${pn.reste} pour ${pn.le}` : ""}.`]];
    if (l.saison) lignes.push(["snow", `${SAISON.court} : ${Math.min(saisonFaites(), saisonObjectif())}/${saisonObjectif()} bornes de saison.`]);
    $("[data-conf-plus]").innerHTML = lignes.map(([i, t]) => `<p class="note"><svg class="i" aria-hidden="true"><use href="#i-${i}"/></svg><span>${t}</span></p>`).join("")
      + (l.indice ? `<button class="note note-btn" data-go="mystere"><svg class="i" aria-hidden="true"><use href="#i-search"/></svg><span><b>Défi réussi : nouvel indice !</b> La borne mystère se rapproche. Voir l'indice</span></button>` : "");
    bind("c-pct", `${st.pct} % de La Rochelle explorée`);
    width("pct", st.pct);
    const c = st.coupons[0], rec = !!(l.reward && c);
    $("[data-show-if=reward]").hidden = !rec;
    $("[data-show-if=noreward]").hidden = rec;
    bind("c-next", st.pct >= 100 ? "Tu as exploré toute la ville !" : `Prochain palier : ${palier(st.pct).pct} % · ${gain(palier(st.pct))}`);
    if (rec) { bind("c-rew", c.txt); bind("c-part", c.nom); bind("c-code", c.code); qrDans($("[data-qr=conf]"), c.code); }
  },

  recompenses() {
    const p = palier(st.pct), reste = Math.max(1, Math.ceil((p.pct - st.pct) / PAS));
    const actifs = st.coupons.filter(c => !c.used), passes = st.coupons.filter(c => c.used);
    $("[data-coupons]").innerHTML = (actifs.length ? actifs.map(c => `<article class="coupon" aria-label="Coupon ${c.nom}">
      <div class="c-top"><span class="p-ico" aria-hidden="true">%</span><span><small>${c.nom}</small><b>${c.txt}</b></span></div>
      <div class="c-qr" data-qr-code="${c.code}" role="img" aria-label="QR code du coupon ${c.code}"></div>
      <p class="c-code">${c.code}</p>
      <p class="fine center">Valable jusqu'au ${c.fin}. Présente le QR code en caisse.</p>
      <button class="btn wallet" data-action="wallet" data-nom="${c.nom}"><svg class="i" aria-hidden="true"><use href="#i-card"/></svg>Ajouter à Apple Wallet</button>
    </article>`).join("") : `<div class="empty"><svg class="i" aria-hidden="true"><use href="#i-gift"/></svg>
      <p><b>Prochain cadeau à ${p.pct} %</b><br>Tu en es à ${st.pct} % : encore ${reste} borne${reste > 1 ? "s" : ""} pour : ${gain(p)[0].toLowerCase() + gain(p).slice(1)}.</p>
      <button class="btn ghost" data-go="detail">Voir la borne du jour</button></div>`)
      + (passes.length ? `<ul class="list">` : "") + passes.map(c => `<li class="item used"><span class="p-ico off" aria-hidden="true">%</span><span class="grow"><b>${c.txt}</b><small>${c.nom} · utilisé le ${c.utilise}</small></span><span class="done todo">Utilisé</span></li>`).join("") + (passes.length ? "</ul>" : "");
    $$("[data-qr-code]").forEach(e => qrDans(e, e.dataset.qrCode));
    $("[data-list=paliers]").innerHTML = PALIERS.map(x => { const ok = st.pct >= x.pct; return `<li class="item">
      <span class="m-ico ${ok ? "m-bolt" : "m-off"}"><svg class="i" aria-hidden="true"><use href="#${ok ? "i-check" : "i-lock"}"/></svg></span>
      <span class="grow"><b>${x.pct} % · ${gain(x)}</b><small>${partenaire_(x.p).nom}${st.premium ? " · avantage Premium" : ` · <span class=\"pro-up\">Premium : ${x.proCourt[0].toLowerCase() + x.proCourt.slice(1)}</span>`}</small><span class="bar" aria-hidden="true"><i style="width:${Math.min(100, st.pct / x.pct * 100)}%"></i></span></span>
      <span class="done${ok ? "" : " todo"}">${ok ? "Débloqué" : `${st.pct}/${x.pct} %`}</span></li>`; }).join("");
    $("[data-list=partenaires]").innerHTML = PARTENAIRES.map(x => `<li class="item"><span class="p-ico" aria-hidden="true">%</span>
      <span class="grow"><b>${x.nom}</b><small>${offres(x)} · ${x.lieu}</small></span></li>`).join("");
  },

  saison() {
    const f = Math.min(saisonFaites(), saisonObjectif()), o = saisonObjectif(), p = saisonPct();
    bind("s-nom", SAISON.nom);
    bind("s-sub", `Thème ${SAISON.theme.toLowerCase()} · jusqu'au ${SAISON.finTxt} · fin dans ${finDans()} jours`);
    $("[data-s-jauge]").innerHTML = `<p class="s-big"><b>${f}</b>/${o} bornes de saison</p><span class="bar big" aria-hidden="true"><i style="width:${p}%"></i></span>
      <div class="s-paliers">${[["bronze", 30], ["argent", 60], ["or", 100]].map(([n, s]) => `<span class="${p >= s ? "ok" : ""}">${medaille(n)}<b>${n[0].toUpperCase() + n.slice(1)}</b><small>${s} %</small></span>`).join("")}</div>`;
    bind("s-rec", gain(SAISON.recompense)); bind("s-rec-p", `${partenaire_(SAISON.recompense.p).nom} · à ${o} bornes de saison`);
    $("[data-s-bornes]").innerHTML = SAISON.bornes.map(id => { const b = borne(id), ok = st.saison.valid[id]; return `<li><button data-borne="${id}">
      <span class="pin-ico${ok ? " ok" : ""}" aria-hidden="true">${b.n}</span><span class="grow"><b>${b.nom}</b><small>${b.quartier}${st.geo ? " · " + dist(b) : ""}</small></span>
      ${ok ? '<span class="done">Validée cette saison</span>' : '<svg class="i chev" aria-hidden="true"><use href="#i-chev"/></svg>'}</button></li>`; }).join("");
    const i = indices();
    $("[data-s-myst]").innerHTML = `<span class="pc-ico" aria-hidden="true"><svg class="i"><use href="#i-search"/></svg></span><span class="grow"><b>Borne mystère d'hiver</b>
      <small>${st.mystere.trouvee ? `Trouvée : tu es ${st.mystere.rang}e` : `${i} indice${i > 1 ? "s" : ""} sur 4 · chaque défi réussi en débloque un`}</small></span><svg class="i chev" aria-hidden="true"><use href="#i-chev"/></svg>`;
    $("#saison [data-carnet]").innerHTML = carnet();
  },

  mystere() {
    const n = st.mystere.trouvee ? 4 : indices(), fini = st.mystere.trouvee;
    bind("m-sub", fini ? "Bravo, tu as trouvé la borne cachée de la saison !" : `Chaque défi réussi débloque un indice. Fin de la saison dans ${finDans()} jours : avant la fin, les indices 1 et 2 seront donnés à tout le monde.`);
    const cartes = [
      ["Le quartier", `<p class="m-txt">${MYSTERE.quartier}</p>`],
      ["L'énigme", `<p class="m-txt">« ${MYSTERE.enigme} »</p>`],
      ["Vue floue du lieu", '<div class="m-map flou lmap" data-lmap="m-flou" aria-hidden="true"></div>'],
      ["La zone", '<div class="m-map lmap" data-lmap="m-zone" aria-hidden="true"></div><p class="fine">La borne est quelque part dans ce cercle de 200 m.</p>'],
    ];
    const verrou = k => `<p class="m-lock"><svg class="i" aria-hidden="true"><use href="#i-lock"/></svg>Réussis encore ${k - n} défi${k - n > 1 ? "s" : ""} pour le voir</p>`;
    $("[data-m-indices]").innerHTML = cartes.map(([t, c], k) => `<section class="card-a m-ind${k < n ? "" : " off"}"><h2><span class="m-num">${k + 1}</span>${t}</h2>${k < n ? c : verrou(k + 1)}</section>`).join("");
    $("[data-m-fin]").innerHTML = fini
      ? `<div class="reward"><div><small>Borne mystère trouvée</small><b>Tu es la ${st.mystere.rang}e personne à la trouver</b><small>Badge « Découvreur d'hiver n°${st.mystere.rang} » et coupon ajouté : ${gain(MYSTERE.recompense).toLowerCase()} chez ${partenaire_(MYSTERE.recompense.p).nom}.</small>
         <button class="link sm" data-go="recompenses">Voir mes récompenses</button></div></div>`
      : `<p class="sub center" role="status" aria-live="polite" data-bind="m-scan">Tu penses l'avoir trouvée ? Approche ton bracelet.</p><button class="btn" data-action="m-trouve">J'y suis : valider la borne mystère</button>`;
    if (n >= 3) carteReelle($("[data-lmap=m-flou]"), (g, m) => m.setView(MYSTERE.ll, 18));
    if (n >= 4) carteReelle($("[data-lmap=m-zone]"), (g, m) => {
      L.circle(MYSTERE.zone, { radius: 200, color: "#4a86f7", weight: 2, fillColor: "#4a86f7", fillOpacity: .15, interactive: false }).addTo(g);
      if (fini) L.marker(MYSTERE.ll, { interactive: false, icon: L.divIcon({ className: "", iconSize: [26, 26], iconAnchor: [13, 13], html: '<span class="pin-n ok">?</span>' }) }).addTo(g);
      m.fitBounds(L.latLng(MYSTERE.zone).toBounds(440));
    });
  },

  parcours() {
    const c = st.pc, boucle = c.type === "boucle";
    $$("[data-type]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.type === c.type)));
    const opts = v => `<option value="ici"${v === "ici" ? " selected" : ""}>Ma position</option>` + [...new Set(BORNES.map(b => b.quartier))].map(q =>
      `<optgroup label="${q}">${BORNES.filter(b => b.quartier === q).map(b => `<option value="${b.id}"${b.id === v ? " selected" : ""}>${b.nom}${st.done.includes(b.id) ? " ✓" : ""}</option>`).join("")}</optgroup>`).join("");
    $("#pc-dep").innerHTML = opts(c.dep); $("#pc-arr").innerHTML = opts(c.arr);
    $("[data-pc-arr]").hidden = boucle;
    bind("pc-dep-l", boucle ? "Départ et arrivée" : "Départ");
    $("#pc-km").value = c.km; bind("pc-km", `${c.km} km`);
    const p = st.parcours, res = $("[data-pc-res]");
    res.hidden = !p;
    if (!p) return;
    if (p.erreur) { res.innerHTML = `<p class="pc-err" role="alert">${p.erreur}</p>`; return; }
    const nouvelles = p.ids.filter((id, i) => id !== "ici" && !st.done.includes(id) && p.ids.indexOf(id) === i);
    const nom = id => id === "ici" ? "Ma position" : borne(id).nom;
    res.innerHTML = `<div class="map-big lmap" data-lmap="parcours" role="img" aria-label="Carte du parcours"></div>
      <dl class="stats"><div><dd>${fr(Math.round(p.m / 100) / 10)} km</dd><dt>objectif ${p.km} km</dt></div>
      <div><dd>${nouvelles.length}</dd><dt>borne${nouvelles.length > 1 ? "s" : ""} nouvelle${nouvelles.length > 1 ? "s" : ""}</dt></div>
      <div><dd>${duree(p.m)}</dd><dt>en courant</dt></div></dl>
      <p class="sub">+${nouvelles.length * PAS} % de La Rochelle explorée si tu valides toutes les bornes.</p>
      <ol class="list pc-list" aria-label="Étapes du parcours">${p.ids.map((id, i) => {
        const fin = i === p.ids.length - 1, deb = i === 0, neuf = nouvelles.includes(id) && p.ids.indexOf(id) === i;
        const d = deb ? "Départ" : metres(MATRICE.m[MI(p.ids[i - 1])][MI(id)]);
        return `<li class="item"><span class="pin-ico${neuf ? "" : " pc-pass"}" aria-hidden="true">${deb ? "D" : fin ? "A" : i}</span>
        <span class="grow"><b>${nom(id)}</b><small>${deb ? "Départ" : `${fin ? "Arrivée · " : ""}+${d}`}${id !== "ici" ? " · " + borne(id).quartier : ""}</small></span>
        ${neuf ? '<span class="done">Nouvelle</span>' : id !== "ici" && st.done.includes(id) ? '<span class="done todo">Validée</span>' : ""}</li>`; }).join("")}</ol>
      <button class="btn" data-action="pc-go">Démarrer le parcours</button>
      <p class="fine">Distances à pied réelles (OpenStreetMap). L'ordre des bornes est calculé pour en valider le plus possible dans ta distance.</p>`;
    const el = $("[data-lmap=parcours]"), ll = p.ids.map(id => id === "ici" ? ICI : borne(id).ll);
    carteReelle(el, async (g, m) => {
      zones(g);
      const ligne = L.polyline(ll, { color: "#4a86f7", weight: 4, dashArray: "2 8", lineCap: "round", interactive: false }).addTo(g); // en attendant le tracé par les rues
      if (p.ids.includes("ici")) moi(g);
      p.ids.forEach((id, i) => { if (id !== "ici" && p.ids.indexOf(id) === i) numero(g, borne(id), i ? (i === p.ids.length - 1 ? "A" : i) : "D", st.done.includes(id)); });
      m.fitBounds(L.latLngBounds(ll).pad(.12));
      try {
        const pts = await tracer(p.ids);
        if (!el.isConnected || st.parcours !== p) return;
        g.removeLayer(ligne);
        L.polyline(pts, { color: "#0e1626", weight: 8, opacity: .6, lineJoin: "round", interactive: false }).addTo(g).bringToBack();
        L.polyline(pts, { color: "#4a86f7", weight: 4, lineJoin: "round", lineCap: "round", interactive: false }).addTo(g);
      } catch (e) {} // hors connexion : on garde le trait pointillé entre les bornes
    }, { interactive: true });
  },

  trajet() {
    const b = borne(st.next), r = ROUTES[b.id], allure = st.mode === "pied" ? 12 : 6;
    const min = Math.max(1, Math.round(r.m / 1000 * allure));
    const arrivee = new Date(Date.now() + min * 6e4).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    bind("t-nom", b.nom); bind("t-min", `${min} min`); bind("t-info", `${metres(r.m)} · arrivée ${arrivee}`);
    $$("[data-mode]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.mode === (st.mode || "course"))));
    const txt = s => s[1].replace("la borne", b.nom);
    const ico = s => `<svg class="i${s[0] === "l" ? " flip" : ""}" aria-hidden="true"><use href="#i-${ICONE[s[0]]}"/></svg>`;
    $("[data-nav-ico]").innerHTML = ico(r.steps[0]);
    bind("n-txt", txt(r.steps[0]));
    bind("n-puis", r.steps[1] ? `Puis dans ${metres(r.steps[0][2])} : ${txt(r.steps[1]).toLowerCase()}` : "");
    $("[data-steps]").innerHTML = r.steps.map((s, i) => `<li><span class="st-ico">${ico(s)}</span>
      <span class="grow"><b>${txt(s)}</b><small>${i ? metres(r.steps[i - 1][2]) : "Départ"}</small></span></li>`).join("");
    const el = $("[data-lmap=trajet]");
    carteReelle(el, (g, m) => {
      zones(g); trace(g, b); moi(g); epingle(g, b, { jour: true });
      m.fitBounds(L.latLngBounds(r.pts), { paddingTopLeft: [16, 110], paddingBottomRight: [16, Math.round(el.clientHeight * .15)] });
    });
  },

  carte() {
    const done = st.done.length;
    bind("carte-sum", `${done} bornes validées · ${BORNES.length - done} à découvrir`);
    $$("[data-filtre]").forEach(f => f.setAttribute("aria-pressed", String(f.dataset.filtre === filtre)));
    const bornes = filtre === "partner" ? [] : BORNES.filter(b => filtre === "tout" || (filtre === "done") === st.done.includes(b.id))
      .sort((a, c) => route(a) - route(c));
    const parts = filtre === "tout" || filtre === "partner" ? PARTENAIRES : [];
    $("[data-list=bornes]").innerHTML = bornes.map(b => { const ok = st.done.includes(b.id); return `<li><button data-borne="${b.id}">
      <span class="pin-ico${ok ? " ok" : ""}" aria-hidden="true">${b.n}</span>
      <span class="grow"><b>${b.nom}</b><small>${b.quartier}${st.geo ? " · " + dist(b) : ""}${ok ? " · " + maitrise(b.id).nom.toLowerCase() : ""}</small></span>
      ${ok ? '<span class="done">Validée</span>' : '<svg class="i chev" aria-hidden="true"><use href="#i-chev"/></svg>'}</button></li>`; }).join("")
      + parts.map(p => `<li class="item"><span class="p-ico" aria-hidden="true">%</span><span class="grow"><b>${p.nom}</b><small>${offres(p)}</small></span></li>`).join("");
    carteReelle($("[data-lmap=carte]"), (g, m) => {
      zones(g);
      bornes.forEach(b => epingle(g, b, { jour: b.id === st.next, clic: true }));
      parts.forEach(p => partenaire(g, p));
      if (st.geo) moi(g);
      const pts = filtre === "partner" ? parts.map(p => p.ll) : [...bornes.map(b => b.ll), ...(st.geo ? [ICI] : [])]; // le partenaire (Beaulieu, 5 km) dézoomerait toute la ville
      if (pts.length > 1) m.fitBounds(L.latLngBounds(pts).pad(.08)); else if (pts.length) m.setView(pts[0], 14);
    }, { interactive: true });
  },

  defis() {
    $("#defis [data-saison-card]").innerHTML = saisonCarte();
    $("[data-list=defis]").innerHTML = DEFIS.map(d => {
      const f = Math.min(d.total, d.fait());
      if (d.premium && !st.premium) return `<li><button data-go="premium"><span class="grow"><b>${d.nom}</b><small>${d.info}</small><small class="fin">Défi exclusif Premium</small></span>
        <span class="lock-pill"><svg class="i" aria-hidden="true"><use href="#i-lock"/></svg>Premium</span></button></li>`;
      const corps = `<span class="grow"><b>${d.nom}</b><small>${d.info}</small>
        <span class="bar" aria-hidden="true"><i style="width:${f / d.total * 100}%"></i></span><small class="fin">${d.fin}</small></span>
        <span class="done${f >= d.total ? "" : " todo"}">${f >= d.total ? "Réussi" : `${f}/${d.total}`}</span>`;
      return d.action ? `<li><button data-action="${d.action}">${corps}</button></li>` : `<li class="item">${corps}</li>`;
    }).join("");
  },

  premium() {
    $("[data-offre]").innerHTML = OFFRE.map(([f, gratuit]) => `<tr><th scope="row">${f}</th>
      <td>${gratuit ? '<svg class="i y" aria-hidden="true"><use href="#i-check"/></svg><span class="sr">Inclus</span>' : '<span class="n" aria-hidden="true">—</span><span class="sr">Non inclus</span>'}</td>
      <td><svg class="i y" aria-hidden="true"><use href="#i-check"/></svg><span class="sr">Inclus</span></td></tr>`).join("");
    ctaPro();
    bind("pro-plan", st.plan === "mois" ? "Formule mensuelle, 3,99 € par mois." : "Formule annuelle, 29,99 € par an.");
  },

  analyse() {
    const id = METRIQUES[st.metrique] && METRIQUES[st.metrique].ico ? st.metrique : "energie", M = METRIQUES[id];
    const n = st.premium ? st.periode || 30 : 7, d = serie(id, n), moy = moyenne(d), auj = d[n - 1];
    bind("a-nom", M.nom);
    $("[data-a-ico]").style.background = M.c;
    $("[data-a-ico]").innerHTML = `<svg class="i" aria-hidden="true"><use href="#${M.ico}"/></svg>`;
    const ecart = moy ? (auj - moy) / moy * 100 : 0, classe = Math.abs(ecart) < 1 ? "" : (ecart > 0) === M.haut ? "bon" : "mal";
    const debut = new Date(Date.now() - (n - 1) * 864e5).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
    const seg = [7, 30, 90].map(p => `<button data-action="periode" data-p="${p}" aria-pressed="${p === n}">${!st.premium && p > 7 ? '<svg class="i" aria-hidden="true"><use href="#i-lock"/></svg><span class="sr">Premium : </span>' : ""}${p} jours</button>`).join("");
    let html = `<div class="a-today"><span>Aujourd'hui</span><b>${M.f(auj)}</b><span class="delta ${classe}">${classe ? `${pctTxt(ecart)} vs ta moyenne` : "Dans ta moyenne"}</span></div>
      <div class="seg a-seg" role="group" aria-label="Période">${seg}</div>
      ${graphe(d, M)}<div class="g-x"><span>${debut}</span><span>- - moyenne</span><span>aujourd'hui</span></div>
      <dl class="stats"><div><dd>${M.f(moy)}</dd><dt>moyenne</dt></div><div>${M.repos ? `<dd>${d.filter(v => v > 0).length}/${n}</dd><dt>jours actifs</dt>` : `<dd>${M.f(Math.min(...d))}</dd><dt>minimum</dt>`}</div><div><dd>${M.f(Math.max(...d))}</dd><dt>maximum</dt></div></dl>`;
    if (st.premium) {
      const d60 = serie(id, 60), m2 = moyenne(d60.slice(30)), evol = (m2 - moyenne(d60.slice(0, 30))) / moyenne(d60.slice(0, 30)) * 100;
      html += carteA('<svg class="i" aria-hidden="true"><use href="#i-star"/></svg>Ce que ça veut dire', `<p>${M.lecture(m2, evol)}</p>`) + M.plus();
    } else {
      html += `<div class="locked"><div class="locked-blur" aria-hidden="true">${graphe(serie(id, 30), M)}${carteA("Ce que ça veut dire", "<p>Ton analyse détaillée, expliquée simplement, chaque jour.</p>")}</div>
        <div class="locked-txt"><span class="pro-tag"><svg class="i" aria-hidden="true"><use href="#i-star"/></svg>MoveLocal Premium</span>
        <b>Analyse avancée</b><small>${M.teaser}</small><button class="btn" data-go="premium">Débloquer avec Premium</button></div></div>`;
    }
    $("[data-analyse]").innerHTML = html;
  },

  profil() {
    bind("prenom", st.prenom || "Manon");
    bind("initiale", (st.prenom || "M")[0].toUpperCase());
    bind("niveau-txt", st.niveau === "debut" ? "Je débute" : "Je cours déjà");
    bind("p-bornes", st.done.length); bind("p-km", fr(st.km)); bind("p-rew", st.coupons.length);
    bind("pro-txt", st.premium ? (st.plan === "mois" ? "Premium · mensuel" : "Premium · annuel") : "Plan standard · découvrir Premium");
    bind("p-dev", st.off ? "ML-2047 · désactivé à distance" : "ML-2047 · batterie 82 % · synchronisé il y a 2 min");
    $$("[data-dev]").forEach(e => { e.hidden = (e.dataset.dev === "off") !== !!st.off; });
    bind("lost-txt", st.off ? "Réactiver mon bracelet" : "Bracelet perdu ou volé ? Le désactiver");
    $$("[data-perm]").forEach(i => { i.checked = !!st[i.dataset.perm]; });
    $("[data-clair]").checked = st.theme === "clair";
    const tit = titres(), ors = BORNES.filter(b => (maitrise(b.id) || {}).c === "or").length;
    bind("p-maitrise", maitrisePct() + " %"); bind("p-or", ors); bind("p-leg", tit.length);
    $("#profil [data-carnet]").innerHTML = carnet();
    const badges = DEFIS.filter(d => d.fait() >= d.total).map(d => d.badge).concat(st.pct >= 100 ? ["La Rochelle complète"] : [], ors === BORNES.length ? ["Ville d'or"] : [],
      st.mystere.trouvee ? [`Découvreur d'hiver n°${st.mystere.rang}`] : [], st.carnet.filter(c => c.niveau).map(c => `${c.nom} · ${c.niveau}`), tit.map(b => `Légende · ${b.nom}`));
    $("[data-badges]").innerHTML = badges.length ? badges.map(n => `<span class="badge"><svg class="i" aria-hidden="true"><use href="#i-cup"/></svg>${n}</span>`).join("")
      : '<p class="fine">Réussis un défi pour gagner ton premier badge.</p>';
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
  async login() { // « J'ai déjà un compte » : connexion Apple simulée, compte de Manon (26 %)
    const c = await iosAlert({
      titre: "Se connecter avec Apple",
      msg: "Utiliser ton identifiant Apple pour te connecter à MoveLocal ?",
      boutons: ["Annuler", { txt: "Continuer", gras: true }],
    });
    if (c !== 1) return;
    st = { ...neuf(), prenom: "Manon", niveau: "confirme", ready: true, paired: true, sante: true, geo: true, proches: true, notifs: true,
      pct: MANON.length * PAS, done: [...MANON], next: "lanterne", semaine: 3, inscrit: "2026-06-02",
      valid: Object.fromEntries(MANON.map(id => [id, { horloge: 15, hotel: 4, marche: 3, sauveur: 2, chaine: 6, nicolas: 5 }[id] || 1])),
      saison: { id: SAISON.id, valid: { hotel: "2026-12-03", marche: "2026-12-06", horloge: "2026-12-09" } },
      carnet: [{ nom: "Automne 2026", niveau: "argent", n: 5, obj: 8 }],
      coupons: [coupon(PALIERS[1], 6), { ...coupon(PALIERS[0], 17), used: true, utilise: "24 novembre" }] };
    save(); go("accueil");
  },
  async "bt-ask"() {
    const ok = await iosAlert({
      titre: "« MoveLocal » souhaite utiliser le Bluetooth",
      msg: "Le Bluetooth relie ton bracelet MoveLocal à l'app pour synchroniser tes pas, ton cœur, ton sommeil et tes bornes.",
      boutons: ["Ne pas autoriser", { txt: "OK", gras: true }],
    });
    if ($("#appairage").classList.contains("on") && ok !== null) setPair(ok ? "recherche" : "refus");
  },
  "bt-settings"() { setPair("recherche"); }, // iOS ne repose jamais la question : l'utilisateur passe par Réglages
  "bt-search"() { setPair("recherche"); },
  "bt-fail"() { timers.forEach(clearTimeout); setPair("echec"); },
  "bt-connect"() { st.paired = true; save(); setPair("connecte"); },
  async "sante-ask"() { const ok = await iosSante(); if (ok === null) return; st.sante = ok; save(); go("position"); },
  "sante-later"() { st.sante = false; save(); go("position"); },
  async "sante-home"() { const ok = await iosSante(); if (ok === null) return; st.sante = ok; save(); RENDER.accueil(); },
  async "geo-ask"() {
    const choix = await iosAlert({
      titre: "Autoriser « MoveLocal » à utiliser votre position ?",
      msg: "Ta position sert à afficher les bornes autour de toi et l'itinéraire jusqu'à la prochaine.",
      carte: true,
      boutons: ["Autoriser une fois", "Autoriser lorsque l'app est active", "Ne pas autoriser"],
    });
    if (choix === null) return;
    st.geo = choix < 2; save();
    if (await demandeProches() === null) return;
    go("notifs");
  },
  "geo-later"() { st.geo = false; save(); go("notifs"); },
  async "notif-ask"() {
    const choix = await iosAlert({
      titre: "« MoveLocal » souhaite vous envoyer des notifications",
      msg: "Les notifications peuvent inclure des alertes, des sons et des pastilles d'icônes. Celles-ci peuvent être configurées dans Réglages.",
      boutons: ["Ne pas autoriser", { txt: "Autoriser", gras: true }],
    });
    if (choix === null) return;
    st.notifs = choix === 1; save(); go("premium");
  },
  "notif-later"() { st.notifs = false; save(); go("premium"); },
  "pro-skip"() { pret(); },
  inscription() { // « Commencer » = nouveau compte : on repart de zéro (en gardant le thème)
    if (st.ready) { const theme = st.theme; st = neuf(); st.theme = theme; save(); }
    go("bienvenue");
  },
  async "pro-buy"() {
    const mois = $('input[name="plan"]:checked').value === "mois";
    const choix = await iosAlert({
      titre: "Confirmer ton abonnement",
      msg: `MoveLocal Premium, ${mois ? "3,99 € par mois" : "29,99 € par an"}. Renouvellement automatique, résiliable à tout moment dans Réglages.`,
      boutons: ["Annuler", { txt: "S'abonner", gras: true }],
    });
    if (choix !== 1) return;
    st.premium = true; st.plan = mois ? "mois" : "an"; save();
    document.body.classList.toggle("is-pro", true);
    if (!st.ready) return pret(); // étape 6 de l'inscription : on entre dans l'app
    RENDER.premium();
  },
  async "pro-manage"() {
    const c = await iosAlert({
      titre: "MoveLocal Premium",
      msg: (st.plan === "mois" ? "Formule mensuelle, 3,99 € par mois." : "Formule annuelle, 29,99 € par an.") + " Si tu résilies, tu gardes la carte, les bornes et tes récompenses.",
      boutons: [{ txt: "Résilier Premium", rouge: true }, { txt: "Garder Premium", gras: true }],
    });
    if (c !== 0) return;
    st.premium = false; save(); document.body.classList.toggle("is-pro", false); RENDER.premium();
  },
  restore() {
    iosAlert({ titre: "Restaurer mes achats", msg: st.premium ? "Ton abonnement Premium est déjà actif." : "Aucun abonnement à restaurer pour cet identifiant Apple.", boutons: [{ txt: "OK", gras: true }] });
  },
  async parrain() {
    const code = "MOVE-" + (st.prenom || "AMI").normalize("NFD").replace(/[^A-Za-z]/g, "").toUpperCase().slice(0, 6);
    const txt = `Rejoins-moi sur MoveLocal avec mon code ${code} et viens courir dans La Rochelle.`;
    if (navigator.share && !matchMedia("(min-width:640px) and (hover:hover) and (pointer:fine)").matches) { try { await navigator.share({ title: "MoveLocal", text: txt }); return; } catch (e) { if (e.name === "AbortError") return; } }
    iosAlert({ titre: "Ton code de parrainage", msg: `${code} · partage-le : −10 € pour chaque ami qui rejoint MoveLocal.`, boutons: [{ txt: "OK", gras: true }] });
  },
  wallet(t) {
    iosAlert({ titre: "Ajouté à Cartes", msg: `Ton coupon ${t.dataset.nom} est dans l'app Cartes (Wallet), prêt à être présenté en caisse.`, boutons: [{ txt: "OK", gras: true }] });
  },
  async lost() {
    if (st.off) { st.off = false; save(); return RENDER.profil(); }
    const c = await iosAlert({
      titre: "Désactiver le bracelet ML-2047 ?",
      msg: "Il ne pourra plus valider de borne ni utiliser tes coupons. Ta progression reste sauvegardée dans ton compte.",
      boutons: ["Annuler", { txt: "Désactiver", rouge: true }],
    });
    if (c !== 1) return;
    st.off = true; save(); RENDER.profil();
  },
  async yaller() {
    if (!st.geo) {
      const c = await iosAlert({
        titre: "Autoriser « MoveLocal » à utiliser votre position ?",
        msg: "Ta position sert à tracer l'itinéraire jusqu'à la borne.",
        carte: true,
        boutons: ["Autoriser une fois", "Autoriser lorsque l'app est active", "Ne pas autoriser"],
      });
      if (c === null) return;
      st.geo = c < 2; save();
      if (!st.geo) { if (!st.proches) await demandeProches(); return go("borne"); } // sans position : on va directement au scan
    }
    if (!st.proches && await demandeProches() === null) return;
    go("trajet");
  },
  analyse(t) { st.metrique = t.dataset.m; save(); go("analyse"); },
  async "m-trouve"(btn) {
    if (!st.proches && !(await demandeProches())) return;
    btn.disabled = true; bind("m-scan", "Scan en cours… garde ton bracelet contre la borne.");
    later(() => {
      st.mystere = { trouvee: true, rang: MYSTERE.deja + 1, le: auj() };
      st.coupons.unshift(coupon(MYSTERE.recompense)); save();
      if (navigator.vibrate) navigator.vibrate([60, 40, 120]);
      RENDER.mystere();
    }, 1600);
  },
  "pc-type"(t) { st.pc.type = t.dataset.type; st.parcours = null; save(); RENDER.parcours(); },
  "pc-creer"() {
    const { type, dep, km } = st.pc, arr = type === "boucle" ? dep : st.pc.arr;
    const r = creerParcours(dep, arr, km * 1000);
    st.parcours = r.ids ? { ids: r.ids, m: r.m, km, type } : { erreur: r.erreur };
    save(); RENDER.parcours();
    $("[data-pc-res]").scrollIntoView({ behavior: "smooth", block: "start" });
  },
  "pc-go"() { // départ = ta position : direction la 1re borne ; sinon on te guide d'abord jusqu'à la borne de départ
    const p = st.parcours, b = p.ids[0] === "ici" ? suiteParcours() : borne(p.ids[0]);
    st.next = (b || prochaine()).id; save(); go("trajet");
  },
  periode(t) { const p = +t.dataset.p; if (p > 7 && !st.premium) return go("premium"); st.periode = p; save(); RENDER.analyse(); },
  mode(t) { st.mode = t.dataset.mode; save(); RENDER.trajet(); },
  back() { if (prevId) history.back(); else go("accueil"); },
  filtre(t) { filtre = t.dataset.filtre; RENDER.carte(); },
  aide() { $("#aide").showModal(); },
  close() { $("#aide").close(); },
  scan(btn) {
    const scr = $("#borne");
    if (st.off) return bind("scan-msg", "Ton bracelet est désactivé : réactive-le dans Profil.");
    if (!st.proches) {
      bind("scan-msg", "Autorise les appareils à proximité pour que le bracelet détecte la borne.");
      return demandeProches().then(ok => { if (ok) { bind("scan-msg", ""); ACTIONS.scan(btn); } });
    }
    if (st.vjour[st.next] === auj()) return bind("scan-msg", "Déjà validée aujourd'hui. Reviens un autre jour : chaque jour compte pour la maîtrise.");
    btn.disabled = true; scr.classList.add("scan");
    bind("scan-msg", "Scan en cours… le bracelet vérifie que tu es à pied ou en course.");
    later(() => {
      const b = st.next, neuf = !st.done.includes(b), avant = st.pct, nivAvant = maitrise(b), indAvant = indices(), objectif = saisonObjectif(), saisAvant = saisonFaites();
      if (neuf) { st.done.push(b); st.pct = Math.min(100, st.pct + PAS); st.semaine += 1; }
      st.valid[b] = (st.valid[b] || 0) + 1; st.vjour[b] = auj();
      const sais = SAISON.bornes.includes(b) && !st.saison.valid[b];
      if (sais) st.saison.valid[b] = auj();
      const gagnes = neuf ? PALIERS.filter(x => avant < x.pct && st.pct >= x.pct) : [];
      gagnes.forEach(x => st.coupons.unshift(coupon(x)));
      const finSaison = sais && saisAvant < objectif && saisonFaites() >= objectif; // objectif de saison atteint : récompense de saison
      if (finSaison) st.coupons.unshift(coupon(SAISON.recompense));
      const reward = gagnes.length > 0 || finSaison, niv = maitrise(b);
      st.next = (suiteParcours() || prochaine()).id;
      st.last = { id: b, reward, neuf, n: st.valid[b], niveau: niv !== nivAvant ? niv.nom : null, saison: sais, indice: !st.mystere.trouvee && indices() > indAvant }; save();
      if (navigator.vibrate) navigator.vibrate([60, 40, 120]);
      go("confirmation");
    }, 1600);
  },
  export() {
    const blob = new Blob([JSON.stringify({ app: "MoveLocal", exporte_le: new Date().toISOString(), donnees: st }, null, 2)], { type: "application/json" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "movelocal-mes-donnees.json" });
    a.click(); URL.revokeObjectURL(a.href);
  },
  restart() { // bouton à côté du téléphone (ordinateur) : tout effacer et revoir le parcours complet
    timers.forEach(clearTimeout); st = neuf(); save(); fermerIos(); filtre = "tout";
    $("#carousel").scrollLeft = 0; if ($("#aide").open) $("#aide").close();
    go("lancement", true);
  },
  async reset() {
    const c = await iosAlert({
      titre: "Supprimer ton compte ?",
      msg: "Ta progression, tes coupons et tes données seront effacés. Cette action est définitive.",
      boutons: ["Annuler", { txt: "Supprimer", rouge: true }],
    });
    if (c !== 1) return;
    st = neuf(); save(); go("lancement");
  },
};
// Fin de l'onboarding : la borne du jour dépend du profil (débutant : la plus proche ; confirmé : la Lanterne)
// Autorisation « Appareils à proximité » : le bracelet détecte les bornes NFC et se connecte au téléphone en Bluetooth.
async function demandeProches() {
  const c = await iosAlert({
    titre: "Autoriser « MoveLocal » à trouver les appareils à proximité ?",
    msg: "Ton bracelet s'en sert pour détecter les bornes NFC autour de toi et les valider d'un geste.",
    boutons: ["Ne pas autoriser", { txt: "Autoriser", gras: true }],
  });
  if (c === null) return null;
  st.proches = c === 1; save();
  return st.proches;
}

function pret() { st.ready = true; st.inscrit = auj(); st.next = st.niveau === "debut" ? plusProche().id : "lanterne"; save(); go("accueil"); }
const prochaine = () => st.niveau === "debut" ? plusProche() : (BORNES.find(x => !st.done.includes(x.id)) || BORNES[0]);
const CODE = { ernest: "GLACE", yelo: "VELO", intersport: "INTER", paix: "CAFE" };
function coupon(x, jours = 0) { // jours : coupon obtenu il y a n jours (compte existant)
  const date = n => new Date(Date.now() + n * 864e5).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  return { p: x.p, nom: partenaire_(x.p).nom, txt: gain(x), code: `ML-${CODE[x.p]}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`, fin: date(30 - jours), used: false };
}
const offres = p => PALIERS.filter(x => x.p === p.id).map(x => `${x.court} à ${x.pct} %`).join(", ");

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
$("#pc-dep").addEventListener("change", e => { st.pc.dep = e.target.value; if (st.pc.type === "boucle") st.pc.arr = st.pc.dep; st.parcours = null; save(); RENDER.parcours(); });
$("#pc-arr").addEventListener("change", e => { st.pc.arr = e.target.value; st.parcours = null; save(); RENDER.parcours(); });
$("#pc-km").addEventListener("input", e => { st.pc.km = +e.target.value; bind("pc-km", `${st.pc.km} km`); });
$("#pc-km").addEventListener("change", () => { st.parcours = null; save(); $("[data-pc-res]").hidden = true; });
$$("[data-perm]").forEach(i => i.addEventListener("change", () => { st[i.dataset.perm] = i.checked; save(); }));
const theme = () => { document.documentElement.dataset.theme = st.theme === "clair" ? "light" : "dark"; };
$("[data-clair]").addEventListener("change", e => { st.theme = e.target.checked ? "clair" : "sombre"; save(); theme(); teinte(st.theme === "clair" ? "#f5f7fb" : "#0e1626"); });
theme();

// Points du carrousel
$("#carousel").addEventListener("scroll", e => {
  const i = Math.round(e.target.scrollLeft / e.target.clientWidth);
  $$(".pager i").forEach((d, j) => d.classList.toggle("on", i === j));
}, { passive: true });

/* ---------- Alertes système iOS (simulées : l'app native les déclenchera pour de vrai) ---------- */
let iosFin = null; // promesse en cours : résolue à null si on quitte l'écran sans répondre
function fermerIos() {
  const l = $("#ios"); if (!l || l.hidden) return;
  l.hidden = true; l.innerHTML = ""; figer(false);
  if (iosFin) { const f = iosFin; iosFin = null; f(null); }
}
const figer = on => $$(".scr,.tabs").forEach(e => { e.inert = on; });
function ouvrirIos(html, onClick) {
  return new Promise(res => {
    const l = $("#ios");
    iosFin = res;
    l.innerHTML = html; l.hidden = false; figer(true);
    l.onclick = e => {
      const r = onClick(e); if (r === undefined) return;
      iosFin = null; l.hidden = true; l.innerHTML = ""; figer(false); res(r);
    };
    const b = $("button:not([disabled])", l); if (b) b.focus();
  });
}
// boutons : texte ou { txt, gras }. Résout l'index du bouton touché.
function iosAlert({ titre, msg, carte = false, boutons }) {
  const btn = boutons.map((b, i) => `<button data-i="${i}"${b.gras ? ' class="b"' : b.rouge ? ' class="r"' : ""}>${b.txt || b}</button>`).join("");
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
// Couleur de la page derrière la barre d'état et la barre d'outils de Safari (theme-color pour les anciens iOS)
function teinte(c) { $('meta[name="theme-color"]').content = c; document.documentElement.style.setProperty("--page", c); }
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
  try { await chargerLeaflet(); } catch (e) { el.innerHTML = '<p class="map-off">Carte indisponible hors connexion.</p>'; return; }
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

/* ---------- Distances réelles depuis la position (IAE) ---------- */
function km(a, b) { // distance à vol d'oiseau × 1,25 pour les détours des rues (estimation)
  const r = Math.PI / 180, dLa = (b[0] - a[0]) * r, dLo = (b[1] - a[1]) * r;
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLo / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h)) * 1.25;
}
const route = b => ROUTES[b.id] ? ROUTES[b.id].m / 1000 : km(ICI, b.ll); // km par les rues (itinéraire réel)
const metres = m => m < 1000 ? Math.round(m / 10) * 10 + " m" : fr(Math.round(m / 100) / 10) + " km";
const dist = b => metres(route(b) * 1000);
const minutes = (b, allure) => Math.max(1, Math.round(route(b) * allure)); // allure en min/km : 6 en courant, 12 à pied
const plusProche = () => BORNES.filter(b => !st.done.includes(b.id)).sort((a, c) => route(a) - route(c))[0] || BORNES[0];
const trajet = b => st.geo ? `${dist(b)} · ${minutes(b, 6)} min en courant` : `${b.quartier} · position désactivée`;
const plan = b => st.niveau === "debut" ? `Boucle découverte de ${fr(Math.round(route(b) * 20) / 10)} km aller-retour` : "À glisser dans ta sortie longue";

/* ---------- Saison, maîtrise, borne mystère ---------- */
const auj = () => new Date().toISOString().slice(0, 10);
const ecart = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5); // jours entre deux dates
const finDans = () => Math.max(0, ecart(auj(), SAISON.fin));
const saisonFaites = () => SAISON.bornes.filter(id => st.saison.valid[id]).length;
const saisonObjectif = () => { // arrivé en cours de saison : objectif calculé sur le temps restant
  const total = ecart(SAISON.debut, SAISON.fin), reste = ecart(st.inscrit && st.inscrit > SAISON.debut ? st.inscrit : SAISON.debut, SAISON.fin);
  return Math.max(3, Math.min(SAISON.objectif, Math.ceil(SAISON.objectif * reste / total)));
};
const saisonPct = () => Math.min(100, Math.round(saisonFaites() / saisonObjectif() * 100));
const saisonNiveau = p => p >= 100 ? "or" : p >= 60 ? "argent" : p >= 30 ? "bronze" : null;
const maitrise = id => NIVEAUX.find(x => (st.valid[id] || 0) >= x.n);
const prochainNiveau = id => { const v = st.valid[id] || 0, x = [...NIVEAUX].reverse().find(n => n.n > v); return x ? { ...x, reste: x.n - v } : null; };
const maitrisePct = () => Math.round(BORNES.reduce((s, b) => s + ({ or: 3, argent: 2, bronze: 1 }[(maitrise(b.id) || {}).c] || 0), 0) / (BORNES.length * 3) * 100);
const defisReussis = () => DEFIS.filter(d => (!d.premium || st.premium) && d.fait() >= d.total).length;
const indices = () => Math.min(4, Math.max(defisReussis(), finDans() <= 14 ? 2 : finDans() <= 21 ? 1 : 0)); // fin de saison : indices 1 et 2 pour tous
const medaille = c => `<span class="medal ${c || "aucun"}" aria-hidden="true"><svg class="i"><use href="#i-medal"/></svg></span>`;
const PSEUDOS = ["Lucas.R", "Camille_17", "Ines.LR", "Hugo.court", "Lea.Minimes", "Nathan17", "Chloe.run", "Yanis_LR", "Manu.trail", "Sarah.B", "Tom.Pallice", "Jade.LR"];
function legendes(id) { // top des passages sur 90 jours glissants, quelle que soit la vitesse (autres coureurs simulés dans le prototype)
  let s = [...id].reduce((x, c) => (x * 31 + c.charCodeAt(0)) >>> 0, 7);
  const r = () => (s = (Math.imul(s, 1103515245) + 12345) >>> 0) / 4294967296;
  const top = PSEUDOS.map(p => [p, 1 + Math.floor(r() * 14), false]);
  if (st.classement && st.valid[id]) top.push(["Toi", st.valid[id], true]);
  return top.sort((x, y) => y[1] - x[1] || (y[2] ? 1 : 0) - (x[2] ? 1 : 0));
}
const titres = () => BORNES.filter(b => st.valid[b.id] && legendes(b.id)[0][2]);
function saisonCarte() {
  const f = Math.min(saisonFaites(), saisonObjectif()), o = saisonObjectif(), p = saisonPct(), niv = saisonNiveau(p), i = indices();
  return `<button class="saison-card" data-go="saison"><span class="s-ico" aria-hidden="true"><svg class="i"><use href="#i-snow"/></svg></span>
    <span class="grow"><small class="eyebrow">${SAISON.court} · fin dans ${finDans()} jours</small><b>${f}/${o} bornes de saison${niv ? ` · badge ${niv}` : ""}</b>
    <span class="bar" aria-hidden="true"><i style="width:${p}%"></i></span>
    <small>${st.mystere.trouvee ? "Borne mystère trouvée !" : `Borne mystère : ${i} indice${i > 1 ? "s" : ""} sur 4`}</small></span>
    <svg class="i chev" aria-hidden="true"><use href="#i-chev"/></svg></button>`;
}
const carnet = () => [{ nom: SAISON.nom, niveau: saisonNiveau(saisonPct()), n: Math.min(saisonFaites(), saisonObjectif()), obj: saisonObjectif(), encours: true }, ...st.carnet]
  .map(c => `<li class="item">${medaille(c.niveau)}<span class="grow"><b>${c.nom}</b><small>${c.n}/${c.obj} bornes${c.encours ? ` · fin dans ${finDans()} jours` : ""}</small></span>
    <span class="done${c.niveau ? "" : " todo"}">${c.niveau ? "Badge " + c.niveau : c.encours ? "En cours" : "Pas de badge"}</span></li>`).join("");

/* ---------- Créateur de parcours ----------
   Problème : passer par le plus de bornes non validées possible sans dépasser la distance voulue.
   Méthode : insertion la moins coûteuse (on ajoute la borne qui rallonge le moins le parcours, tant que ça rentre),
   puis 2-opt (on décroise le tracé) après chaque ajout pour regagner de la marge. Distances : MATRICE (routes.js). */
const MI = id => MATRICE.ids.indexOf(id);
function creerParcours(dep, arr, budget) {
  const D = MATRICE.m, s = MI(dep), e = MI(arr), max = budget * 1.03; // 3 % de tolérance
  const long = t => t.slice(1).reduce((x, n, i) => x + D[t[i]][n], 0);
  if (D[s][e] > max) return { erreur: `Ces deux points sont à ${metres(D[s][e])} à pied : augmente la distance ou rapproche l'arrivée.` };
  const t = [s, e], libres = new Set(MATRICE.ids.map((id, i) => i).filter(i => i && i !== s && i !== e && !st.done.includes(MATRICE.ids[i])));
  if (!libres.size) return { erreur: "Tu as déjà validé toutes les bornes. Bravo !" };
  let lg = long(t);
  for (;;) {
    let best = null;
    for (const c of libres) for (let k = 0; k < t.length - 1; k++) {
      const d = D[t[k]][c] + D[c][t[k + 1]] - D[t[k]][t[k + 1]];
      if (lg + d <= max && (!best || d < best.d)) best = { c, k, d };
    }
    if (!best) break;
    t.splice(best.k + 1, 0, best.c); libres.delete(best.c);
    for (let mieux = true; mieux;) { // 2-opt
      mieux = false;
      for (let i = 1; i < t.length - 2; i++) for (let j = i + 1; j < t.length - 1; j++) {
        const u = [...t.slice(0, i), ...t.slice(i, j + 1).reverse(), ...t.slice(j + 1)];
        if (long(u) < long(t) - 1) { t.splice(0, t.length, ...u); mieux = true; }
      }
    }
    lg = long(t);
  }
  if (t.length === 2) return { erreur: `Aucune borne nouvelle ne rentre dans ${metres(budget)} : augmente un peu la distance.` };
  return { ids: t.map(i => MATRICE.ids[i]), m: lg };
}
const duree = m => { const n = Math.round(m / 1000 * 6); return n < 60 ? `${n} min` : hm(n); }; // allure course : 6 min/km
const suiteParcours = () => st.parcours && st.parcours.ids ? st.parcours.ids.filter(id => id !== "ici" && !st.done.includes(id)).map(borne)[0] : null;
// Tracé par les rues : Valhalla (serveur public OpenStreetMap, profil piéton sans passeur), 10 points max par demande
const traces = {};
async function tracer(ids) {
  const cle = ids.join(">");
  if (traces[cle]) return traces[cle];
  const ll = ids.map(id => id === "ici" ? ICI : borne(id).ll), pts = [];
  for (let k = 0; k < ll.length - 1; k += 9) {
    const q = { locations: ll.slice(k, k + 10).map(([lat, lon]) => ({ lat, lon })), costing: "pedestrian",
      costing_options: { pedestrian: { use_ferry: 0 } }, directions_type: "none" };
    const r = await fetch("https://valhalla1.openstreetmap.de/route?json=" + encodeURIComponent(JSON.stringify(q)));
    if (!r.ok) throw new Error(r.status);
    (await r.json()).trip.legs.forEach(l => pts.push(...poly6(l.shape)));
  }
  return traces[cle] = pts;
}
function poly6(s) { // décode une polyligne encodée (précision 6 chiffres)
  const pts = []; let i = 0, la = 0, lo = 0;
  while (i < s.length) {
    for (const k of [0, 1]) {
      let r = 0, sh = 0, b;
      do { b = s.charCodeAt(i++) - 63; r |= (b & 31) << sh; sh += 5; } while (b >= 32);
      const v = r & 1 ? ~(r >> 1) : r >> 1;
      if (k) lo += v; else la += v;
    }
    pts.push([la / 1e6, lo / 1e6]);
  }
  return pts;
}

/* ---------- Cartes de l'app (Leaflet + OpenStreetMap, thème sombre) ---------- */
let filtre = "tout";
async function carteReelle(el, dessin, { interactive = false } = {}) {
  try { await chargerLeaflet(); } catch (e) { el.innerHTML = '<p class="map-off">Carte indisponible hors connexion.</p>'; return; }
  if (!el.isConnected) return;
  let m = el._map;
  if (!m) {
    m = el._map = L.map(el, { zoomControl: false, dragging: interactive, scrollWheelZoom: interactive, doubleClickZoom: interactive,
      touchZoom: interactive, boxZoom: false, keyboard: interactive });
    m.attributionControl.setPrefix(false);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(m);
    el._couche = L.layerGroup().addTo(m);
  }
  m.invalidateSize();
  el._couche.clearLayers();
  dessin(el._couche, m);
}
const moi = g => {
  L.circleMarker(ICI, { radius: 18, stroke: false, fillColor: "#4a86f7", fillOpacity: .22, interactive: false }).addTo(g);
  L.circleMarker(ICI, { radius: 7, color: "#fff", weight: 3, fillColor: "#4a86f7", fillOpacity: 1, interactive: false }).addTo(g);
};
// « La carte qui se colore » : chaque borne validée colorie son quartier
const zones = g => BORNES.filter(b => st.done.includes(b.id)).forEach(b =>
  L.circle(b.ll, { radius: 230, stroke: false, fillColor: "#4a86f7", fillOpacity: .24, interactive: false }).addTo(g));
const ICONE = { up: "up", l: "turn", r: "turn", flag: "flag", round: "round", uturn: "uturn" };
const trace = (g, b) => { // itinéraire réel par les rues (routes.js), trait droit en secours
  const pts = ROUTES[b.id] ? ROUTES[b.id].pts : [ICI, b.ll];
  L.polyline(pts, { color: "#0e1626", weight: 9, opacity: .7, lineJoin: "round", interactive: false }).addTo(g);
  L.polyline(pts, { color: "#4a86f7", weight: 5, lineJoin: "round", lineCap: "round", interactive: false }).addTo(g);
};
function epingle(g, b, { jour = false, clic = false } = {}) {
  const ok = st.done.includes(b.id);
  const mk = L.marker(b.ll, { interactive: clic, keyboard: clic, title: b.nom, alt: b.nom, zIndexOffset: jour ? 1000 : 0,
    icon: L.divIcon({ className: "", iconSize: [30, 30], iconAnchor: [15, 15],
      html: `<span class="pin${ok ? " ok" : ""}${jour ? " jour" : ""}">${ok ? '<svg class="i"><use href="#i-check"/></svg>' : ""}</span>` }) }).addTo(g);
  if (clic) mk.on("click", () => { st.next = b.id; save(); go("detail"); });
}
const numero = (g, b, n, ok) => L.marker(b.ll, { title: b.nom, alt: b.nom, keyboard: false, // n = place dans le parcours ; vert = déjà validée
  icon: L.divIcon({ className: "", iconSize: [26, 26], iconAnchor: [13, 13], html: `<span class="pin-n${ok ? " ok" : ""}">${n}</span>` }) }).addTo(g);
const partenaire = (g, p) => L.marker(p.ll, { zIndexOffset: 500, interactive: false, title: p.nom,
  icon: L.divIcon({ className: "", iconSize: [30, 30], iconAnchor: [15, 15], html: '<span class="pin part">%</span>' }) }).addTo(g);

/* ---------- QR code réel du coupon (bibliothèque qrcode-generator, chargée à la demande) ---------- */
const QRLIB = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js";
let qrlib = null;
function qrDans(el, txt) {
  qrlib = qrlib || new Promise((ok, ko) => document.head.append(Object.assign(document.createElement("script"), { src: QRLIB, onload: ok, onerror: () => { qrlib = null; ko(); } })));
  qrlib.then(() => { const q = qrcode(0, "M"); q.addData(txt); q.make(); el.innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); })
    .catch(() => { el.innerHTML = qr(); });
}

/* ---------- Santé du jour (valeurs simulées) ---------- */
function donut(pct) {
  return `<svg viewBox="0 0 88 88"><circle cx="44" cy="44" r="37" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="9"/>
  <circle class="arc" cx="44" cy="44" r="37" fill="none" stroke="#8cb0ff" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="${pct} 100" transform="rotate(-90 44 44)"/>
  <text x="44" y="51" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">${pct}\u00a0%</text></svg>`;
}
function mini([type, d], c) {
  if (type === "spark") {
    const mn = Math.min(...d), mx = Math.max(...d);
    const pts = d.map((v, i) => `${i * 100 / (d.length - 1)},${26 - (v - mn) / (mx - mn || 1) * 22}`).join(" ");
    return `<svg class="mini" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
  }
  if (type === "bars") {
    const mx = Math.max(...d);
    return `<svg class="mini" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">${d.map((v, i) => { const h = Math.max(2, v / mx * 28);
      return `<rect x="${i * 14.6}" y="${30 - h}" width="9" height="${h}" fill="${c}" opacity="${i === d.length - 1 ? 1 : .4}"/>`; }).join("")}</svg>`;
  }
  if (type === "phases") return `<span class="phases" aria-hidden="true">${d.map((p, i) => `<i style="flex:${p};background:${c};opacity:${[1, .6, .3][i]}"></i>`).join("")}</span>`;
  return `<span class="bar" aria-hidden="true"><i style="width:${Math.min(100, d * 100)}%;background:${c}"></i></span>`;
}
/* ---------- Analyse d'une métrique (valeurs simulées, stables d'une ouverture à l'autre) ---------- */
const hm = v => { const t = Math.round(v); return `${Math.floor(t / 60)} h ${String(t % 60).padStart(2, "0")}`; };
const moyenne = d => d.reduce((a, b) => a + b, 0) / d.length;
const pctTxt = v => `${v > 0 ? "+" : "−"}${fr(Math.abs(Math.round(v)))} %`;
// base = moyenne récente ; pente = gain sur 90 jours ; amp = rythme de la semaine ; bruit = variation d'un jour ; repos = part de jours sans sortie
const METRIQUES = {
  energie: { nom: "Énergie", ico: "i-bolt", c: "#30d158", type: "ligne", base: 74, pente: 9, amp: 6, bruit: 10, auj: () => 78, f: v => Math.round(v) + " %", haut: true,
    teaser: "Ce qui fait monter ou baisser ton énergie, et ta tendance sur 30 et 90 jours.",
    lecture: (m, e) => `Ton énergie moyenne est de ${Math.round(m)} % sur 30 jours (${pctTxt(e)} par rapport au mois d'avant). Elle suit surtout ton sommeil : après une nuit de plus de 7 h 30, elle dépasse souvent 80 %.`,
    plus: () => carteA("Ce qui fait ton énergie", barresH([["Sommeil", 86, "#7d7aff", "Aide"], ["Variabilité cardiaque", 72, "#ff375f", "Aide"], ["Charge des 7 derniers jours", 58, "#ff9f0a", "Freine"]]))
      + carteA("Conseil du jour", "<p>Tu as bien récupéré : c'est un bon jour pour une sortie plus longue. La borne du Musée Maritime ajoute 1,5 km à ton parcours habituel.</p>") },
  sommeil: { nom: "Sommeil", ico: "i-moon", c: "#7d7aff", type: "ligne", base: 438, pente: 18, amp: 22, bruit: 50, auj: () => 452, f: hm, haut: true,
    teaser: "Tes phases de sommeil, ta régularité et ta dette de sommeil.",
    lecture: (m, e) => `Tu dors en moyenne ${hm(m)} par nuit sur 30 jours (${pctTxt(e)} par rapport au mois d'avant). Tes nuits sont plus régulières : tu te couches vers 23 h 18, à 24 minutes près.`,
    plus: () => carteA("Tes phases, en moyenne", barresH([["Léger", 52, "#7d7aff", "3 h 46"], ["Paradoxal", 24, "#7d7aff", "1 h 44"], ["Profond", 18, "#7d7aff", "1 h 18"], ["Éveillé", 6, "#9aa8c6", "26 min"]]))
      + carteA("Régularité", '<dl class="stats"><div><dd>23 h 18</dd><dt>coucher moyen</dt></div><div><dd>± 24 min</dd><dt>écart</dt></div><div><dd>−35 min</dd><dt>dette 7 j</dt></div></dl>') },
  fc: { nom: "FC au repos", ico: "i-heart", c: "#ff375f", type: "ligne", base: 55, pente: -3, amp: .8, bruit: 2, auj: () => 54, f: v => Math.round(v) + " bpm", haut: false,
    teaser: "Ta variabilité cardiaque, tes zones cardio et l'explication de tes chiffres.",
    lecture: (m, e) => `Ta fréquence cardiaque au repos est de ${Math.round(m)} bpm en moyenne sur 30 jours (${pctTxt(e)} par rapport au mois d'avant). Une FC au repos qui baisse doucement montre en général que ta forme progresse.`,
    plus: () => carteA("Variabilité cardiaque (VFC)", `<div class="a-mini"><b>58 <small>ms</small></b><span class="delta bon">+6 ms en 30 jours</span></div>${graphe(serie("vfc", 30), METRIQUES.vfc)}<p>Plus ta VFC est haute par rapport à ta moyenne, mieux ton corps a récupéré entre deux sorties.</p>`)
      + carteA("Tes zones cardio pendant les sorties (30 jours)", barresH([["Zone 1 · facile", 22, "#64d2ff", "22 %"], ["Zone 2 · endurance", 41, "#30d158", "41 %"], ["Zone 3 · tempo", 24, "#ffd60a", "24 %"], ["Zone 4 · seuil", 10, "#ff9f0a", "10 %"], ["Zone 5 · max", 3, "#ff375f", "3 %"]])) },
  vfc: { nom: "VFC", c: "#ff375f", type: "ligne", base: 54, pente: 8, amp: 2, bruit: 6, auj: () => 58, f: v => Math.round(v) + " ms", haut: true },
  pas: { nom: "Pas", ico: "i-run", c: "#ff9f0a", type: "barres", base: 8400, pente: 1500, amp: 2500, bruit: 3500, auj: () => st.pas, f: v => fr(Math.round(v / 10) * 10), haut: true,
    teaser: "Tes jours les plus actifs et ce que les bornes changent à ta semaine.",
    lecture: (m, e) => `Tu fais en moyenne ${fr(Math.round(m / 10) * 10)} pas par jour sur 30 jours (${pctTxt(e)} par rapport au mois d'avant). Les jours où tu valides une borne, tu fais environ 2 400 pas de plus.`,
    plus: () => carteA("Tes jours les plus actifs", semaine("pas")) },
  distance: { nom: "Distance", ico: "i-map", c: "#4a86f7", type: "barres", base: 4.8, pente: 1, amp: 2, bruit: 3, repos: .18, auj: () => st.km, f: v => fr(Math.round(v * 10) / 10) + " km", haut: true,
    teaser: "Ta distance par semaine, tes jours les plus actifs et l'effet des bornes.",
    lecture: (m, e) => `Tu parcours ${fr(Math.round(m * 70) / 10)} km par semaine en moyenne (${pctTxt(e)} par rapport au mois d'avant). Depuis que tu explores la ville, tes sorties sont plus longues : les bornes t'emmènent plus loin que ta boucle habituelle.`,
    plus: () => carteA("Tes jours les plus actifs", semaine("distance")) + carteA("Effet MoveLocal", `<dl class="stats"><div><dd>+1,8 km</dd><dt>par sortie avec borne</dt></div><div><dd>${st.done.length}</dd><dt>bornes validées</dt></div><div><dd>${new Set(st.done.map(b => borne(b).quartier)).size}</dd><dt>quartiers</dt></div></dl>`) },
  calories: { nom: "Calories actives", ico: "i-bolt", c: "#30d158", type: "barres", base: 430, pente: 50, amp: 110, bruit: 160, repos: .1, auj: () => 412, f: v => fr(Math.round(v)) + " kcal", haut: true,
    teaser: "Ta dépense sur 30 et 90 jours et tes jours les plus actifs.",
    lecture: (m, e) => `Tu dépenses en moyenne ${fr(Math.round(m))} kcal actives par jour sur 30 jours (${pctTxt(e)} par rapport au mois d'avant). Ton objectif de 500 kcal est atteint surtout les jours de sortie longue.`,
    plus: () => carteA("Tes jours les plus actifs", semaine("calories")) },
  minutes: { nom: "Minutes actives", ico: "i-chart", c: "#64d2ff", type: "barres", base: 35, pente: 6, amp: 14, bruit: 20, repos: .1, auj: () => 38, f: v => Math.round(v) + " min", haut: true,
    teaser: "Tes minutes actives sur 30 et 90 jours et ton intensité.",
    lecture: (m, e) => `Tu bouges ${Math.round(m)} minutes par jour en moyenne sur 30 jours (${pctTxt(e)} par rapport au mois d'avant), au-dessus des 30 minutes conseillées pour rester en forme.`,
    plus: () => carteA("Tes jours les plus actifs", semaine("minutes")) },
};
function serie(id, n) { // 90 jours simulés, le dernier = aujourd'hui
  const M = METRIQUES[id]; let s = [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, out = [];
  for (let i = 0; i < 90; i++) {
    let v = M.base - M.pente * (1 - i / 89) + M.amp * Math.sin(i * 2 * Math.PI / 7 + 1) + (r() - .5) * M.bruit;
    if (M.repos && r() < M.repos) v = 0;
    out.push(Math.max(0, v));
  }
  out[89] = M.auj();
  return out.slice(90 - n);
}
function graphe(d, M) {
  const W = 320, H = 140, n = d.length, mx = Math.max(...d) * 1.08, mn = M.type === "ligne" ? Math.min(...d) * .94 : 0;
  const y = v => H - 4 - (v - mn) / (mx - mn || 1) * (H - 12), moy = moyenne(d);
  let marks;
  if (M.type === "barres") {
    const w = W / n;
    marks = d.map((v, i) => `<rect x="${(i * w + w * .18).toFixed(1)}" y="${y(v).toFixed(1)}" width="${(w * .64).toFixed(1)}" height="${Math.max(0, H - 4 - y(v)).toFixed(1)}" rx="${Math.min(3, w * .3).toFixed(1)}" fill="${M.c}" opacity="${i === n - 1 ? 1 : .55}"/>`).join("");
  } else {
    const x = i => (i * (W - 6) / (n - 1)).toFixed(1), p = d.map((v, i) => `${x(i)},${y(v).toFixed(1)}`).join(" L");
    marks = `<path d="M${p} L${x(n - 1)},${H} L0,${H}Z" fill="${M.c}" opacity=".14"/><path d="M${p}" fill="none" stroke="${M.c}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${x(n - 1)}" cy="${y(d[n - 1]).toFixed(1)}" r="4.5" fill="${M.c}"/>`;
  }
  return `<svg class="g" viewBox="0 0 ${W} ${H}" role="img" aria-label="${M.nom} sur ${n} jours : moyenne ${M.f(moy)}, aujourd'hui ${M.f(d[n - 1])}">${marks}<line class="g-moy" x1="0" x2="${W}" y1="${y(moy).toFixed(1)}" y2="${y(moy).toFixed(1)}"/></svg>`;
}
const carteA = (titre, corps) => `<section class="card-a"><h2>${titre}</h2>${corps}</section>`;
const barresH = rows => rows.map(([l, p, c, v]) => `<div class="hb"><span>${l}</span><span class="bar" aria-hidden="true"><i style="width:${p}%;background:${c}"></i></span><em>${v}</em></div>`).join("");
function semaine(id) { // moyenne par jour de la semaine sur 4 semaines
  const d = serie(id, 28), M = METRIQUES[id], jours = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"], somme = Array(7).fill(0);
  d.forEach((v, i) => { somme[new Date(Date.now() - (27 - i) * 864e5).getDay()] += v / 4; });
  const ordre = [1, 2, 3, 4, 5, 6, 0], mx = Math.max(...somme), top = somme.indexOf(mx);
  return `<div class="week">${ordre.map(j => `<span><i style="height:${Math.max(4, somme[j] / mx * 100)}%;background:${M.c};opacity:${j === top ? 1 : .45}"></i>${jours[j].slice(0, 3)}.</span>`).join("")}</div>
    <p>Ton meilleur jour : le ${jours[top]}, avec ${M.f(mx)} en moyenne.</p>`;
}

function tuiles() {
  return [
    ["fc", "i-heart", "#ff375f", "FC au repos", "54", "bpm", "2 de moins que ta moyenne", ["spark", [57, 56, 57, 55, 56, 55, 54]]],
    ["sommeil", "i-moon", "#7d7aff", "Sommeil", "7 h 32", "", "Profond 1 h 24 · paradoxal 1 h 51", ["phases", [19, 57, 24]]],
    ["pas", "i-run", "#ff9f0a", "Pas", fr(st.pas), "", "Objectif 10 000", ["jauge", st.pas / 10000]],
    ["distance", "i-map", "#4a86f7", "Distance", fr(st.km), "km", "Dont 3,1 km en courant", ["bars", [3.2, 0, 6.1, 2.4, 0, 8.3, st.km]]],
    ["calories", "i-bolt", "#30d158", "Calories actives", "412", "kcal", "Objectif 500 kcal", ["jauge", .82]],
    ["minutes", "i-chart", "#64d2ff", "Minutes actives", "38", "min", "Objectif 30 min atteint", ["bars", [22, 0, 41, 18, 0, 52, 38]]],
  ].map(([id, ico, c, l, v, u, s, g]) => `<button class="tile" data-action="analyse" data-m="${id}" aria-label="${l} : ${v} ${u}. Voir l'analyse"><span class="t-h"><svg class="i" style="color:${c}" aria-hidden="true"><use href="#${ico}"/></svg>${l}</span>
    <b>${v}${u ? `<small> ${u}</small>` : ""}</b>${mini(g, c)}<em>${s}</em></button>`).join("");
}

/* ---------- Illustrations SVG ---------- */
function qr() {
  let s = 7, r = () => (s = (s * 9301 + 49297) % 233280) / 233280, c = "";
  const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#0f1a33"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#0f1a33"/>`;
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    const inFinder = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
    if (!inFinder && r() > 0.5) c += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  }
  return `<svg viewBox="-1 -1 23 23" shape-rendering="crispEdges"><rect x="-1" y="-1" width="23" height="23" fill="#fff"/><g fill="#0f1a33">${c}</g>${finder(0, 0)}${finder(14, 0)}${finder(0, 14)}</svg>`;
}


/* ---------- Écran « Commencer » : photos de fond en fondu enchaîné ---------- */
let photoTimer = null;
// Anneaux de forme du jour (valeurs simulées) : [libellé, valeur, unité, % de l'anneau, couleur]
function rings() {
  return [
    ["energie", "Énergie", "78", "%", 78, "#30d158"],
    ["sommeil", "Sommeil", "86", "%", 86, "#7d7aff"],
    ["pas", "Activité", String(Math.min(100, Math.round(st.pas / 100))), "%", Math.min(100, st.pas / 100), "#ff9f0a"],
  ].map(([id, l, v, u, p, c]) => `<li><button data-action="analyse" data-m="${id}" aria-label="${l} ${v} ${u}. Voir l'analyse"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="33" stroke="${c}" opacity=".18"/>
    <circle class="arc" cx="40" cy="40" r="33" stroke="${c}" pathLength="100" stroke-dasharray="${p} 100" transform="rotate(-90 40 40)"/></svg>
    <b>${v}<small>${u}</small></b><span>${l}</span></button></li>`).join("");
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
  if (imgs.length > 1) photoTimer = setInterval(suivante, 2000);
}

/* ---------- Démarrage ---------- */
// Heure réelle dans la barre d'état du faux iPhone
function heure() { $(".sb-time").textContent = new Date().toLocaleTimeString("fr-FR", { hour: "numeric", minute: "2-digit" }); }
heure(); setInterval(heure, 10000);
// Ordinateur : le faux iPhone (393 × 852) est réduit pour tenir dans la fenêtre
function ajuster() { document.documentElement.style.setProperty("--s", Math.min(1, (innerHeight - 40) / 880, (innerWidth - 40) / 421).toFixed(3)); }
addEventListener("resize", ajuster); ajuster();
// Lien de démo (site, #lancement ou #onboarding) : on repart toujours de zéro ; Manon reste dans « J'ai déjà un compte ».
// Un rechargement sur un autre écran (#accueil…) garde la progression.
const depart = location.hash.slice(1);
if (["", "lancement", "onboarding"].includes(depart)) { const theme = st.theme; st = neuf(); st.theme = theme; save(); }
show(depart || "lancement");
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");
