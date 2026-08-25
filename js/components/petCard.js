import { el } from "../utils.js";

export function petCard(pet) {
  return el("div", { class: "card pet-card" }, [
    el("div", { class: "thumb" }, pet.emoji),
    el("div", { class: "card-body" }, [
      el("h3", {}, pet.name),
      el("div", { class: "meta" }, [
        el("span", {}, pet.type),
        el("span", {}, pet.age),
        el("span", {}, pet.breed)
      ]),
      el("p", { class: "desc" }, pet.description),
      el("a", { href: "#/shelter/contact", class: "btn btn-primary" }, "Ask About Adoption")
    ])
  ]);
}
