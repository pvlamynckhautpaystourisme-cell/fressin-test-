"use strict";

const SPOTS = {
  donjon: {
    emoji: "🗼",
    title: "Le donjon",
    text: "Le donjon, c'est la grande tour la plus haute du château ! De là-haut, les guetteurs surveillaient tout autour : les champs, la forêt et la vallée de la Planquette. Si un danger arrivait, ils donnaient l'alerte. Au château de Fressin, le donjon était entouré de sept autres tours rondes : huit tours en tout, reliées par des murs épais !"
  },
  tours: {
    emoji: "🛡️",
    title: "Les huit tours rondes",
    text: "Le château de Fressin avait huit tours cylindriques, c'est-à-dire en forme de gros tubes ronds. Pourquoi rondes ? Parce que les boulets de canon glissent sur les murs ronds au lieu de les casser ! Les tours étaient reliées par des courtines et formaient une grande forteresse."
  },
  courtines: {
    emoji: "🧱",
    title: "Les courtines",
    text: "Une courtine, c'est le grand mur qui relie deux tours. À Fressin, les courtines étaient si épaisses qu'on pouvait presque se promener dessus ! Les soldats montaient en haut du mur pour tirer des flèches et surveiller l'ennemi."
  },
  douves: {
    emoji: "🌊",
    title: "Les douves",
    text: "Les douves sont des trous profonds remplis d'eau qui entourent le château. Elles empêchaient les ennemis de creuser sous les murs ou d'approcher avec leurs échelles. Pas facile de traverser sans le pont-levis !"
  },
  barbacane: {
    emoji: "🏰",
    title: "La barbacane",
    text: "À la fin du XVᵉ siècle, les canons deviennent très puissants. Alors le château se dote d'une barbacane : une sorte de petit fort avancé devant l'entrée. Les attaquants devaient d'abord la franchir avant d'atteindre la vraie porte. Malin !"
  },
  cour: {
    emoji: "🌞",
    title: "La cour d'honneur",
    text: "À l'intérieur des murs se trouvait une grande cour rectangulaire. Le château n'était pas qu'une forteresse : c'était aussi une belle maison où vivait la famille de Créquy, avec des pièces richement décorées. Les serviteurs, les chevaux et même des banquets animaient la cour !"
  },
  jardins: {
    emoji: "🌿",
    title: "Les jardins médiévaux",
    text: "Aujourd'hui, tu peux visiter les jardins médiévaux du château. On y cultive comme au Moyen Âge : des plantes pour soigner, pour cuisiner et des fleurs qui embaument. La nature a repris ses droits sur les ruines : les oiseaux chantent et les arbres ont poussé !"
  },
  souterrains: {
    emoji: "🕯️",
    title: "Les souterrains",
    text: "Sous le château, il y a des souterrains mystérieux ! On peut les visiter : imagine, un tunnel sombre construit il y a plus de 500 ans… Les archéologues ont aussi fouillé les ruines en 1923 et 1924 pour découvrir les secrets cachés sous la terre."
  }
};

const WORDS = [
  { emoji: "🗼", word: "Donjon", def: "La tour la plus haute et la plus solide du château, où l'on se réfugie en cas d'attaque." },
  { emoji: "🧱", word: "Courtine", def: "Le grand mur entre deux tours. Ça ne fait pas du tout penser à une ride !" },
  { emoji: "🌉", word: "Pont-levis", def: "Un pont qu'on relève avec des cordes pour fermer l'entrée du château. Hop, personne ne rentre !" },
  { emoji: "🐕", word: "Herse", def: "Une grille en fer qui glisse pour fermer la porte, avec des pointes en bas. Gare aux doigts !" },
  { emoji: "🌊", word: "Douves", def: "Le grand trou d'eau autour du château. Les poissons adorent, les assiégeants beaucoup moins." },
  { emoji: "🛡️", word: "Barbacane", def: "Un petit fort placé devant la porte pour la protéger. Une super sécurité !" },
  { emoji: "✨", word: "Toison d'or", def: "Un ordre de chevaliers très prestigieux créé par le duc de Bourgogne. Jean V de Créquy a été l'un des premiers chevaliers !" },
  { emoji: "⛏️", word: "Archéologue", def: "Un scientifique qui fouille la terre pour découvrir les traces du passé, comme au château en 1923 !" }
];

