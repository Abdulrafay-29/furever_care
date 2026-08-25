import { state, setVet } from "../state.js";
import { loadJSON } from "../utils.js";

const SUBNAV = [
  { key: "profile", label: "Profile", emoji: "🩺" },
  { key: "slots", label: "Time Slots", emoji: "🗓️" },
  { key: "cases", label: "Case Studies", emoji: "📋" }
];

export async function renderVet(app, sub) {
  if (!state.vet) {
    renderIntakeForm(app);
    return;
  }
  if (!sub) {
    location.hash = "#/vet/profile";
    return;
  }

  const reference = await loadJSON("data/vets.json");
  const sample = reference[0]; // borrow sample slots / case studies for display purposes

  app.innerHTML = `
    <div class="page-header">
      <span class="page-eyebrow">Veterinarian</span>
      <h1>Dr. ${state.vet.name}</h1>
      <p>${state.vet.specialization}</p>
    </div>
    <div class="two-col">
      <nav class="subnav" aria-label="Veterinarian sections">
        ${SUBNAV.map(s => `<a href="#/vet/${s.key}" class="${sub === s.key ? "is-active" : ""}">${s.emoji} ${s.label}</a>`).join("")}
      </nav>
      <div id="vet-content"></div>
    </div>
  `;

  const content = document.getElementById("vet-content");
  if (sub === "profile") renderProfile(content);
  else if (sub === "slots") renderSlots(content, sample);
  else if (sub === "cases") renderCases(content, reference);
  else content.innerHTML = "<p>Section not found.</p>";
}

function renderIntakeForm(app) {
  app.innerHTML = `
    <div class="page-header">
      <span class="page-eyebrow">Veterinarian</span>
      <h1>Hi ${state.userName}, set up your vet profile</h1>
      <p>This information appears on your public profile page for pet owners.</p>
    </div>
    <div class="card" style="max-width:680px;">
      <div class="card-body">
        <form id="vet-form" class="form-grid">
          <div class="field">
            <label for="vet-name">Full name</label>
            <input id="vet-name" name="name" required placeholder="e.g. Ayesha Raza">
          </div>
          <div class="field">
            <label for="vet-spec">Specialization</label>
            <input id="vet-spec" name="specialization" required placeholder="e.g. Small Animal Medicine">
          </div>
          <div class="field">
            <label for="vet-contact">Contact email</label>
            <input id="vet-contact" name="contact" type="email" required placeholder="you@clinic.example">
          </div>
          <div class="field">
            <label for="vet-phone">Phone</label>
            <input id="vet-phone" name="phone" required placeholder="+92 300 0000000">
          </div>
          <button type="submit" class="btn btn-primary" style="grid-column:1/-1;justify-content:center;">Create Profile</button>
        </form>
      </div>
    </div>
  `;

  document.getElementById("vet-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    setVet({
      name: f.name.value.trim(),
      specialization: f.specialization.value.trim(),
      contact: f.contact.value.trim(),
      phone: f.phone.value.trim()
    });
    location.hash = "#/vet/profile";
  });
}

function renderProfile(content) {
  const vet = state.vet;
  content.innerHTML = `
    <div class="card">
      <div class="card-body" style="display:flex;gap:22px;align-items:center;flex-wrap:wrap;">
        <div style="font-size:4rem;">🩺</div>
        <div>
          <h2 style="margin-bottom:4px;">Dr. ${vet.name}</h2>
          <p style="margin-bottom:2px;">${vet.specialization}</p>
          <p style="margin-bottom:0;">${vet.contact} &nbsp;|&nbsp; ${vet.phone}</p>
        </div>
      </div>
    </div>
  `;
}

function renderSlots(content, sample) {
  content.innerHTML = `
    <div class="card">
      <div class="card-body">
        <h2>Appointment Slots — Today</h2>
        <p>Display-only view of booked and available slots.</p>
        <div class="slot-grid">
          ${sample.slots.map(s => `<div class="slot ${s.status}">${s.time}</div>`).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderCases(content, reference) {
  const allCases = reference.flatMap(v => v.caseStudies.map(c => ({ ...c, vet: v.name })));
  content.innerHTML = `
    <div class="card">
      <div class="card-body">
        <h2>Sample Case Studies</h2>
        <p>A few anonymized examples shared across the clinic team.</p>
        ${allCases.map(c => `
          <div style="padding:14px 0;border-bottom:1px solid #efe8da;">
            <h3 style="margin-bottom:4px;">${c.title}</h3>
            <p style="margin-bottom:2px;">${c.summary}</p>
            <p style="font-size:0.8rem;color:var(--ink-soft);margin:0;">— Dr. ${c.vet}</p>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}
