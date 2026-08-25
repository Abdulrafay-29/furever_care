import { state, setPet } from "../state.js";
import { loadJSON, searchFilterSort, debounce, el } from "../utils.js";
import { productCard } from "../components/productCard.js";

const SUBNAV = [
  { key: "care", label: "Pet Care Sections", emoji: "🐾" },
  { key: "products", label: "Pet Product Showcase", emoji: "🛒" },
  { key: "emergency", label: "Emergency & Vet Help", emoji: "🚑" },
  { key: "feedback", label: "Feedback", emoji: "💬" },
  { key: "contact", label: "Contact Us", emoji: "📍" },
  { key: "about", label: "About Us", emoji: "ℹ️" }
];

export async function renderPetOwner(app, sub) {
  if (!state.pet) {
    renderIntakeForm(app);
    return;
  }
  if (!sub) {
    location.hash = "#/pet-owner/care";
    return;
  }

  app.innerHTML = `
    <div class="page-header">
      <span class="page-eyebrow">Pet Owner</span>
      <h1>${state.pet.name}'s Corner</h1>
      <p>Hi ${state.userName}, here's everything set up for ${state.pet.name} the ${state.pet.species.toLowerCase()}.</p>
    </div>
    <div class="two-col">
      <nav class="subnav" aria-label="Pet owner sections">
        ${SUBNAV.map(s => `<a href="#/pet-owner/${s.key}" class="${sub === s.key ? "is-active" : ""}">${s.emoji} ${s.label}</a>`).join("")}
      </nav>
      <div id="pet-owner-content"></div>
    </div>
  `;

  const content = document.getElementById("pet-owner-content");

  if (sub === "care") await renderCare(content);
  else if (sub === "products") await renderProducts(content);
  else if (sub === "emergency") await renderEmergency(content);
  else if (sub === "feedback") renderFeedback(content);
  else if (sub === "contact") renderContact(content);
  else if (sub === "about") renderAbout(content);
  else content.innerHTML = "<p>Section not found.</p>";
}

function renderIntakeForm(app) {
  app.innerHTML = `
    <div class="page-header">
      <span class="page-eyebrow">Pet Owner</span>
      <h1>Hi ${state.userName}, tell us about your pet</h1>
      <p>This sets up a dedicated space with feeding guides, grooming videos, and product picks for your companion.</p>
    </div>
    <div class="card" style="max-width:680px;">
      <div class="card-body">
        <form id="pet-form" class="form-grid">
          <div class="field">
            <label for="pet-name">Pet's name</label>
            <input id="pet-name" name="name" required placeholder="e.g. Rusty">
          </div>
          <div class="field">
            <label for="pet-species">Species</label>
            <select id="pet-species" name="species" required>
              <option value="">Select…</option>
              <option>Dog</option>
              <option>Cat</option>
              <option>Rabbit</option>
              <option>Bird</option>
              <option>Other</option>
            </select>
          </div>
          <div class="field">
            <label for="pet-breed">Breed</label>
            <input id="pet-breed" name="breed" required placeholder="e.g. Labrador">
          </div>
          <div class="field">
            <label for="pet-age">Age</label>
            <input id="pet-age" name="age" required placeholder="e.g. 3 years">
          </div>
          <div class="field full">
            <label for="pet-vax">Vaccination status</label>
            <input id="pet-vax" name="vaccination" required placeholder="e.g. Up to date, last dose June 2026">
          </div>
          <button type="submit" class="btn btn-primary full" style="grid-column:1/-1;justify-content:center;">Set Up ${"" }Pet Profile</button>
        </form>
      </div>
    </div>
  `;

  document.getElementById("pet-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    setPet({
      name: f.name.value.trim(),
      species: f.species.value,
      breed: f.breed.value.trim(),
      age: f.age.value.trim(),
      vaccination: f.vaccination.value.trim()
    });
    location.hash = "#/pet-owner/care";
  });
}