const TIMELINE = [
  { year: "Vers 1440", emoji: "🔨", text: "Jean V de Créquy, conseiller du duc de Bourgogne Philippe le Bon, fait construire le château de Fressin dans la vallée de la Planquette. C'est à la fois une forteresse et une belle maison." },
  { year: "1450", emoji: "🎉", text: "Le château est terminé : huit tours rondes, des courtines épaisses, une barbacane et de beaux jardins. La famille de Créquy est au sommet de sa puissance !" },
  { year: "Après 1515", emoji: "🚪", text: "Les sires de Créquy quittent le château. Il reste pourtant une place de guerre, entre le royaume de France et les Pays-Bas espagnols. Quelle région disputée !" },
  { year: "1658", emoji: "💥", text: "Balthazar de Fargues, gouverneur de Hesdin, a osé tirer au canon sur l'armée du roi Louis XIV ! Par peur des représailles, il fait détruire le château de Fressin… et d'autres châteaux aussi." },
  { year: "XVIIᵉ–XIXᵉ siècle", emoji: "🪨", text: "Les ruines servent même de carrière de pierres ! La nature recouvre tout, mais en 1852 le site est sauvé et remis en valeur." },
  { year: "1923–1924", emoji: "⛏️", text: "Le sénateur Jules Elby achète les ruines et fait réaliser de grandes fouilles archéologiques. On redécouvre les secrets du château !" },
  { year: "1996", emoji: "📜", text: "Les ruines, le sol et le sous-sol deviennent monument historique. Elles sont maintenant protégées pour toujours." },
  { year: "Aujourd'hui", emoji: "🦉", text: "Tu peux visiter les vestiges, les jardins médiévaux et les souterrains ! Et tous les étés, le spectacle des Nuits enchantées fait revivre Dame Brunehilde sous les étoiles." }
];

const QUIZ = [
  {
    q: "Qui a fait construire le château de Fressin vers 1440 ?",
    answers: ["Jean V de Créquy", "Le roi Louis XIV", "Vercingétorix"],
    correct: 0,
    fact: "Oui ! Jean V de Créquy était conseiller et chambellan du duc de Bourgogne Philippe le Bon."
  },
  {
    q: "Combien de tours rondes avait le château ?",
    answers: ["Deux", "Huit", "Vingt"],
    correct: 1,
    fact: "Huit tours cylindriques, dont un donjon, reliées par des courtines !"
  },
  {
    q: "Comment s'appelle le grand mur entre deux tours ?",
    answers: ["Une courtine", "Une ride", "Une corniche"],
    correct: 0,
    fact: "Une courtine ! À Fressin, ces murs étaient très épais."
  },
  {
    q: "Comment s'appelle la rivière qui coule près du château ?",
    answers: ["La Seine", "La Planquette", "Le Nil"],
    correct: 1,
    fact: "La Planquette ! Le château domine sa jolie vallée boisée."
  },
  {
    q: "Qui a fait détruire le château en 1658 ?",
    answers: ["Balthazar de Fargues", "Dame Brunehilde", "Jules César"],
    correct: 0,
    fact: "Balthazar de Fargues, gouverneur de Hesdin, l'a fait démolir par peur d'une attaque du roi de France."
  },
  {
    q: "Pourquoi les tours du château étaient-elles rondes ?",
    answers: ["Pour être plus jolies", "Pour que les boulets de canon glissent", "Pour faire des jeux de roulette"],
    correct: 1,
    fact: "Les murs ronds renvoient les boulets : c'était une super défense contre l'artillerie !"
  },
  {
    q: "Qu'est-ce qu'on peut encore visiter aujourd'hui au château ?",
    answers: ["Les jardins médiévaux et les souterrains", "Un parking souterrain", "Le musée du chocolat"],
    correct: 0,
    fact: "Oui ! Les jardins médiévaux, les souterrains, et tous les étés le spectacle des Nuits enchantées."
  },
  {
    q: "Depuis quelle année les ruines sont-elles monument historique ?",
    answers: ["1492", "1996", "3000"],
    correct: 1,
    fact: "Depuis 1996 ! Les ruines, le sol et le sous-sol sont protégés."
  }
];

