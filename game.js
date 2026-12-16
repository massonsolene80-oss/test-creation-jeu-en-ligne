(() => {
  "use strict";

  const SAVE_KEY = "my-little-party-save-v1";
  const STARTING_COINS = 150;
  const animals = [
    { id: "cat", name: "Chat", emoji: "🐱" },
    { id: "rabbit", name: "Lapin", emoji: "🐰" },
    { id: "bear", name: "Ours", emoji: "🐻" },
    { id: "fox", name: "Renard", emoji: "🦊" },
    { id: "mouse", name: "Souris", emoji: "🐭" },
    { id: "dog", name: "Chien", emoji: "🐶" },
    { id: "duck", name: "Canard", emoji: "🦆" },
    { id: "panda", name: "Panda", emoji: "🐼" },
    { id: "hamster", name: "Hamster", emoji: "🐹" },
    { id: "deer", name: "Cerf", emoji: "🦌" }
  ];
  const shops = {
    bakery: { name: "La pâtisserie", icon: "🍰", color: "#f8d8c6", subtitle: "Des douceurs faites avec amour", greeting: "Mmm, ça sent la fraise et le sucre par ici !" },
    decor: { name: "La déco jolie", icon: "🎈", color: "#e0d7ef", subtitle: "Le petit monde des fêtes enchantées", greeting: "Ces guirlandes vont transformer la fête !" },
    candy: { name: "La confiserie", icon: "🍬", color: "#f5ced3", subtitle: "Des bonbons à croquer… ou à offrir !", greeting: "Oh là là, toutes ces petites gourmandises !" },
    market: { name: "Le petit marché", icon: "🥤", color: "#d3e2ce", subtitle: "Tout frais, tout fruité, tout pétillant", greeting: "De quoi trinquer à cette belle journée !" },
    gift: { name: "Cadeaux & Cie", icon: "🎁", color: "#f4e3a9", subtitle: "De jolies attentions pour un grand jour", greeting: "Le cadeau parfait se cache peut-être ici." }
  };
  const products = [
    { id: "berry-cake", shop: "bakery", name: "Gâteau fraise & crème", emoji: "🍰", price: 38, desc: "Le grand gâteau rose dont rêve Lila.", tag: "cake" },
    { id: "cupcakes", shop: "bakery", name: "Cupcakes fleuris", emoji: "🧁", price: 16, desc: "Tout petits, tout doux, tout mignons.", tag: "dessert" },
    { id: "cookies", shop: "bakery", name: "Cookies cœur", emoji: "🍪", price: 10, desc: "Des biscuits à partager entre amis.", tag: "dessert" },
    { id: "macarons", shop: "bakery", name: "Macarons pastel", emoji: "🍥", price: 14, desc: "Un assortiment rose et vanille.", tag: "dessert" },
    { id: "donuts", shop: "bakery", name: "Donuts confettis", emoji: "🍩", price: 12, desc: "Une pluie de petites étoiles sucrées.", tag: "dessert" },
    { id: "candles", shop: "bakery", name: "Bougies scintillantes", emoji: "🕯️", price: 6, desc: "Fais un vœu, le plus joli de tous !", tag: "dessert" },
    { id: "balloons", shop: "decor", name: "Ballons fraise", emoji: "🎈", price: 14, desc: "Un bouquet de ballons rose bonbon.", tag: "decor" },
    { id: "garland", shop: "decor", name: "Guirlande de fanions", emoji: "🏳️", price: 12, desc: "Pour décorer la salle en un clin d'œil.", tag: "decor" },
    { id: "banner", shop: "decor", name: "Banderole joyeux anniversaire", emoji: "🎀", price: 15, desc: "La touche magique au-dessus du gâteau.", tag: "decor" },
    { id: "tablecloth", shop: "decor", name: "Nappe à petits cœurs", emoji: "🧺", price: 10, desc: "La plus jolie table de tout le quartier.", tag: "decor" },
    { id: "plates", shop: "decor", name: "Assiettes fleuries", emoji: "🍽️", price: 8, desc: "Un service délicat pour les invités.", tag: "decor" },
    { id: "cups", shop: "decor", name: "Gobelets pastel", emoji: "🥤", price: 7, desc: "Tout le monde aura son petit verre.", tag: "decor" },
    { id: "gummies", shop: "candy", name: "Bonbons fraises", emoji: "🍓", price: 8, desc: "Les préférés de Lila, tout tendres.", tag: "treats" },
    { id: "lollipops", shop: "candy", name: "Sucettes cœur", emoji: "🍭", price: 7, desc: "Des petits cœurs à garder ou croquer.", tag: "treats" },
    { id: "chocolates", shop: "candy", name: "Chocolats surprise", emoji: "🍫", price: 11, desc: "Une surprise fondante dans chaque boîte.", tag: "treats" },
    { id: "treat-bags", shop: "candy", name: "Sachets de friandises", emoji: "🍬", price: 12, desc: "Un souvenir gourmand pour chaque ami.", tag: "treats" },
    { id: "juice", shop: "market", name: "Jus de fraise", emoji: "🍹", price: 10, desc: "Frais et fruité, un vrai délice !", tag: "drinks" },
    { id: "lemonade", shop: "market", name: "Limonade maison", emoji: "🍋", price: 8, desc: "Avec une petite rondelle de citron.", tag: "drinks" },
    { id: "soda", shop: "market", name: "Soda pétillant", emoji: "🥤", price: 9, desc: "Des bulles pour les grands jours.", tag: "drinks" },
    { id: "fruit-basket", shop: "market", name: "Panier de fruits", emoji: "🍉", price: 13, desc: "Un panier coloré et plein de vitamines.", tag: "drinks" },
    { id: "plush", shop: "gift", name: "Peluche fraisinette", emoji: "🧸", price: 24, desc: "Un câlin tout doux à garder longtemps.", tag: "gift" },
    { id: "flowers", shop: "gift", name: "Bouquet de fleurs", emoji: "💐", price: 18, desc: "Un bouquet cueilli ce matin.", tag: "gift" },
    { id: "birthday-card", shop: "gift", name: "Carte faite main", emoji: "💌", price: 9, desc: "Écris un petit mot plein d'amour.", tag: "gift" },
    { id: "music-box", shop: "gift", name: "Boîte à musique rare", emoji: "🎼", price: 32, desc: "Une mélodie secrète pour Lila. ✨", tag: "gift", rare: true }
  ];
  const missions = [
    { id: "cake", label: "Trouver le gâteau", hint: "Une douceur à la pâtisserie", tag: "cake", emoji: "🍰" },
    { id: "decor", label: "Décorer la fête", hint: "Une jolie déco de la boutique fête", tag: "decor", emoji: "🎈" },
    { id: "treats", label: "Prévoir les gourmandises", hint: "Des friandises à partager", tag: "treats", emoji: "🍬" },
    { id: "drinks", label: "Choisir les boissons", hint: "De quoi trinquer tous ensemble", tag: "drinks", emoji: "🥤" },
    { id: "gift", label: "Trouver une surprise pour Lila", hint: "Un cadeau choisi avec le cœur", tag: "gift", emoji: "🎁" }
  ];
  const defaultState = () => ({
    screen: "welcome", player: null, playerName: "", coins: STARTING_COINS, inventory: {},
    accepted: false, setup: {}, celebrated: false, rewardClaimed: false
  });
  let state = loadState();
  let toastTimer;
  let currentShop = null;
  let townPosition = { left: "50%", top: "76%" };
  let musicEnabled = loadMusicPreference();
  let musicPlaying = false;
  let musicContext = null;
  let musicMaster = null;
  let musicLoop = null;
  let musicSuspendTimer = null;
  const game = document.querySelector("#game");
  const toast = document.querySelector("#toast");
  const musicToggle = document.querySelector("#music-toggle");

  function loadMusicPreference() {
    try { return localStorage.getItem("my-little-party-music") !== "off"; }
    catch (error) { console.warn("La préférence musicale n'a pas pu être lue.", error); return true; }
  }
  function saveMusicPreference() {
    try { localStorage.setItem("my-little-party-music", musicEnabled ? "on" : "off"); }
    catch (error) { console.warn("La préférence musicale n'a pas pu être sauvegardée.", error); }
  }
  function updateMusicButton() {
    musicToggle.classList.toggle("is-playing", musicPlaying);
    musicToggle.setAttribute("aria-pressed", String(musicPlaying));
    const label = musicPlaying ? "Couper la musique" : musicEnabled ? "Activer la musique" : "Musique coupée";
    musicToggle.setAttribute("aria-label", label);
    document.querySelector("#music-label").textContent = label;
  }
  function playTone(frequency, start, duration, volume) {
    const oscillator = musicContext.createOscillator();
    const envelope = musicContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, start);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(volume, start + 0.12);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(envelope);
    envelope.connect(musicMaster);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }
  function playMusicPhrase() {
    if (!musicContext || !musicPlaying) return;
    const start = musicContext.currentTime + 0.04;
    const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 698.46, 783.99];
    melody.forEach((note, index) => playTone(note, start + index * 0.52, 0.78, 0.12));
    [261.63, 329.63, 392].forEach((note) => playTone(note, start, 4.3, 0.025));
  }
  function startMusic() {
    if (!musicEnabled || musicPlaying) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      showToast("La musique n'est pas prise en charge par ce navigateur.");
      return;
    }
    try {
      if (!musicContext) {
        musicContext = new AudioContext();
        musicMaster = musicContext.createGain();
        musicMaster.gain.value = 0;
        musicMaster.connect(musicContext.destination);
      }
      clearTimeout(musicSuspendTimer);
      const begin = () => {
        if (!musicEnabled) return;
        musicPlaying = true;
        musicMaster.gain.cancelScheduledValues(musicContext.currentTime);
        musicMaster.gain.setTargetAtTime(0.38, musicContext.currentTime, 0.35);
        playMusicPhrase();
        musicLoop = window.setInterval(playMusicPhrase, 4600);
        updateMusicButton();
      };
      if (musicContext.state === "suspended") {
        musicContext.resume().then(begin).catch((error) => {
          console.warn("La musique n'a pas pu démarrer.", error);
          showToast("Impossible de démarrer la musique pour le moment.");
        });
      } else {
        begin();
      }
    } catch (error) {
      console.warn("La musique n'a pas pu démarrer.", error);
      showToast("Impossible de démarrer la musique pour le moment.");
    }
  }
  function stopMusic() {
    musicPlaying = false;
    clearInterval(musicLoop);
    musicLoop = null;
    if (musicContext && musicMaster && musicContext.state === "running") {
      musicMaster.gain.cancelScheduledValues(musicContext.currentTime);
      musicMaster.gain.setTargetAtTime(0, musicContext.currentTime, 0.12);
      musicSuspendTimer = window.setTimeout(() => {
        if (!musicPlaying && musicContext.state === "running") musicContext.suspend();
      }, 500);
    }
    updateMusicButton();
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(SAVE_KEY);
      if (!saved) return defaultState();
      const parsed = JSON.parse(saved);
      const base = defaultState();
      if (!parsed || typeof parsed !== "object" || !["welcome", "character", "message", "town", "shop", "party", "finished"].includes(parsed.screen)) return base;
      return { ...base, ...parsed, inventory: parsed.inventory && typeof parsed.inventory === "object" ? parsed.inventory : {}, setup: parsed.setup && typeof parsed.setup === "object" ? parsed.setup : {} };
    } catch (error) {
      console.warn("La sauvegarde n'a pas pu être lue.", error);
      return defaultState();
    }
  }
  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }
    catch (error) { console.warn("La progression n'a pas pu être sauvegardée.", error); }
  }
  function getAnimal() { return animals.find((animal) => animal.id === state.player) || animals[0]; }
  function ownedCount(id) { return Number.isInteger(state.inventory[id]) ? state.inventory[id] : 0; }
  function hasTag(tag) { return products.some((product) => product.tag === tag && ownedCount(product.id) > 0); }
  function completedMissions() { return missions.filter((mission) => hasTag(mission.tag)); }
  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }
  function setScreen(screen) { state.screen = screen; save(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }
  function startFresh() {
    if (state.screen !== "welcome" && !window.confirm("Recommencer l'aventure ? Ta partie actuelle sera effacée.")) return;
    state = defaultState(); currentShop = null; save(); render();
  }
  function header() {
    const animal = getAnimal();
    const count = completedMissions().length;
    const allDone = count === missions.length;
    return `<header class="topbar">
      <div class="brand"><span class="brand-mark">🎀</span><span>MY LITTLE PARTY</span></div>
      <div class="top-actions">
        ${state.player ? `<div class="player-pill"><span class="avatar">${animal.emoji}</span><span>${escapeHtml(state.playerName)}</span></div>` : ""}
        ${state.player ? `<div class="coin-pill" aria-label="${state.coins} pièces">🪙 <span>${state.coins}</span></div>` : ""}
        ${state.accepted ? `<button class="icon-btn" type="button" data-action="inventory" title="Mon inventaire" aria-label="Ouvrir mon inventaire">🎒</button><button class="icon-btn" type="button" data-action="missions" title="Ma mission" aria-label="Voir ma mission">📋</button>` : ""}
        <button class="icon-btn" type="button" data-action="restart" title="Recommencer" aria-label="Recommencer la partie">↻</button>
      </div>
    </header>${state.accepted && ["town", "shop", "party"].includes(state.screen) ? `
    <section class="quest-strip" aria-label="Progression de la mission">
      <div class="quest-info"><span class="quest-icon">🍓</span><div><strong>La fête de Lila</strong><span>Un anniversaire rose & fruité</span></div></div>
      <div class="quest-progress"><div class="progress-label"><span>Mission</span><span>${count}/${missions.length}</span></div><div class="progress-track"><div class="progress-fill" style="width:${count / missions.length * 100}%"></div></div></div>
      ${allDone ? `<button type="button" class="btn small primary" data-action="open-party">Préparer la fête ✨</button>` : ""}
    </section>` : ""}`;
  }
  function welcomeScreen() {
    return `<section class="screen screen-center"><div class="paper-card">
      <p class="eyebrow">Une petite aventure tout en douceur</p>
      <div class="hero-art"><div class="hero-sun"></div><div class="hero-bush"></div><span class="sparkle one">✦</span><span class="sparkle two">♡</span><span class="hero-animal">🐰</span></div>
      <h1>MY LITTLE<br>PARTY <span style="color:var(--pink-deep)">🎀</span></h1>
      <p class="subtitle">Une fête surprise, cinq petites boutiques et un adorable ami à rendre heureux. Prêt·e pour une journée magique ?</p>
      <button class="btn primary" type="button" data-action="start">Commencer l'aventure <span>→</span></button>
      <p class="tiny-note">Un petit monde à toi · ta partie est sauvegardée automatiquement</p>
    </div></section>`;
  }
  function characterScreen() {
    const selected = state.player || "cat";
    return `<section class="screen screen-center"><div class="character-panel">
      <div class="panel-heading"><div><p class="eyebrow">Étape 1 · Fais connaissance</p><h2>Qui part à l'aventure ?</h2><p>Choisis ton petit compagnon préféré.</p></div><span style="font-size:2.5rem">🌷</span></div>
      <div class="animal-grid">${animals.map((animal) => `<button type="button" class="animal-card ${animal.id === selected ? "selected" : ""}" data-action="select-animal" data-id="${animal.id}" aria-pressed="${animal.id === selected}"><span class="animal-emoji">${animal.emoji}</span><span class="animal-name">${animal.name}</span></button>`).join("")}</div>
      <label class="name-field">Son petit prénom<input id="player-name" maxlength="16" autocomplete="off" placeholder="Par exemple : Miel" value="${escapeHtml(state.playerName)}"></label>
      <div class="button-row"><button type="button" class="btn primary" data-action="confirm-character">C'est parti ! <span>♡</span></button></div>
    </div></section>`;
  }
  function messageScreen() {
    return `<section class="screen screen-center"><div class="phone-wrap">
      <div class="phone-top"></div><div class="phone-card">
        <div class="phone-status"><span>9:41</span><span>${getAnimal().emoji} ${escapeHtml(state.playerName)} · ●●● ▰</span></div>
        <p class="eyebrow">Ding ding ! Un nouveau message…</p>
        <div class="message-head"><span class="message-face">🐻</span><div><strong>Lila</strong><p>maintenant · meilleure amie</p></div></div>
        <div class="message-bubble">Coucouuu !! 💗<br><br>Mon anniversaire approche et j'aimerais trop que tu m'aides à organiser ma fête !<br><br>Cette année, j'aimerais un anniversaire sur le thème des fraises et du rose pastel 🍓🎀<br><br>Il me faudrait une jolie décoration, un gâteau, des boissons, des bonbons et plein de petites surprises pour mes invités !<br><br>Je compte sur toi !!</div>
        <div class="theme-pill">🍓 Mission : une fête fraise & rose</div>
        <div class="button-row"><button type="button" class="btn primary" data-action="accept-mission">Bien sûr, je m'en occupe !</button><button type="button" class="btn cream" data-action="view-mission">Voir ma mission</button></div>
      </div>
    </div></section>`;
  }
  function townScreen() {
    const position = townPosition;
    return `<section class="screen">
      ${header()}
      <div class="town-scene" aria-label="Carte du village, clique sur une boutique pour y entrer">
        <div class="town-title">🌼 Petit village des amis 🌼</div>
        <span class="flower f1">✿</span><span class="flower f2">✿</span><span class="flower f3">✿</span><span class="flower f4">✿</span>
        ${Object.entries(shops).map(([id, shop]) => `<button type="button" class="shop-building ${id}" data-action="enter-shop" data-shop="${id}" aria-label="Entrer dans ${shop.name}"><span class="shop-awning" aria-hidden="true"></span><span class="shop-window" aria-hidden="true"><span class="shop-icon">${shop.icon}</span></span><span class="shop-door" aria-hidden="true"></span><span class="shop-label">${shop.name}</span>${hasTag(missions.find((mission) => mission.tag === (id === "bakery" ? "cake" : id === "decor" ? "decor" : id === "candy" ? "treats" : id === "market" ? "drinks" : "gift")).tag) ? `<span class="shop-open" title="Mission accomplie">✓</span>` : ""}</button>`).join("")}
        <div class="player-marker" style="left:${position.left};top:${position.top}"><span class="marker-animal">${getAnimal().emoji}</span><span class="marker-shadow"></span></div>
        <div class="speech-bubble" id="town-speech">Par quelle boutique on commence ? ✨</div>
      </div>
      <div class="town-footer">Clique sur une boutique pour y entrer · Tu peux revenir quand tu veux 💛</div>
    </section>`;
  }
  function shopScreen() {
    const shop = shops[currentShop];
    if (!shop) { state.screen = "town"; return townScreen(); }
    return `<section class="screen shop-screen">
      ${header()}
      <div class="shop-banner" style="--shop-bg:${shop.color}">
        <div class="shop-banner-copy"><p class="eyebrow">${shop.icon} Petite boutique</p><h2>${shop.name}</h2><p>${shop.subtitle}</p></div><span class="shop-big-icon">${shop.icon}</span>
      </div>
      <div class="product-grid">${products.filter((product) => product.shop === currentShop).map((product) => {
        const quantity = ownedCount(product.id);
        const canAfford = state.coins >= product.price;
        return `<article class="product-card">${quantity ? `<span class="owned-count" title="${quantity} dans l'inventaire">×${quantity}</span>` : ""}${product.rare ? `<span class="eyebrow" style="position:absolute;top:15px;right:13px;font-size:.62rem">✨ rare</span>` : ""}
          <div class="product-emoji">${product.emoji}</div><h3>${product.name}</h3><p class="product-desc">${product.desc}</p>
          <div class="product-bottom"><span class="price">🪙 ${product.price}</span><button type="button" class="btn small ${canAfford ? "primary" : ""}" data-action="buy" data-id="${product.id}" aria-label="${canAfford ? "Acheter" : "Pas assez de pièces pour acheter"} ${product.name}">${canAfford ? (quantity ? "En reprendre" : "Acheter") : "Trop cher"}</button></div>
        </article>`;
      }).join("")}</div>
      <p class="shop-tip">${shop.greeting} ${state.coins < 12 ? "On garde quelques pièces pour les surprises !" : "J'ai tout le temps de faire le tour."}</p>
      <div class="button-row back-row"><button type="button" class="btn sage" data-action="town">← Retour au village</button><button type="button" class="btn cream" data-action="inventory">🎒 Mon panier (${Object.values(state.inventory).reduce((sum, qty) => sum + qty, 0)})</button></div>
    </section>`;
  }
  function render() {
    const views = { welcome: welcomeScreen, character: characterScreen, message: messageScreen, town: townScreen, shop: shopScreen, party: partyScreen, finished: finishedScreen };
    game.innerHTML = (views[state.screen] || welcomeScreen)();
    updateMusicButton();
  }
  function buyProduct(id) {
    const product = products.find((entry) => entry.id === id);
    if (!product) return;
    if (state.coins < product.price) { showToast("Oups, je n'ai plus assez de pièces ! 🥺"); return; }
    state.coins -= product.price;
    state.inventory[id] = ownedCount(id) + 1;
    save();
    const count = completedMissions().length;
    const line = product.tag === "cake" ? "Il va adorer cette douceur !" : product.tag === "gift" ? "Lila va être tellement contente !" : "Trop mignon, je prends celui-là !";
    render();
    showToast(`${line} ${count < missions.length ? `Plus que ${missions.length - count} mission${missions.length - count > 1 ? "s" : ""} à valider !` : "Tout est prêt pour la fête ! 🎉"}`);
  }
  function inventoryModal() {
    const items = products.filter((product) => ownedCount(product.id) > 0);
    openModal(`<p class="eyebrow">Dans mon petit panier</p><h2>Mon inventaire 🎒</h2><p class="modal-intro">Tout ce que j'ai déniché pour la fête de Lila.</p>
      ${items.length ? `<div class="inventory-list">${items.map((product) => `<div class="inventory-item"><span class="item-emoji">${product.emoji}</span><span class="item-text">${product.name}<small> · ${shops[product.shop].name}</small></span><strong>×${ownedCount(product.id)}</strong></div>`).join("")}</div>` : `<div class="empty-state">Mon panier est encore vide… allons faire les boutiques ! 🧺</div>`}
      <div class="button-row"><button type="button" class="btn sage" data-action="close-modal">Continuer mes emplettes</button></div>`);
  }
  function missionModal() {
    openModal(`<p class="eyebrow">La liste de Lila</p><h2>Ma mission 🍓</h2><p class="modal-intro">Une fête rose et fruitée, organisée avec tout mon cœur !</p>
      <div class="mission-list">${missions.map((mission) => {
        const done = hasTag(mission.tag);
        return `<div class="mission-row ${done ? "done" : ""}"><span class="mission-check">✓</span><span class="mission-copy">${mission.emoji} ${mission.label}<small>${done ? "C'est dans le panier, mission accomplie !" : mission.hint}</small></span></div>`;
      }).join("")}</div>
      <div class="button-row"><button type="button" class="btn sage" data-action="close-modal">C'est noté !</button></div>`);
  }
  function openModal(content) {
    const modal = document.createElement("div");
    modal.className = "modal-backdrop";
    modal.id = "modal-backdrop";
    modal.innerHTML = `<section class="modal" role="dialog" aria-modal="true">${content}<button type="button" class="icon-btn modal-close" data-action="close-modal" aria-label="Fermer">×</button></section>`;
    document.body.append(modal);
    modal.querySelector(".modal-close").focus();
    modal.addEventListener("click", (event) => {
      if (event.target === modal || event.target.closest('[data-action="close-modal"]')) closeModal();
    });
    modal.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeModal();
    });
  }
  function closeModal() { document.querySelector("#modal-backdrop")?.remove(); }
  function setupItems() {
    const decor = products.find((product) => product.tag === "decor" && ownedCount(product.id) > 0);
    return [
      { id: "decor", label: decor ? `Accrocher ${decor.name.toLowerCase()}` : "Accrocher les décorations", emoji: "🎈", done: Boolean(state.setup.decor), piece: decor?.emoji || "🎈" },
      { id: "cake", label: "Poser le gâteau au centre", emoji: "🍰", done: Boolean(state.setup.cake), piece: products.find((product) => product.tag === "cake" && ownedCount(product.id) > 0)?.emoji || "🍰" },
      { id: "treats", label: "Préparer les gourmandises", emoji: "🍬", done: Boolean(state.setup.treats), piece: products.find((product) => product.tag === "treats" && ownedCount(product.id) > 0)?.emoji || "🍬" },
      { id: "drinks", label: "Installer les boissons", emoji: "🥤", done: Boolean(state.setup.drinks), piece: products.find((product) => product.tag === "drinks" && ownedCount(product.id) > 0)?.emoji || "🥤" },
      { id: "gift", label: "Cacher la surprise de Lila", emoji: "🎁", done: Boolean(state.setup.gift), piece: products.find((product) => product.tag === "gift" && ownedCount(product.id) > 0)?.emoji || "🎁" }
    ];
  }
  function partyScreen() {
    if (completedMissions().length !== missions.length) { state.screen = "town"; return townScreen(); }
    const setup = setupItems();
    return `<section class="screen">${header()}<div class="shop-screen">
      <div class="panel-heading"><div><p class="eyebrow">La dernière ligne droite · Chez Lila</p><h2>On prépare la fête ! 🎉</h2><p>Installe chaque petite trouvaille pour révéler la surprise.</p></div><span style="font-size:2.7rem">🏡</span></div>
      <div class="party-stage" role="img" aria-label="La salle d'anniversaire de Lila décorée en rose, avec un gâteau aux fraises et des guirlandes lumineuses">
        <img class="party-backdrop" src="party-background.png" alt="">
        ${state.setup.decor ? `<span class="party-piece banner">Joyeux anniversaire ♡</span><span class="party-piece balloon1">🎈</span><span class="party-piece balloon2">🎈</span>` : ""}
        ${state.setup.cake ? `<span class="party-piece cake">${setup[1].piece}</span>` : ""}
        ${state.setup.treats ? `<span class="party-piece treats">${setup[2].piece}</span>` : ""}
        ${state.setup.drinks ? `<span class="party-piece drinks">${setup[3].piece}</span>` : ""}
        ${state.setup.gift ? `<span class="party-piece gift">${setup[4].piece}</span>` : ""}
        <span class="party-character main-character">${getAnimal().emoji}</span>
        <span class="party-character friend-character">🐻</span>
      </div>
      <div class="mission-list">${setup.map((item) => `<div class="setup-item ${item.done ? "done" : ""}"><span>${item.done ? "✅" : item.emoji} ${item.label}</span><button type="button" class="btn small ${item.done ? "sage" : "primary"}" data-action="place" data-id="${item.id}" ${item.done ? "disabled" : ""}>${item.done ? "Installé !" : "Installer"}</button></div>`).join("")}</div>
      <div class="button-row"><button type="button" class="btn sage" data-action="town">← Retour aux boutiques</button><button type="button" class="btn primary" data-action="finish-party" ${setup.every((item) => item.done) ? "" : "disabled"}>C'est la fête ! 🎊</button></div>
    </div></section>`;
  }
  function finishedScreen() {
    if (!state.celebrated) { state.celebrated = true; save(); setTimeout(makeConfetti, 80); }
    return `<section class="screen screen-center"><div class="paper-card final-card">
      <p class="eyebrow">Un souvenir tout doux</p><div class="celebration-animals">🐰 🎂 🐻</div>
      <h2>BRAVOOO ! 🎉</h2>
      <p class="subtitle">Tu as réussi à organiser le plus adorable des anniversaires !<br>Ton amie Lila va être tellement heureuse ! 💗</p>
      <div class="reward-stamp">${state.rewardClaimed ? "✨ Cœur d'or · fête parfaite ✨" : "🏅 Récompense : étoile de l'amitié"}</div>
      <p class="tiny-note">Grâce à toi, le village n'a jamais été aussi festif. Merci, ${escapeHtml(state.playerName)} !</p>
      <div class="button-row"><button type="button" class="btn primary" data-action="restart">Rejouer une aventure 💐</button></div>
    </div></section>`;
  }
  function makeConfetti() {
    const layer = document.querySelector("#confetti");
    if (!layer) return;
    const colors = ["#f2aeb2", "#f5dea0", "#a9c79d", "#d9c5ed", "#f4b77e", "#fff9f0"];
    for (let index = 0; index < 85; index += 1) {
      const piece = document.createElement("i");
      piece.className = "confetti";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[index % colors.length];
      piece.style.animationDelay = `${Math.random() * 1.8}s`;
      piece.style.transform = `rotate(${Math.random() * 180}deg)`;
      layer.append(piece);
      setTimeout(() => piece.remove(), 5600);
    }
  }
  function acceptMission() {
    state.accepted = true;
    state.coins = STARTING_COINS;
    setScreen("town");
    showToast("Mission acceptée ! Allons trouver les surprises pour Lila 🍓");
  }
  function enterShop(id) {
    if (!shops[id]) return;
    currentShop = id;
    const building = document.querySelector(`[data-shop="${id}"]`);
    if (building) {
      const rect = building.getBoundingClientRect();
      const scene = document.querySelector(".town-scene").getBoundingClientRect();
      townPosition = { left: `${rect.left - scene.left + rect.width / 2}px`, top: `${rect.top - scene.top + rect.height - 30}px` };
    }
    state.screen = "shop"; save(); render();
  }
  game.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    if (action === "start") { startMusic(); setScreen("character"); }
    else if (action === "select-animal") {
      state.player = button.dataset.id;
      game.querySelectorAll(".animal-card").forEach((card) => {
        const selected = card.dataset.id === state.player;
        card.classList.toggle("selected", selected);
        card.setAttribute("aria-pressed", String(selected));
      });
    } else if (action === "confirm-character") {
      const nameField = document.querySelector("#player-name");
      const name = nameField.value.trim();
      if (!state.player) state.player = "cat";
      if (!name) { nameField.focus(); showToast("Choisis un petit prénom avant de partir ! 💛"); return; }
      state.playerName = name;
      setScreen("message");
    } else if (action === "accept-mission") acceptMission();
    else if (action === "view-mission") missionModal();
    else if (action === "enter-shop") enterShop(button.dataset.shop);
    else if (action === "buy") buyProduct(button.dataset.id);
    else if (action === "town") { currentShop = null; setScreen("town"); }
    else if (action === "inventory") inventoryModal();
    else if (action === "missions") missionModal();
    else if (action === "close-modal") closeModal();
    else if (action === "open-party") {
      if (completedMissions().length === missions.length) setScreen("party");
      else showToast("Il reste encore quelques jolies choses à trouver ! 🌷");
    } else if (action === "place") {
      if (state.setup[button.dataset.id]) return;
      state.setup[button.dataset.id] = true; save(); render();
      showToast("Hop ! C'est installé, la fête prend vie ! ✨");
    } else if (action === "finish-party") {
      if (!setupItems().every((item) => item.done)) return;
      state.rewardClaimed = true;
      setScreen("finished");
    } else if (action === "restart") startFresh();
  });
  game.addEventListener("input", (event) => {
    if (event.target.id === "player-name") state.playerName = event.target.value;
  });
  game.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.id === "player-name") game.querySelector('[data-action="confirm-character"]').click();
  });
  musicToggle.addEventListener("click", () => {
    musicEnabled = !musicPlaying;
    saveMusicPreference();
    if (musicEnabled) startMusic();
    else stopMusic();
    updateMusicButton();
  });
  game.addEventListener("click", (event) => {
    if (state.screen !== "town" || event.target.closest("[data-action]")) return;
    const scene = document.querySelector(".town-scene");
    if (!scene) return;
    const bounds = scene.getBoundingClientRect();
    const x = Math.max(12, Math.min(88, ((event.clientX - bounds.left) / bounds.width) * 100));
    const y = Math.max(20, Math.min(82, ((event.clientY - bounds.top) / bounds.height) * 100));
    townPosition = { left: `${x}%`, top: `${y}%` };
    const marker = document.querySelector(".player-marker");
    if (marker) { marker.style.left = townPosition.left; marker.style.top = townPosition.top; }
    const speech = document.querySelector("#town-speech");
    if (speech) speech.textContent = "Je me promène dans le village ! 🌼";
  });

  render();
})();
