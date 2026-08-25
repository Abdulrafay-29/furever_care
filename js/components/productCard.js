import { el, formatPrice } from "../utils.js";

export function productCard(product) {
  return el("div", { class: "card product-card" }, [
    el("div", { class: "thumb" }, product.emoji),
    el("div", { class: "card-body" }, [
      el("span", { class: "tag" }, product.category),
      el("h3", {}, product.name),
      el("p", { class: "desc" }, product.description),
      el("div", { class: "price-row" }, [
        el("span", { class: "price" }, formatPrice(product.price)),
        el("button", {
          class: "btn btn-secondary",
          disabled: "disabled",
          title: "Checkout isn't wired up in this build"
        }, "Buy Now")
      ])
    ])
  ]);
}