const state = {
  stars: Number(localStorage.getItem("fressin-stars") || 0),
  discovered: JSON.parse(localStorage.getItem("fressin-discovered") || "[]"),
  quizBest: localStorage.getItem("fressin-quiz-best"),
  quizIndex: 0,
  quizScore: 0
};

const $ = (sel) => document.querySelector(sel);

function save() {
  localStorage.setItem("fressin-stars", String(state.stars));
  localStorage.setItem("fressin-discovered", JSON.stringify(state.discovered));
  if (state.quizBest) localStorage.setItem("fressin-quiz-best", state.quizBest);
}

function addStars(n) {
  state.stars += n;
  save();
  $("#stars-count").textContent = state.stars;
  confetti();
}

function showScreen(name) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  $(`#screen-${name}`).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function confetti() {
  const layer = $("#confetti-layer");
  const colors = ["#f2a93b", "#4f9b52", "#a3552e", "#6aa4d8", "#e8557f", "#ffd93d"];
  for (let i = 0; i < 40; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    c.style.animationDelay = Math.random() * 0.4 + "s";
    layer.appendChild(c);
    setTimeout(() => c.remove(), 2200);
  }
}

function openModal(html) {
  $("#modal-content").innerHTML = html;
  $("#modal").hidden = false;
}

function closeModal() {
  $("#modal").hidden = true;
}

function spotEmoji(key) {
  return { donjon: "🗼", tours: "🛡️", courtines: "🧱", douves: "🌊", barbacane: "🏰", cour: "🌞", jardins: "🌿", souterrains: "🕯️" }[key] || "⭐";
}

function updateExploreProgress() {
  $("#progress-explore").textContent = `${state.discovered.length}/${Object.keys(SPOTS).length}`;
  $("#spot-progress").innerHTML = Object.keys(SPOTS)
    .map((k) => {
      const done = state.discovered.includes(k);
      return `<button class="spot-chip ${done ? "done" : ""}" data-spot="${k}">${spotEmoji(k)} ${SPOTS[k].title}${done ? " ✔" : ""}</button>`;
    })
    .join("");
  document.querySelectorAll(".hotspot").forEach((h) => {
    if (state.discovered.includes(h.dataset.spot)) h.classList.add("discovered");
  });
}

function discoverSpot(key) {
  const spot = SPOTS[key];
  if (!spot) return;
  openModal(`
    <span class="modal-emoji">${spot.emoji}</span>
    <h3>${spot.title}</h3>
    <p>${spot.text}</p>
  `);
  if (!state.discovered.includes(key)) {
    state.discovered.push(key);
    addStars(1);
    save();
  }
  updateExploreProgress();
}

function initExplore() {
  document.querySelectorAll(".hotspot").forEach((el) => {
    const go = () => discoverSpot(el.dataset.spot);
    el.addEventListener("click", go);
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  });
  $("#spot-progress").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-spot]");
    if (chip) discoverSpot(chip.dataset.spot);
  });
  updateExploreProgress();
}

function initWords() {
  $("#words-grid").innerHTML = WORDS.map(
    (w, i) => `
    <button class="word-card" data-word="${i}">
      <span class="word-emoji">${w.emoji}</span>
      <span class="word-name">${w.word}</span>
    </button>`
  ).join("");
  $("#words-grid").addEventListener("click", (e) => {
    const card = e.target.closest("[data-word]");
    if (!card) return;
    const w = WORDS[Number(card.dataset.word)];
    openModal(`
      <span class="modal-emoji">${w.emoji}</span>
      <h3>${w.word}</h3>
      <p>${w.def}</p>
    `);
    addStars(0);
  });
}

