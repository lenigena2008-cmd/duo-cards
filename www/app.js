// Remplace ces deux valeurs par celles de ton projet Supabase (Settings > API)
const SUPABASE_URL = "https://izbomwawebbicjtthozz.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "sb_publishable_9X205pIxwVXHZXD2zt4gLg_KbrgA-r3";

const DEFAULT_CARDS = [
  { id: "def-1", category: "Les bases", content: "Organiser une soirée sans écrans avec votre playlist préférée." },
  { id: "def-2", category: "Questions", content: "Quel est le moment où tu t'es senti(e) le plus proche de moi ?" },
  { id: "def-3", category: "Dehors", content: "Aller boire un verre ou marcher dans un endroit où vous n'êtes jamais allés." },
  { id: "def-4", category: "Je n'ai jamais", content: "Je n'ai jamais gardé un petit secret pendant plus d'une semaine." },
  { id: "def-5", category: "À chaud", content: "Un massage lent de 15 minutes en choisissant l'ambiance lumineuse." },
  { id: "def-6", category: "La semaine", content: "S'envoyer un message audio surprise pendant la journée." }
];

const hasSupabaseConfig =
  SUPABASE_URL &&
  SUPABASE_ANON_KEY &&
  !SUPABASE_URL.startsWith("TON_") &&
  !SUPABASE_ANON_KEY.startsWith("TA_");

const supabaseClient = hasSupabaseConfig
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

const state = {
  roomCode: localStorage.getItem("dc_room") || "",
  roomId: null,
  role: localStorage.getItem("dc_role") || "A",
  cards: [...DEFAULT_CARDS],
  votes: JSON.parse(localStorage.getItem("dc_local_votes") || "{}"),
  selectedCategory: "ALL",
  currentIndex: 0
};

const roomBadge = document.getElementById("room-badge");
const roomModal = document.getElementById("room-modal");
const roomCodeInput = document.getElementById("room-code-input");
const supabaseStatus = document.getElementById("supabase-status");
const categoryFilter = document.getElementById("category-filter");
const deckCounter = document.getElementById("deck-counter");
const activeCard = document.getElementById("active-card");
const cardCategory = document.getElementById("card-category");
const cardText = document.getElementById("card-text");
const matchesList = document.getElementById("matches-list");
const matchCount = document.getElementById("match-count");

function updateStatusBadge() {
  if (!state.roomCode) {
    roomBadge.textContent = hasSupabaseConfig ? "Aucun salon" : "Mode démo local";
  } else {
    roomBadge.textContent = `Salon ${state.roomCode} · Joueur ${state.role}`;
  }
  supabaseStatus.textContent = hasSupabaseConfig
    ? "Supabase connecté : synchronisation active."
    : "Astuce : sans clés Supabase, les votes restent en local sur cet appareil.";
}

function getFilteredCards() {
  if (state.selectedCategory === "ALL") return state.cards;
  return state.cards.filter((c) => c.category === state.selectedCategory);
}

function refreshCategories() {
  const cats = Array.from(new Set(state.cards.map((c) => c.category)));
  const current = categoryFilter.value || "ALL";
  categoryFilter.innerHTML = `<option value="ALL">Toutes les catégories</option>`;
  cats.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categoryFilter.appendChild(opt);
  });
  categoryFilter.value = cats.includes(current) ? current : "ALL";
  state.selectedCategory = categoryFilter.value;
}

function renderCard() {
  const deck = getFilteredCards();
  if (deck.length === 0) {
    cardCategory.textContent = "Vide";
    cardText.textContent = "Aucune carte dans cette catégorie.";
    deckCounter.textContent = "0 / 0";
    return;
  }
  if (state.currentIndex >= deck.length) state.currentIndex = 0;
  const card = deck[state.currentIndex];
  cardCategory.textContent = card.category;
  cardText.textContent = card.content;
  deckCounter.textContent = `${state.currentIndex + 1} / ${deck.length}`;
}

async function ensureRoomInSupabase(code) {
  if (!supabaseClient || !code) return null;
  let { data: room } = await supabaseClient
    .from("rooms")
    .select("*")
    .eq("code", code)
    .maybeSingle();

  if (!room) {
    const { data: created, error } = await supabaseClient
      .from("rooms")
      .insert({ code })
      .select()
      .single();
    if (!error) room = created;
  }
  return room ? room.id : null;
}

async function loadRemoteCardsAndVotes() {
  if (!supabaseClient || !state.roomId) return;

  const { data: customCards } = await supabaseClient
    .from("cards")
    .select("*")
    .or(`room_id.is.null,room_id.eq.${state.roomId}`);

  if (customCards && customCards.length > 0) {
    state.cards = customCards;
  } else {
    state.cards = [...DEFAULT_CARDS];
  }

  const { data: voteRows } = await supabaseClient
    .from("votes")
    .select("card_id, player_id, choice")
    .eq("room_id", state.roomId);

  const map = {};
  (voteRows || []).forEach((v) => {
    if (!map[v.card_id]) map[v.card_id] = {};
    map[v.card_id][v.player_id] = v.choice;
  });
  state.votes = map;
}

