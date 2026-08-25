import { setUser, state } from "../state.js";

const CATEGORIES = [
  { value: "pet-owner", label: "Pet Owner", emoji: "🐕" },
  { value: "vet", label: "Veterinarian", emoji: "🩺" },
  { value: "shelter", label: "Animal Shelter / Rescue Volunteer", emoji: "🏠" }
];

const START_ROUTE = {
  "pet-owner": "#/pet-owner",
  "vet": "#/vet",
  "shelter": "#/shelter/gallery"
};

export async function renderLanding(app) {
  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <span class="page-eyebrow">Welcome</span>
        <h1>They deserve forever love — and a plan to give it.</h1>
        <p class="lede">FurEver Care brings feeding charts, grooming guides, vet appointments, and adoption listings into one calm, single place. Tell us who you are and we'll set up the right space for you.</p>
      </div>
      <div class="hero-art" aria-hidden="true" style="font-size:6.5rem;">🐾</div>
    </section>

    <div class="card" style="max-width:640px;margin:36px auto 0;">
      <div class="card-body">
        <form id="landing-form">
          <div class="field full">
            <label for="user-name">What should we call you?</label>
            <input id="user-name" name="userName" type="text" placeholder="e.g. Zara" required minlength="2" value="${escapeAttr(state.userName)}">
          </div>

          <fieldset style="border:0;padding:0;margin-top:22px;">
            <legend style="font-weight:700;margin-bottom:10px;">Select the user category you belong to</legend>
            <div class="category-picker">
              ${CATEGORIES.map(cat => `
                <label class="category-option">
                  <input type="radio" name="category" value="${cat.value}" ${state.userCategory === cat.value ? "checked" : ""} required>
                  <span class="option-face">
                    <span class="emoji" aria-hidden="true">${cat.emoji}</span>
                    <span>${cat.label}</span>
                  </span>
                </label>
              `).join("")}
            </div>
          </fieldset>

          <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;">Continue</button>
        </form>
      </div>
    </div>
  `;

  const form = document.getElementById("landing-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.userName.value.trim();
    const category = form.category.value;
    if (!name || !category) return;
    setUser(name, category);
    location.hash = START_ROUTE[category];
  });
}

function escapeAttr(str) {
  return (str || "").replace(/"/g, "&quot;");
}
