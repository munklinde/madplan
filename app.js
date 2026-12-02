/* Madplans-generator + naturlig-sprog-fortolker (dansk) */

const MEAL_TYPES = ["morgenmad", "frokost", "aftensmad"];
const MEAL_LABELS = { morgenmad: "Morgenmad", frokost: "Frokost", aftensmad: "Aftensmad" };
const DAY_NAMES = ["Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag", "Søndag"];

const state = {
  days: 7,
  storeCount: 3,
  diets: [],
  budget: null,
  seed: Date.now() % 100000
};

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function selectedStores() {
  return STORES.slice(0, state.storeCount);
}

function recipeMatchesDiet(recipe, diets) {
  return diets.every((d) => recipe.tags.includes(d));
}

/* Find billigste tilbud på en ingrediens blandt valgte butikker */
function bestOffer(ingredientName) {
  let best = null;
  for (const store of selectedStores()) {
    for (const offer of store.offers) {
      if (offer.product === ingredientName) {
        if (!best || offer.price < best.price) {
          best = { ...offer, store: store.name };
        }
      }
    }
  }
  return best;
}

function recipeCost(recipe) {
  let total = 0;
  const offerHits = [];
  for (const ing of recipe.ingredients) {
    const offer = bestOffer(ing.name);
    if (offer && offer.price < ing.price) {
      total += offer.price * ing.qty;
      offerHits.push({ ingredient: ing.name, store: offer.store, price: offer.price, normal: ing.price * ing.qty });
    } else {
      total += ing.price * ing.qty;
    }
  }
  return { total, offerHits };
}

function generatePlan() {
  const rand = mulberry32(state.seed);
  const days = [];
  const usedDinners = new Set();
  const usedLunches = new Set();
  let totalCost = 0;
  const allOfferHits = [];

  for (let d = 0; d < state.days; d++) {
    const day = { name: DAY_NAMES[d % 7], meals: {}, cost: 0, offers: [] };
    for (const type of MEAL_TYPES) {
      let candidates = RECIPES.filter(
        (r) => r.type === type && recipeMatchesDiet(r, state.diets)
      );
      if (type === "aftensmad") candidates = candidates.filter((r) => !usedDinners.has(r.id));
      if (type === "frokost") candidates = candidates.filter((r) => !usedLunches.has(r.id));
      if (candidates.length === 0) {
        candidates = RECIPES.filter((r) => r.type === type && recipeMatchesDiet(r, state.diets));
      }
      const scored = candidates.map((r) => {
        const { total, offerHits } = recipeCost(r);
        return { recipe: r, total, offerHits, jitter: rand() * 6 };
      });
      scored.sort((a, b) => (a.total + a.jitter) - (b.total + b.jitter));
      const pick = scored[0];
      day.meals[type] = { name: pick.recipe.name, cost: pick.total };
      day.cost += pick.total;
      day.offers.push(...pick.offerHits);
      if (type === "aftensmad") usedDinners.add(pick.recipe.id);
      if (type === "frokost") usedLunches.add(pick.recipe.id);
      allOfferHits.push(...pick.offerHits.map((h) => ({ ...h, meal: pick.recipe.name, day: day.name })));
    }
    totalCost += day.cost;
    days.push(day);
  }
  return { days, totalCost, offerHits: allOfferHits };
}

/* ---------- Naturlig sprog (dansk) ---------- */

const DIET_KEYWORDS = {
  vegetar: ["vegetar", "vegetarisk"],
  vegansk: ["vegansk", "vegan"],
  glutenfri: ["glutenfri", "glutenfri", "uden gluten"],
  laktosefri: ["laktosefri", "uden laktose", "laktosefri"],
  fisk: ["fisk", "med fisk"],
  kylling: ["kylling"],
  oksekoed: ["oksekød", "oksekoed", "bøf"],
  svinekoed: ["svinekød", "svinekoed", "gris"]
};