async function renderCare(content) {
  const care = await loadJSON("data/careContent.json");
  const pet = state.pet;

  content.innerHTML = `
    <div class="card" style="margin-bottom:22px;">
      <div class="card-body">
        <h2>Pet Profile</h2>
        <table class="info-table">
          <tbody>
            <tr><th>Name</th><td>${pet.name}</td></tr>
            <tr><th>Species</th><td>${pet.species}</td></tr>
            <tr><th>Breed</th><td>${pet.breed}</td></tr>
            <tr><th>Age</th><td>${pet.age}</td></tr>
            <tr><th>Vaccination</th><td>${pet.vaccination}</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="card" style="margin-bottom:22px;">
      <div class="card-body">
        <h2>Feeding Guide</h2>
        <table class="info-table">
          <thead><tr><th>Stage</th><th>Guidance</th></tr></thead>
          <tbody>
            ${care.feedingGuide.map(f => `<tr><td>${f.stage}</td><td>${f.detail}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card" style="margin-bottom:22px;">
      <div class="card-body">
        <h2>Grooming Videos</h2>
        <p>A quick playlist covering brushing, bathing, and trimming basics.</p>
        <div style="aspect-ratio:16/9;max-width:560px;border-radius:14px;overflow:hidden;">
          <iframe width="100%" height="100%" src="https://www.youtube.com/embed/videoseries?list=PLC7uwWpB4vDBAeamOP68kEfg1L5x4vnGL" title="Grooming videos" frameborder="0" allowfullscreen></iframe>
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:22px;">
      <div class="card-body">
        <h2>Health Tips</h2>
        <table class="info-table">
          <tbody>
            ${care.healthTips.map(h => `<tr><th>${h.title}</th><td>${h.detail}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="card-body">
        <h2>Training Tips</h2>
        <table class="info-table">
          <tbody>
            ${care.trainingTips.map(t => `<tr><th>${t.title}</th><td>${t.detail}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

async function renderProducts(content) {
  const products = await loadJSON("data/products.json");
  const categories = ["All", ...new Set(products.map(p => p.category))];

  content.innerHTML = `
    <h2>Pet Product Showcase</h2>
    <div class="toolbar">
      <div class="search-box">
        <input type="search" id="product-search" placeholder="Search products…" aria-label="Search products">
      </div>
      <select id="product-category" class="chip-select" aria-label="Filter by category">
        ${categories.map(c => `<option value="${c}">${c}</option>`).join("")}
      </select>
      <select id="product-sort" class="chip-select" aria-label="Sort products">
        <option value="">Sort by…</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="name-asc">Name: A–Z</option>
      </select>
    </div>
    <div class="card-grid" id="product-grid"></div>
  `;

  const grid = document.getElementById("product-grid");
  const searchInput = document.getElementById("product-search");
  const categorySelect = document.getElementById("product-category");
  const sortSelect = document.getElementById("product-sort");

  function draw() {
    const filtered = searchFilterSort(products, {
      query: searchInput.value,
      category: categorySelect.value,
      sortBy: sortSelect.value
    });
    grid.innerHTML = "";
    if (!filtered.length) {
      grid.replaceWith(el("div", { class: "empty-state", id: "product-grid" }, [
        el("div", { class: "paw" }, "🔍"),
        el("p", {}, "No products match that search.")
      ]));
      return;
    }
    filtered.forEach(p => grid.appendChild(productCard(p)));
  }

  searchInput.addEventListener("input", debounce(draw, 150));
  categorySelect.addEventListener("change", draw);
  sortSelect.addEventListener("change", draw);
  draw();
}

async function renderEmergency(content) {
  const contacts = await loadJSON("data/emergencyContacts.json");
  content.innerHTML = `
    <div class="card">
      <div class="card-body">
        <h2>Emergency & Vet Help</h2>
        <p>Keep these numbers handy — save the top one to your phone.</p>
        <table class="info-table">
          <thead><tr><th>Service</th><th>Number</th><th>Notes</th></tr></thead>
          <tbody>
            ${contacts.map(c => `<tr><th>${c.name}</th><td>${c.number}</td><td>${c.note}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderFeedback(content) {
  content.innerHTML = `
    <div class="card" style="max-width:600px;">
      <div class="card-body">
        <h2>Feedback</h2>
        <p>This form is for demonstration only — nothing is sent or stored.</p>
        <form id="feedback-form" class="form-grid">
          <div class="field"><label for="fb-name">Name</label><input id="fb-name" required></div>
          <div class="field"><label for="fb-email">Email</label><input id="fb-email" type="email" required></div>
          <div class="field full"><label for="fb-message">Feedback</label><textarea id="fb-message" required></textarea></div>
          <button type="submit" class="btn btn-primary" style="grid-column:1/-1;justify-content:center;">Send Feedback</button>
        </form>
        <p id="fb-note" style="display:none;margin-top:12px;color:var(--teal-deep);font-weight:700;">Thanks! (This is a UI-only demo, so nothing was actually sent.)</p>
      </div>
    </div>
  `;
  document.getElementById("feedback-form").addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    document.getElementById("fb-note").style.display = "block";
  });
}

function renderContact(content) {
  content.innerHTML = `
    <div class="card" style="margin-bottom:22px;">
      <div class="card-body">
        <h2>Contact Us</h2>
        <p>FurEver Care Team — 14 Clifton Block 5, Karachi, Pakistan</p>
        <p>Email: hello@fureverclinic.example &nbsp;|&nbsp; Phone: +92 21 111 987 654</p>
      </div>
    </div>
    <div class="card">
      <iframe class="map-embed" loading="lazy" title="FurEver Care location"
        src="https://www.google.com/maps?q=Clifton%20Karachi&output=embed"></iframe>
    </div>
  `;
}

function renderAbout(content) {
  content.innerHTML = `
    <div class="card">
      <div class="card-body">
        <h2>About Us</h2>
        <p>FurEver Care started as a small student project with one goal: make pet care feel less scattered. Instead of juggling separate apps for feeding schedules, vet bookings, and shopping lists, everything lives in one calm, easy-to-read place.</p>
        <p>The team behind this build is three developers and one very patient office cat, put together for the TechWiz 6 responsive web development brief.</p>
        <div class="stat-strip">
          <div class="stat"><strong>3</strong><span>User roles supported</span></div>
          <div class="stat"><strong>20+</strong><span>Products catalogued</span></div>
          <div class="stat"><strong>8</strong><span>Pets ready for adoption</span></div>
        </div>
      </div>
    </div>
  `;
}