function initTimeline() {
  $("#timeline").innerHTML = TIMELINE.map(
    (t) => `
    <div class="timeline-item">
      <div class="timeline-card">
        <div class="timeline-year">${t.emoji} ${t.year}</div>
        <div class="timeline-text">${t.text}</div>
      </div>
    </div>`
  ).join("");
}

function renderQuestion() {
  const q = QUIZ[state.quizIndex];
  $("#quiz-box").innerHTML = `
    <div class="quiz-progress">Question ${state.quizIndex + 1} / ${QUIZ.length} · Score : ${state.quizScore} ⭐</div>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-answers">
      ${q.answers.map((a, i) => `<button class="quiz-answer" data-answer="${i}">${a}</button>`).join("")}
    </div>
    <div class="quiz-feedback" id="quiz-feedback"></div>
    <button class="quiz-next" id="quiz-next">Suivant ➜</button>
  `;
  $("#quiz-box").querySelectorAll(".quiz-answer").forEach((btn) => {
    btn.addEventListener("click", () => answerQuestion(Number(btn.dataset.answer)));
  });
  $("#quiz-next").addEventListener("click", () => {
    state.quizIndex += 1;
    if (state.quizIndex < QUIZ.length) renderQuestion();
    else renderQuizResult();
  });
}

function answerQuestion(i) {
  const q = QUIZ[state.quizIndex];
  const buttons = $("#quiz-box").querySelectorAll(".quiz-answer");
  buttons.forEach((b) => (b.disabled = true));
  buttons[q.correct].classList.add("correct");
  const isCorrect = i === q.correct;
  if (!isCorrect) buttons[i].classList.add("wrong");
  if (isCorrect) {
    state.quizScore += 1;
    addStars(1);
    confetti();
  }
  $("#quiz-feedback").textContent = (isCorrect ? "🎉 Bravo ! " : "💭 Presque ! ") + q.fact;
  const next = $("#quiz-next");
  next.style.display = "inline-block";
  next.textContent = state.quizIndex === QUIZ.length - 1 ? "Voir mon diplôme 🏆" : "Suivant ➜";
}

function renderQuizResult() {
  const s = state.quizScore;
  let rank = "Écuyer curieux 🐣";
  if (s >= 4) rank = "Garde du château 🛡️";
  if (s >= 6) rank = "Chevalier de Fressin ⚔️";
  if (s === QUIZ.length) rank = "Grand Maître du donjon 🏰👑";
  if (!state.quizBest || s > Number(state.quizBest)) {
    state.quizBest = String(s);
    save();
  }
  $("#progress-quiz").textContent = `Meilleur score : ${state.quizBest}/${QUIZ.length}`;
  $("#quiz-box").innerHTML = `
    <div class="quiz-result">
      <div class="quiz-progress">Ton meilleur score : ${state.quizBest}/${QUIZ.length} ⭐</div>
      <div class="diploma">
        <strong>Diplôme de Chevalier</strong><br/>
        🏰 Les vestiges du château de Fressin 🏰<br/><br/>
        ${s}/${QUIZ.length} bonnes réponses<br/>
        Tu obtiens le rang de <strong>${rank}</strong>
      </div>
      <p>Dame Brunehilde est fière de toi ! Bouh-hou ! 🦉</p>
      <button class="quiz-restart" id="quiz-restart">Rejouer 🔄</button>
    </div>
  `;
  confetti();
  $("#quiz-restart").addEventListener("click", () => {
    state.quizIndex = 0;
    state.quizScore = 0;
    renderQuestion();
  });
}

function initQuiz() {
  renderQuestion();
}

function initNav() {
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      showScreen(btn.dataset.nav);
    });
  });
  $("#btn-home").addEventListener("click", () => showScreen("home"));
  $("#modal-close").addEventListener("click", closeModal);
  $("#modal").addEventListener("click", (e) => {
    if (e.target === $("#modal")) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

function init() {
  $("#stars-count").textContent = state.stars;
  if (state.quizBest) $("#progress-quiz").textContent = `Meilleur score : ${state.quizBest}/${QUIZ.length}`;
  initNav();
  initExplore();
  initWords();
  initTimeline();
  initQuiz();
  showScreen("home");
}

document.addEventListener("DOMContentLoaded", init);
