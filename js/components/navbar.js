import { state } from "../state.js";

const NAV_BY_CATEGORY = {
  "pet-owner": [
    { href: "#/pet-owner/care", label: "Pet Care" },
    { href: "#/pet-owner/products", label: "Products" },
    { href: "#/pet-owner/emergency", label: "Emergency" },
    { href: "#/pet-owner/feedback", label: "Feedback" },
    { href: "#/pet-owner/contact", label: "Contact" },
    { href: "#/pet-owner/about", label: "About" }
  ],
  "vet": [
    { href: "#/vet/profile", label: "Profile" },
    { href: "#/vet/slots", label: "Time Slots" },
    { href: "#/vet/cases", label: "Case Studies" }
  ],
  "shelter": [
    { href: "#/shelter/gallery", label: "Adoption Gallery" },
    { href: "#/shelter/stories", label: "Success Stories" },
    { href: "#/shelter/events", label: "Events" },
    { href: "#/shelter/contact", label: "Shelter Contact" }
  ]
};

export function renderNav(activeHash) {
  const nav = document.getElementById("primary-nav");
  const userBadge = document.getElementById("header-user");
  const userName = document.getElementById("header-user-name");

  const links = NAV_BY_CATEGORY[state.userCategory] || [];
  nav.innerHTML = "";

  links.forEach(link => {
    const a = document.createElement("a");
    a.href = link.href;
    a.textContent = link.label;
    if (activeHash.startsWith(link.href)) a.classList.add("is-active");
    nav.appendChild(a);
  });

  if (state.userName) {
    userBadge.hidden = false;
    userName.textContent = state.userName;
  } else {
    userBadge.hidden = true;
  }
}
