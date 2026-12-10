// MoveLocal PWA : navigation entre écrans + état gardé sur le téléphone.
{
  const KEY = "movelocal";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const st = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const $ = id => document.getElementById(id);

  function go(id) {
    document.querySelectorAll(".scr").forEach(s => s.classList.toggle("on", s.id === id));
    st.screen = id; save();
    const h = document.querySelector("#" + id + " h1"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }

  // Onboarding : prénom + profil obligatoires avant de continuer
  const next = $("onbNext"), prenom = $("prenom");
  const check = () => { next.disabled = !(st.prenom && st.profil); };
  prenom.value = st.prenom || "";
  prenom.addEventListener("input", () => { st.prenom = prenom.value.trim(); save(); check(); });
  document.querySelectorAll("[data-p]").forEach(c => {
    c.setAttribute("aria-checked", String(st.profil === c.dataset.p));
    c.addEventListener("click", () => {
      st.profil = c.dataset.p; save();
      document.querySelectorAll("[data-p]").forEach(x => x.setAttribute("aria-checked", String(x === c)));
      check();
    });
  });
  check();
  next.addEventListener("click", () => go("s-pair"));

  document.addEventListener("click", e => { const t = e.target.closest("[data-go]"); if (t) go(t.dataset.go); });

  // Reprend l'écran où l'utilisateur s'était arrêté
  if (st.screen && $(st.screen)) go(st.screen);

  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");
}
