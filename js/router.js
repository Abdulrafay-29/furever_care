import { state } from "./state.js";
import { renderNav } from "./components/navbar.js";
import { startTicker } from "./components/ticker.js";
import { renderLanding } from "./views/landing.js";
import { renderPetOwner } from "./views/petOwner.js";
import { renderVet } from "./views/vet.js";
import { renderShelter } from "./views/shelter.js";

const app = document.getElementById("app");
const siteHeader = document.getElementById("site-header");

function syncHeaderState() {
  if (!siteHeader) return;
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
}

function parseHash() {
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\//, "").split("/").filter(Boolean);
  return { section: parts[0] || "", sub: parts[1] || "", raw: hash };
}

async function render() {
  const { section, sub, raw } = parseHash();

  // gate access: you can't land on a category's inner pages without
  // having gone through the landing step first
  if (section && section !== "" && !state.userCategory) {
    location.hash = "#/";
    return;
  }

  app.classList.remove("view-enter");
  void app.offsetWidth; // restart animation
  app.classList.add("view-enter");

  try {
    if (!section) {
      await renderLanding(app);
    } else if (section === "pet-owner") {
      await renderPetOwner(app, sub);
    } else if (section === "vet") {
      await renderVet(app, sub);
    } else if (section === "shelter") {
      await renderShelter(app, sub);
    } else {
      app.innerHTML = "<div class='empty-state'><div class='paw'>🐾</div><p>That page wandered off. Try the navigation above.</p></div>";
    }
  } catch (err) {
    console.error(err);
    app.innerHTML = "<div class='empty-state'><div class='paw'>🐾</div><p>Something didn't load correctly. Please refresh and try again.</p></div>";
  }

  renderNav(raw);
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  syncHeaderState();
}

window.addEventListener("hashchange", render);
window.addEventListener("scroll", syncHeaderState, { passive: true });
window.addEventListener("DOMContentLoaded", () => {
  startTicker();
  document.getElementById("visitor-count").textContent = state.visitorCount.toLocaleString();
  syncHeaderState();
  render();
});
