import { state } from "../state.js";
import { loadJSON, el } from "../utils.js";
import { petCard } from "../components/petCard.js";

const SUBNAV = [
  { key: "gallery", label: "Adoption Gallery", emoji: "🐾" },
  { key: "stories", label: "Success Stories", emoji: "🌟" },
  { key: "events", label: "Events", emoji: "📅" },
  { key: "contact", label: "Shelter Contact", emoji: "📍" }
];

export async function renderShelter(app, sub) {
  if (!sub) {
    location.hash = "#/shelter/gallery";
    return;
  }

  app.innerHTML = `
    <div class="page-header">
      <span class="page-eyebrow">Animal Shelter</span>
      <h1>Welcome, ${state.userName}</h1>
      <p>Manage listings, celebrate happy endings, and keep your community posted.</p>
    </div>
    <div class="two-col">
      <nav class="subnav" aria-label="Shelter sections">
        ${SUBNAV.map(s => `<a href="#/shelter/${s.key}" class="${sub === s.key ? "is-active" : ""}">${s.emoji} ${s.label}</a>`).join("")}
      </nav>
      <div id="shelter-content"></div>
    </div>
  `;

  const content = document.getElementById("shelter-content");
  if (sub === "gallery") await renderGallery(content);
  else if (sub === "stories") await renderStories(content);
  else if (sub === "events") await renderEvents(content);
  else if (sub === "contact") renderContact(content);
  else content.innerHTML = "<p>Section not found.</p>";
}

async function renderGallery(content) {
  const pets = await loadJSON("data/adoptablePets.json");
  const types = ["All", ...new Set(pets.map(p => p.type))];
  let activeType = "All";

  content.innerHTML = `
    <h2>Adoption Gallery</h2>
    <div class="filter-chips" id="type-filters" style="margin-bottom:22px;">
      ${types.map(t => `<button class="filter-chip ${t === "All" ? "is-active" : ""}" data-type="${t}">${t}</button>`).join("")}
    </div>
    <div class="card-grid" id="pet-grid"></div>
  `;

  const grid = document.getElementById("pet-grid");
  const filterBar = document.getElementById("type-filters");

  function draw() {
    const filtered = activeType === "All" ? pets : pets.filter(p => p.type === activeType);
    grid.innerHTML = "";
    if (!filtered.length) {
      grid.appendChild(el("div", { class: "empty-state" }, [
        el("div", { class: "paw" }, "🐾"),
        el("p", {}, "No pets in this category right now.")
      ]));
      return;
    }
    filtered.forEach(p => grid.appendChild(petCard(p)));
  }

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    activeType = btn.dataset.type;
    filterBar.querySelectorAll(".filter-chip").forEach(b => b.classList.toggle("is-active", b === btn));
    draw();
  });

  draw();
}

async function renderStories(content) {
  const { successStories } = await loadJSON("data/shelterExtras.json");
  content.innerHTML = `
    <h2>Success Stories</h2>
    <div class="card-grid">
      ${successStories.map(s => `
        <div class="card">
          <div class="card-body">
            <div style="font-size:2rem;">${s.emoji}</div>
            <h3>${s.petName}</h3>
            <p>${s.story}</p>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

async function renderEvents(content) {
  const { events } = await loadJSON("data/shelterExtras.json");
  content.innerHTML = `
    <h2>Upcoming Events</h2>
    <div class="card-grid">
      ${events.map(ev => `
        <div class="card">
          <div class="card-body">
            <span class="tag">${ev.date}</span>
            <h3>${ev.title}</h3>
            <p style="font-weight:700;margin-bottom:4px;">${ev.location}</p>
            <p>${ev.description}</p>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderContact(content) {
  content.innerHTML = `
    <div class="card" style="margin-bottom:22px;">
      <div class="card-body">
        <h2>Shelter Contact</h2>
        <p>Paws & Home Shelter — Plot 22, North Nazimabad, Karachi, Pakistan</p>
        <p>Email: adopt@fureverclinic.example &nbsp;|&nbsp; Phone: +92 21 3499 8800</p>
      </div>
    </div>
    <div class="card">
      <iframe class="map-embed" loading="lazy" title="Shelter location"
        src="https://www.google.com/maps?q=North%20Nazimabad%20Karachi&output=embed"></iframe>
    </div>
  `;
}
