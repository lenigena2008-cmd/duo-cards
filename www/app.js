// Remplace ces deux valeurs par celles de ton projet Supabase (Settings > API)
const SUPABASE_URL = "https://izbomwawebbicjtthozz.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "sb_publishable_9X205pIxwVXHZXD2zt4gLg_KbrgA-r3";

const VOTE_LABELS = {
  "oui": "Oui",
  "non": "Non",
  "peut-etre": "Peut-être"
};

const DEFAULT_CARDS = [
  {
    "id": "def-1",
    "category": "À chaud (+18)",
    "content": "Faire un strip-tease lent à l'autre."
  },
  {
    "id": "def-2",
    "category": "À chaud (+18)",
    "content": "Passer un glaçon sur la nuque, le torse et les cuisses de l'autre."
  },
  {
    "id": "def-3",
    "category": "À chaud (+18)",
    "content": "Se bander les yeux à tour de rôle et deviner où l'autre embrasse."
  },
  {
    "id": "def-4",
    "category": "À chaud (+18)",
    "content": "Faire un massage sensuel de la tête aux pieds sans s'arrêter aux épaules."
  },
  {
    "id": "def-5",
    "category": "À chaud (+18)",
    "content": "Embrasser lentement le cou, l'oreille et la clavicule pendant deux minutes."
  },
  {
    "id": "def-6",
    "category": "À chaud (+18)",
    "content": "Laisser l'autre guider tes mains pendant une minute sans rien dire."
  },
  {
    "id": "def-7",
    "category": "À chaud (+18)",
    "content": "Faire monter la tension avec des caresses légères du bout des doigts."
  },
  {
    "id": "def-8",
    "category": "À chaud (+18)",
    "content": "Regarder l'autre droit dans les yeux en se déshabillant lentement."
  },
  {
    "id": "def-9",
    "category": "À chaud (+18)",
    "content": "Utiliser une huile de massage tiède sur le dos et les jambes."
  },
  {
    "id": "def-10",
    "category": "À chaud (+18)",
    "content": "Murmurer à l'oreille ce que tu as envie de lui faire ce soir."
  },
  {
    "id": "def-11",
    "category": "À chaud (+18)",
    "content": "Rester très proche l'un de l'autre sans s'embrasser pendant 30 secondes."
  },
  {
    "id": "def-12",
    "category": "À chaud (+18)",
    "content": "Faire un baiser passionné plaqué contre un mur."
  },
  {
    "id": "def-13",
    "category": "À chaud (+18)",
    "content": "Laisser l'autre choisir la position et le rythme pendant quelques minutes."
  },
  {
    "id": "def-14",
    "category": "À chaud (+18)",
    "content": "Utiliser un foulard ou une cravate pour attacher doucement les poignets."
  },
  {
    "id": "def-15",
    "category": "À chaud (+18)",
    "content": "Faire un massage des fesses et du bas du dos."
  },
  {
    "id": "def-16",
    "category": "À chaud (+18)",
    "content": "Jouer avec les lèvres et la langue très lentement sur tout le corps."
  },
  {
    "id": "def-17",
    "category": "À chaud (+18)",
    "content": "Faire monter la température uniquement avec des baisers et des respirations."
  },
  {
    "id": "def-18",
    "category": "À chaud (+18)",
    "content": "Garder les yeux bandés pendant que l'autre te fait monter l'excitation."
  },
  {
    "id": "def-19",
    "category": "À chaud (+18)",
    "content": "Faire un lap dance privé en musique."
  },
  {
    "id": "def-20",
    "category": "À chaud (+18)",
    "content": "Mordre la lèvre inférieure ou l'épaule doucement."
  },
  {
    "id": "def-21",
    "category": "Intimité (+18)",
    "content": "Essayer une position que vous n'avez jamais testée."
  },
  {
    "id": "def-22",
    "category": "Intimité (+18)",
    "content": "Faire l'amour face à un miroir."
  },
  {
    "id": "def-23",
    "category": "Intimité (+18)",
    "content": "Prendre une douche ou un bain chaud ensemble avec des gestes intimes."
  },
  {
    "id": "def-24",
    "category": "Intimité (+18)",
    "content": "Privilégier un rapport très lent et doux du début à la fin."
  },
  {
    "id": "def-25",
    "category": "Intimité (+18)",
    "content": "Privilégier un rapport intense, rapide et sans retenue."
  },
  {
    "id": "def-26",
    "category": "Intimité (+18)",
    "content": "Faire l'amour dans le noir complet."
  },
  {
    "id": "def-27",
    "category": "Intimité (+18)",
    "content": "Faire l'amour avec une lumière tamisée ou des bougies."
  },
  {
    "id": "def-28",
    "category": "Intimité (+18)",
    "content": "Faire un cunnilingus ou une fellation dédiée uniquement au plaisir de l'autre."
  },
  {
    "id": "def-29",
    "category": "Intimité (+18)",
    "content": "Faire un 69 ensemble."
  },
  {
    "id": "def-30",
    "category": "Intimité (+18)",
    "content": "Faire l'amour sur le canapé ou le tapis du salon."
  },
  {
    "id": "def-31",
    "category": "Intimité (+18)",
    "content": "Faire l'amour debout ou contre un meuble solide."
  },
  {
    "id": "def-32",
    "category": "Intimité (+18)",
    "content": "Faire l'amour sur le côté (cuillère) pour plus de proximité."
  },
  {
    "id": "def-33",
    "category": "Intimité (+18)",
    "content": "Faire l'amour en étant celui/celle qui mène complètement."
  },
  {
    "id": "def-34",
    "category": "Intimité (+18)",
    "content": "Se laisser totalement porter sans prendre l'initiative."
  },
  {
    "id": "def-35",
    "category": "Intimité (+18)",
    "content": "Faire une pause au milieu pour prolonger l'envie avant de continuer."
  },
  {
    "id": "def-36",
    "category": "Intimité (+18)",
    "content": "Utiliser un jouet intime ensemble."
  },
  {
    "id": "def-37",
    "category": "Intimité (+18)",
    "content": "Faire l'amour le matin dès le réveil."
  },
  {
    "id": "def-38",
    "category": "Intimité (+18)",
    "content": "Faire l'amour en silence, uniquement au toucher et au regard."
  },
  {
    "id": "def-39",
    "category": "Intimité (+18)",
    "content": "Faire un massage intime avant de passer à la suite."
  },
  {
    "id": "def-40",
    "category": "Intimité (+18)",
    "content": "Enchaîner deux moments intimes différents dans la même soirée."
  },
  {
    "id": "def-41",
    "category": "Fantasmes (+18)",
    "content": "Jouer une scène d'inconnus qui se rencontrent dans un bar ou un hôtel."
  },
  {
    "id": "def-42",
    "category": "Fantasmes (+18)",
    "content": "Jouer un jeu de domination douce et d'obéissance."
  },
  {
    "id": "def-43",
    "category": "Fantasmes (+18)",
    "content": "Donner des ordres courts et directs à l'autre pendant un moment intime."
  },
  {
    "id": "def-44",
    "category": "Fantasmes (+18)",
    "content": "Obéir à toutes les demandes de l'autre pendant 10 minutes."
  },
  {
    "id": "def-45",
    "category": "Fantasmes (+18)",
    "content": "Porter une tenue ou un sous-vêtement choisi spécialement pour l'autre."
  },
  {
    "id": "def-46",
    "category": "Fantasmes (+18)",
    "content": "Raconter un fantasme précis que tu n'as encore jamais osé dire."
  },
  {
    "id": "def-47",
    "category": "Fantasmes (+18)",
    "content": "Rejouer une scène inspirée d'un film ou d'une série hot."
  },
  {
    "id": "def-48",
    "category": "Fantasmes (+18)",
    "content": "Faire semblant de se faire surprendre dans une pièce."
  },
  {
    "id": "def-49",
    "category": "Fantasmes (+18)",
    "content": "L'autre choisit ta tenue du soir (et ce qu'il y a dessous)."
  },
  {
    "id": "def-50",
    "category": "Fantasmes (+18)",
    "content": "Faire monter le désir par messages ou audios avant de se retrouver."
  },
  {
    "id": "def-51",
    "category": "Fantasmes (+18)",
    "content": "Jouer à « interdiction de toucher » pendant deux minutes avant de céder."
  },
  {
    "id": "def-52",
    "category": "Fantasmes (+18)",
    "content": "Faire un jeu de questions-réponses très cru où chacun répond sans filtre."
  },
  {
    "id": "def-53",
    "category": "Fantasmes (+18)",
    "content": "Imaginer un scénario dans un lieu insolite."
  },
  {
    "id": "def-54",
    "category": "Fantasmes (+18)",
    "content": "L'autre décide de l'heure et du lieu du prochain rapprochement."
  },
  {
    "id": "def-55",
    "category": "Fantasmes (+18)",
    "content": "Faire une danse lente et suggestive près de l'autre."
  },
  {
    "id": "def-56",
    "category": "Dehors (+18)",
    "content": "S'embrasser passionnément dans un endroit un peu discret dehors."
  },
  {
    "id": "def-57",
    "category": "Dehors (+18)",
    "content": "Glisser la main sous les vêtements de l'autre dans un endroit couvert ou peu fréquenté."
  },
  {
    "id": "def-58",
    "category": "Dehors (+18)",
    "content": "Faire un câlin très collé et provoquant sur le siège arrière d'une voiture."
  },
  {
    "id": "def-59",
    "category": "Dehors (+18)",
    "content": "Sortir sans sous-vêtements sous ses habits (ou sous un manteau/pull ample)."
  },
  {
    "id": "def-60",
    "category": "Dehors (+18)",
    "content": "S'embrasser dans un ascenseur ou un escalier d'immeuble."
  },
  {
    "id": "def-61",
    "category": "Dehors (+18)",
    "content": "Envoyer une photo ou un message suggestif pendant que l'autre est dehors."
  },
  {
    "id": "def-62",
    "category": "Dehors (+18)",
    "content": "Faire un baiser dans le cou en public là où personne ne regarde."
  },
  {
    "id": "def-63",
    "category": "Dehors (+18)",
    "content": "Se toucher la cuisse ou la main sous la table lors d'une sortie."
  },
  {
    "id": "def-64",
    "category": "Dehors (+18)",
    "content": "Faire un arrêt rapide dans un endroit isolé en voiture."
  },
  {
    "id": "def-65",
    "category": "Dehors (+18)",
    "content": "Rester très proche et tactile sur un balcon ou une terrasse la nuit."
  },
  {
    "id": "def-66",
    "category": "Dehors (+18)",
    "content": "Se provoquer du regard en public en sachant ce qui attend à la maison."
  },
  {
    "id": "def-67",
    "category": "Dehors (+18)",
    "content": "Faire un baiser furtif et intense dans un couloir sombre."
  },
  {
    "id": "def-68",
    "category": "Questions (+18)",
    "content": "Quelle est la zone de ton corps qui te fait réagir le plus vite ?"
  },
  {
    "id": "def-69",
    "category": "Questions (+18)",
    "content": "Qu'est-ce qui t'excite le plus chez moi sans que je m'en rende forcément compte ?"
  },
  {
    "id": "def-70",
    "category": "Questions (+18)",
    "content": "Préfères-tu quand je prends les devants ou quand je te laisse faire ?"
  },
  {
    "id": "def-71",
    "category": "Questions (+18)",
    "content": "Quel est ton meilleur souvenir intime avec moi ?"
  },
  {
    "id": "def-72",
    "category": "Questions (+18)",
    "content": "Y a-t-il une chose que tu aimerais qu'on fasse plus souvent au lit ?"
  },
  {
    "id": "def-73",
    "category": "Questions (+18)",
    "content": "Quelle tenue ou quel style vestimentaire te paraît le plus sexy sur moi ?"
  },
  {
    "id": "def-74",
    "category": "Questions (+18)",
    "content": "Es-tu plutôt adepte des préliminaires longs ou d'aller droit au but ?"
  },
  {
    "id": "def-75",
    "category": "Questions (+18)",
    "content": "Qu'est-ce qui te fait monter le désir le plus facilement : le toucher, les mots ou le regard ?"
  },
  {
    "id": "def-76",
    "category": "Questions (+18)",
    "content": "Quelle est la chose la plus osée que tu aies déjà faite ou imaginée ?"
  },
  {
    "id": "def-77",
    "category": "Questions (+18)",
    "content": "Aimes-tu quand on se parle de manière crue ou plutôt douce pendant l'acte ?"
  },
  {
    "id": "def-78",
    "category": "Questions (+18)",
    "content": "Quel endroit de la maison tu aimerais tester pour un moment intime ?"
  },
  {
    "id": "def-79",
    "category": "Questions (+18)",
    "content": "Qu'est-ce que tu n'oserais jamais demander à voix haute mais que tu accepterais ?"
  },
  {
    "id": "def-80",
    "category": "Je n'ai jamais (+18)",
    "content": "Je n'ai jamais fait l'amour dans une voiture."
  },
  {
    "id": "def-81",
    "category": "Je n'ai jamais (+18)",
    "content": "Je n'ai jamais envoyé de photo ou vidéo sexy."
  },
  {
    "id": "def-82",
    "category": "Je n'ai jamais (+18)",
    "content": "Je n'ai jamais eu envie de quelqu'un dans un lieu public."
  },
  {
    "id": "def-83",
    "category": "Je n'ai jamais (+18)",
    "content": "Je n'ai jamais utilisé d'accessoire ou de jouet intime."
  },
  {
    "id": "def-84",
    "category": "Je n'ai jamais (+18)",
    "content": "Je n'ai jamais fait l'amour sous la douche."
  },
  {
    "id": "def-85",
    "category": "Je n'ai jamais (+18)",
    "content": "Je n'ai jamais été attaché(e) ou eu les yeux bandés."
  },
  {
    "id": "def-86",
    "category": "Je n'ai jamais (+18)",
    "content": "Je n'ai jamais fait l'amour avec quelqu'un d'autre dans la pièce à côté ou à proximité."
  },
  {
    "id": "def-87",
    "category": "Je n'ai jamais (+18)",
    "content": "Je n'ai jamais eu un coup de chaud immédiat juste en lisant un message."
  },
  {
    "id": "def-88",
    "category": "Je n'ai jamais (+18)",
    "content": "Je n'ai jamais fait semblant d'être endormi(e) pour voir ce que l'autre allait faire."
  },
  {
    "id": "def-89",
    "category": "Je n'ai jamais (+18)",
    "content": "Je n'ai jamais fait l'amour dans un endroit insolite."
  },
  {
    "id": "def-90",
    "category": "Défis (+18)",
    "content": "Tu as 60 secondes pour me faire monter la température uniquement avec des mots et des baisers."
  },
  {
    "id": "def-91",
    "category": "Défis (+18)",
    "content": "Enlève un vêtement de l'autre avec les dents ou très lentement."
  },
  {
    "id": "def-92",
    "category": "Défis (+18)",
    "content": "Reste immobile pendant que l'autre t'embrasse et te touche où il/elle veut pendant 45 secondes."
  },
  {
    "id": "def-93",
    "category": "Défis (+18)",
    "content": "Donne une note sur 10 et explique ce que tu veux tout de suite après."
  },
  {
    "id": "def-94",
    "category": "Défis (+18)",
    "content": "Fais deviner à l'autre quel vêtement tu vas retirer ensuite."
  },
  {
    "id": "def-95",
    "category": "Défis (+18)",
    "content": "Embrasse l'autre à trois endroits différents de son choix."
  },
  {
    "id": "def-96",
    "category": "Défis (+18)",
    "content": "Fais un compliment très osé en fixant l'autre sans détourner le regard."
  },
  {
    "id": "def-97",
    "category": "Défis (+18)",
    "content": "Choisis une musique sensuelle et danse collé(e) à l'autre pendant un morceau."
  }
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
const currentVoteLabel = document.getElementById("current-vote-label");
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

function renderVoteIndicator(cardId) {
  const existingVote = state.votes[cardId]?.[state.role] || null;
  currentVoteLabel.className = "vote-pill";
  if (!existingVote || !VOTE_LABELS[existingVote]) {
    currentVoteLabel.textContent = "Aucune";
    currentVoteLabel.classList.add("none");
    return;
  }
  currentVoteLabel.textContent = VOTE_LABELS[existingVote];
  currentVoteLabel.classList.add(existingVote);
}

function renderCard() {
  const deck = getFilteredCards();
  if (deck.length === 0) {
    cardCategory.textContent = "Vide";
    cardText.textContent = "Aucune carte dans cette catégorie.";
    deckCounter.textContent = "0 / 0";
    renderVoteIndicator(null);
    return;
  }
  if (state.currentIndex >= deck.length) state.currentIndex = 0;
  const card = deck[state.currentIndex];
  cardCategory.textContent = card.category;
  cardText.textContent = card.content;
  deckCounter.textContent = `${state.currentIndex + 1} / ${deck.length}`;
  renderVoteIndicator(card.id);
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
  if (!["oui", "non", "peut-etre"].includes(choice)) return;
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
