const cache = new Map();

export async function loadJSON(path) {
  if (cache.has(path)) return cache.get(path);
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Could not load ${path}`);
  const data = await res.json();
  cache.set(path, data);
  return data;
}

export function formatPrice(rupees) {
  return `Rs. ${rupees.toLocaleString("en-PK")}`;
}

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "class") node.className = value;
    else if (key === "html") node.innerHTML = value;
    else if (key.startsWith("on") && typeof value === "function") {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else {
      node.setAttribute(key, value);
    }
  }
  for (const child of [].concat(children)) {
    if (child == null) continue;
    node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  }
  return node;
}

export function searchFilterSort(items, { query, category, sortBy }) {
  let result = [...items];

  if (query) {
    const q = query.trim().toLowerCase();
    result = result.filter(item =>
      (item.name || "").toLowerCase().includes(q) ||
      (item.description || "").toLowerCase().includes(q) ||
      (item.breed || "").toLowerCase().includes(q)
    );
  }

  if (category && category !== "All") {
    result = result.filter(item => (item.category || item.type) === category);
  }

  if (sortBy === "price-asc") result.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") result.sort((a, b) => b.price - a.price);
  if (sortBy === "name-asc") result.sort((a, b) => a.name.localeCompare(b.name));

  return result;
}

export function debounce(fn, delay = 200) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
