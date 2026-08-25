// Everything here lives in the browser only, per the SRS constraint —
// nothing is ever written back to the JSON/TXT data files.

const STORAGE_KEY = "furever-care-session";

function loadSaved() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    return {};
  }
}

const saved = loadSaved();

export const state = {
  userName: saved.userName || "",
  userCategory: saved.userCategory || "",
  pet: saved.pet || null,
  vet: saved.vet || null,
  visitorCount: saved.visitorCount || Math.floor(1200 + Math.random() * 400)
};

export function persist() {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
    userName: state.userName,
    userCategory: state.userCategory,
    pet: state.pet,
    vet: state.vet,
    visitorCount: state.visitorCount
  }));
}

export function setUser(name, category) {
  state.userName = name;
  state.userCategory = category;
  persist();
}

export function setPet(pet) {
  state.pet = pet;
  persist();
}

export function setVet(vet) {
  state.vet = vet;
  persist();
}