async function submitVote(choice) {
  const deck = getFilteredCards();
  if (deck.length === 0) return;
  const card = deck[state.currentIndex];

  if (!state.votes[card.id]) state.votes[card.id] = {};
  state.votes[card.id][state.role] = choice;
  localStorage.setItem("dc_local_votes", JSON.stringify(state.votes));

  if (supabaseClient && state.roomId) {
    await supabaseClient.from("votes").upsert(
      {
        room_id: state.roomId,
        card_id: card.id,
        player_id: state.role,
        choice
      },
      { onConflict: "room_id,card_id,player_id" }
    );
  }

  state.currentIndex = (state.currentIndex + 1) % deck.length;
  renderCard();
  renderMatches();
}

function renderMatches() {
  const matched = state.cards.filter((card) => {
    const v = state.votes[card.id];
    if (!v) return false;
    if (!state.roomCode || !hasSupabaseConfig) {
      return v[state.role] === "oui";
    }
    return v["A"] === "oui" && v["B"] === "oui";
  });

  matchCount.textContent = String(matched.length);
  matchesList.innerHTML = "";

  if (matched.length === 0) {
    matchesList.innerHTML = `<p class="muted">Aucun match validé à deux pour l'instant.</p>`;
    return;
  }

  matched.forEach((card) => {
    const el = document.createElement("div");
    el.className = "match-item";
    el.innerHTML = `
      <div class="match-meta">
        <span>${card.category}</span>
        <span>Match validé</span>
      </div>
      <div>${card.content}</div>
    `;
    matchesList.appendChild(el);
  });
}

let startX = 0;
let startY = 0;

activeCard.addEventListener("pointerdown", (e) => {
  startX = e.clientX;
  startY = e.clientY;
  activeCard.setPointerCapture(e.pointerId);
});

activeCard.addEventListener("pointermove", (e) => {
  if (!startX && !startY) return;
  const dx = e.clientX - startX;
  const dy = e.clientY - startY;
  activeCard.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx * 0.04}deg)`;
});

activeCard.addEventListener("pointerup", (e) => {
  if (!startX && !startY) return;
  const dx = e.clientX - startX;
  const dy = e.clientY - startY;
  activeCard.style.transform = "";
  startX = 0;
  startY = 0;

  if (dx > 85) submitVote("oui");
  else if (dx < -85) submitVote("non");
  else if (dy < -85) submitVote("peut-etre");
});

document.getElementById("btn-yes").addEventListener("click", () => submitVote("oui"));
document.getElementById("btn-maybe").addEventListener("click", () => submitVote("peut-etre"));
document.getElementById("btn-no").addEventListener("click", () => submitVote("non"));

categoryFilter.addEventListener("change", (e) => {
  state.selectedCategory = e.target.value;
  state.currentIndex = 0;
  renderCard();
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    if (btn.dataset.tab === "matches") renderMatches();
  });
});

document.getElementById("btn-room").addEventListener("click", () => {
  roomCodeInput.value = state.roomCode;
  document.querySelectorAll(".role-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.role === state.role);
  });
  updateStatusBadge();
  roomModal.classList.remove("hidden");
});

document.getElementById("btn-close-modal").addEventListener("click", () => {
  roomModal.classList.add("hidden");
});

document.getElementById("btn-gen-code").addEventListener("click", () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  roomCodeInput.value = code;
});

document.querySelectorAll(".role-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".role-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.role = btn.dataset.role;
  });
});

document.getElementById("btn-save-room").addEventListener("click", async () => {
  const code = roomCodeInput.value.trim().toUpperCase();
  state.roomCode = code;
  localStorage.setItem("dc_room", state.roomCode);
  localStorage.setItem("dc_role", state.role);

  if (hasSupabaseConfig && code) {
    state.roomId = await ensureRoomInSupabase(code);
    await loadRemoteCardsAndVotes();
  }

  updateStatusBadge();
  refreshCategories();
  renderCard();
  renderMatches();
  roomModal.classList.add("hidden");
});

document.getElementById("create-card-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const catInput = document.getElementById("new-card-category");
  const txtInput = document.getElementById("new-card-content");
  const feedback = document.getElementById("create-feedback");

  const category = catInput.value.trim();
  const content = txtInput.value.trim();
  if (!category || !content) return;

  const newCard = {
    id: `custom-${Date.now()}`,
    room_id: state.roomId || null,
    category,
    content
  };

  if (supabaseClient && state.roomId) {
    const { data, error } = await supabaseClient
      .from("cards")
      .insert({ room_id: state.roomId, category, content })
      .select()
      .single();
    if (!error && data) newCard.id = data.id;
  }

  state.cards.push(newCard);
  refreshCategories();
  renderCard();
  catInput.value = "";
  txtInput.value = "";
  feedback.textContent = "Carte ajoutée au deck.";
});

document.getElementById("btn-refresh-matches").addEventListener("click", async () => {
  await loadRemoteCardsAndVotes();
  renderMatches();
});

(async function init() {
  updateStatusBadge();
  if (hasSupabaseConfig && state.roomCode) {
    state.roomId = await ensureRoomInSupabase(state.roomCode);
    await loadRemoteCardsAndVotes();
  }
  refreshCategories();
  renderCard();
  renderMatches();
})();