function parseCommand(text) {
  const t = " " + text.toLowerCase().replace(/[.,!?]/g, " ") + " ";
  const found = {};
  const applied = [];

  const dayMatch = t.match(/(\d+|en|to|tre|fire|fem|seks|syv|otte|ni|ti)\s*(dage?|døgn|uger?)/);
  if (dayMatch) {
    const n = numberWord(dayMatch[1]);
    if (dayMatch[2].startsWith("uge")) {
      found.days = Math.min(31, n * 7);
      applied.push(`${found.days} dage (${n} ${n === 1 ? "uge" : "uger"})`);
    } else {
      found.days = Math.min(31, n);
      applied.push(`${found.days} dage`);
    }
  }

  const storeMatch = t.match(/(\d+|en|to|tre|fire|fem|seks|syv|otte)\s*(butikker|lokalbutikker|supermarkeder|forretninger)/);
  if (storeMatch) {
    const n = Math.min(STORES.length, numberWord(storeMatch[1]));
    found.storeCount = n;
    applied.push(`${n} butikker`);
  }

  const diets = [];
  for (const [key, words] of Object.entries(DIET_KEYWORDS)) {
    if (words.some((w) => t.includes(" " + w + " ")) && !diets.includes(key)) {
      diets.push(key);
      applied.push(DIETS[key]);
    }
  }
  if (diets.length) found.diets = diets;

  const budgetMatch =
    t.match(/(?:budget|maks|maksimum|under|ikke over|højst|max)\s*(?:på\s*)?(\d+)\s*(?:kr|kroner)?/) ||
    t.match(/(\d+)\s*(?:kr|kroner)\s*(?:i budget|pr dag|pr. dag|pr uge|om ugen|for hele|til mad|samlet)/);
  if (budgetMatch) {
    found.budget = parseInt(budgetMatch[1], 10);
    applied.push(`budget ${found.budget} kr`);
  }

  const noDietMatch = t.match(/ingen diæt|uden diæt|alle diæter/);
  if (noDietMatch && !found.diets) {
    found.diets = [];
    applied.push("ingen diætbegrænsninger");
  }

  return { found, applied };
}

function numberWord(w) {
  const words = { en: 1, et: 1, to: 2, tre: 3, fire: 4, fem: 5, seks: 6, syv: 7, otte: 8, ni: 9, ti: 10 };
  if (/^\d+$/.test(w)) return parseInt(w, 10);
  return words[w] || parseInt(w, 10) || 1;
}

/* ---------- UI ---------- */

function fmt(n) {
  return n.toFixed(2).replace(".", ",") + " kr";
}

function renderControls() {
  document.getElementById("days").value = state.days;
  document.getElementById("daysVal").textContent = state.days + (state.days === 1 ? " dag" : " dage");
  document.getElementById("stores").value = state.storeCount;
  document.getElementById("storesVal").textContent = state.storeCount + (state.storeCount === 1 ? " butik" : " butikker");
  document.getElementById("budget").value = state.budget || "";

  const dietBox = document.getElementById("dietChips");
  dietBox.innerHTML = "";
  for (const [key, label] of Object.entries(DIETS)) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (state.diets.includes(key) ? " active" : "");
    chip.textContent = label;
    chip.onclick = () => {
      state.diets = state.diets.includes(key)
        ? state.diets.filter((d) => d !== key)
        : [...state.diets, key];
      renderControls();
    };
    dietBox.appendChild(chip);
  }
}

function syncFromControls() {
  state.days = parseInt(document.getElementById("days").value, 10);
  state.storeCount = parseInt(document.getElementById("stores").value, 10);
  const b = document.getElementById("budget").value.trim();
  state.budget = b === "" ? null : parseInt(b, 10);
}

function renderPlan() {
  syncFromControls();
  state.seed = Math.floor(Math.random() * 100000);
  const plan = generatePlan();

  const summary = document.getElementById("summary");
  const perDay = state.days > 0 ? plan.totalCost / state.days : 0;
  const budgetOk = state.budget === null || plan.totalCost <= state.budget;
  summary.innerHTML = `
    <strong>Samlet pris: ${fmt(plan.totalCost)}</strong>
    (${fmt(perDay)} pr. dag over ${state.days} dage) —
    ${state.budget !== null
      ? budgetOk
        ? `<span class="ok">inden for budgettet på ${fmt(state.budget)}</span>`
        : `<span class="warn">over budgettet på ${fmt(state.budget)}</span>`
      : `<span>intet budget sat</span>`}
  `;

  const tbody = document.querySelector("#planTable tbody");
  tbody.innerHTML = "";
  for (const day of plan.days) {
    const tr = document.createElement("tr");
    const mealsCell = MEAL_TYPES.map(
      (t) => `<div><span class="meal-type">${MEAL_LABELS[t]}:</span> ${day.meals[t].name} <span class="meal-cost">(${fmt(day.meals[t].cost)})</span></div>`
    ).join("");
    const offersCell = day.offers.length
      ? day.offers.map((o) => `${o.ingredient} hos ${o.store}`).join("<br>")
      : "—";
    tr.innerHTML = `<td><strong>${day.name}</strong></td><td>${mealsCell}</td><td>${fmt(day.cost)}</td><td class="offers">${offersCell}</td>`;
    tbody.appendChild(tr);
  }

  const offersDiv = document.getElementById("offersUsed");
  if (plan.offerHits.length) {
    const grouped = {};
    for (const h of plan.offerHits) {
      grouped[h.store] = grouped[h.store] || [];
      grouped[h.store].push(h);
    }
    offersDiv.innerHTML =
      "<h3>Tilbud udnyttet</h3>" +
      Object.entries(grouped)
        .map(
          ([store, hits]) =>
            `<div class="store-offers"><strong>${store}:</strong> ${hits
              .map((h) => `${h.ingredient} til ${fmt(h.price)} (i ${h.day.toLowerCase()} — ${h.meal})`)
              .join("; ")}</div>`
        )
        .join("");
  } else {
    offersDiv.innerHTML = "<h3>Tilbud udnyttet</h3><p>Ingen ingredienser matchede tilbud i de valgte butikker.</p>";
  }

  const storeList = document.getElementById("storeList");
  storeList.innerHTML = selectedStores().map((s) => `<strong>${s.name}</strong>`).join(", ");
}

function applyTextCommand() {
  const input = document.getElementById("command");
  const { found, applied } = parseCommand(input.value);
  const feedback = document.getElementById("commandFeedback");
  if (Object.keys(found).length === 0) {
    feedback.textContent = "Kunne ikke finde nogen parametre i teksten. Prøv f.eks.: „7 dage, 3 butikker, vegetar, budget 400 kr“.";
    feedback.className = "warn";
    return;
  }
  if (found.days !== undefined) state.days = found.days;
  if (found.storeCount !== undefined) state.storeCount = found.storeCount;
  if (found.diets !== undefined) state.diets = found.diets;
  if (found.budget !== undefined) state.budget = found.budget;
  renderControls();
  feedback.textContent = "Anvendt: " + applied.join(", ");
  feedback.className = "ok";
  renderPlan();
}

function init() {
  document.getElementById("days").oninput = () => {
    document.getElementById("daysVal").textContent = document.getElementById("days").value + " dage";
  };
  document.getElementById("stores").oninput = () => {
    document.getElementById("storesVal").textContent = document.getElementById("stores").value + " butikker";
  };
  document.getElementById("generate").onclick = renderPlan;
  document.getElementById("applyCommand").onclick = applyTextCommand;
  document.getElementById("command").addEventListener("keydown", (e) => {
    if (e.key === "Enter") applyTextCommand();
  });
  renderControls();
  renderPlan();
}

document.addEventListener("DOMContentLoaded", init);
