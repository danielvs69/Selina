const SELINA_OUTFITS = [
  { id: "sporty", name: "Sportieve Selina", icon: "👟", cost: 0, power: "Kracht: Super-lenige Salto's!" },
  { id: "indiana", name: "Indiana Selina", icon: "🤠", cost: 40, power: "Kracht: +5 Extra punten per voorwerp!" },
  { id: "batspy", name: "Bat-Spy Selina", icon: "🦇", cost: 80, power: "Kracht: Super-snelheid in de lucht!" }
];

const CAT_ACCESSORIES = [
  { id: "none", name: "Pluizige Vriend", icon: "🐈", cost: 0 },
  { id: "glasses", name: "Spionnenbril", icon: "🕶️", cost: 30 },
  { id: "minihat", name: "Avonturiershoed", icon: "🎩", cost: 60 }
];

let gameState = JSON.parse(localStorage.getItem('selinasWorldV1')) || {
  treats: 30,
  level1Completed: false,
  unlockedSelina: ["sporty"],
  unlockedCat: ["none"],
  equippedSelina: "sporty",
  equippedCat: "none"
};

function saveProgress() {
  localStorage.setItem('selinasWorldV1', JSON.stringify(gameState));
  updateUI();
}

function updateUI() {
  document.getElementById('treats-count').textContent = gameState.treats;
  
  const currentOutfitObj = SELINA_OUTFITS.find(o => o.id === gameState.equippedSelina);
  document.getElementById('current-outfit-label').textContent = currentOutfitObj.name;

  document.getElementById('mini-avatar-preview').innerHTML = getAvatarSVG(
    gameState.equippedSelina,
    gameState.equippedCat
  );

  if (gameState.level1Completed) {
    document.getElementById('star-1').classList.add('earned');
  }
}

function openWardrobe() {
  renderWardrobe();
  document.getElementById('wardrobe-overlay').classList.remove('hidden');
}

function closeWardrobe() {
  document.getElementById('wardrobe-overlay').classList.add('hidden');
}

function renderWardrobe() {
  document.getElementById('wardrobe-avatar-display').innerHTML = getAvatarSVG(
    gameState.equippedSelina,
    gameState.equippedCat
  );
  const activeOutfit = SELINA_OUTFITS.find(o => o.id === gameState.equippedSelina);
  document.getElementById('outfit-power-desc').textContent = activeOutfit.power;

  const selinaGrid = document.getElementById('selina-outfits-list');
  selinaGrid.innerHTML = '';
  SELINA_OUTFITS.forEach(item => {
    const isUnlocked = gameState.unlockedSelina.includes(item.id);
    const isSelected = gameState.equippedSelina === item.id;

    const card = document.createElement('div');
    card.className = `outfit-card ${isSelected ? 'selected' : ''} ${!isUnlocked ? 'locked' : ''}`;
    card.innerHTML = `
      <div class="icon">${item.icon}</div>
      <div class="name">${item.name}</div>
      <div class="price-tag">${isUnlocked ? (isSelected ? 'Aan ✓' : 'Kies') : `🐟 ${item.cost}`}</div>
    `;
    card.onclick = () => handleOutfitClick('selina', item);
    selinaGrid.appendChild(card);
  });

  const catGrid = document.getElementById('cat-outfits-list');
  catGrid.innerHTML = '';
  CAT_ACCESSORIES.forEach(item => {
    const isUnlocked = gameState.unlockedCat.includes(item.id);
    const isSelected = gameState.equippedCat === item.id;

    const card = document.createElement('div');
    card.className = `outfit-card ${isSelected ? 'selected' : ''} ${!isUnlocked ? 'locked' : ''}`;
    card.innerHTML = `
      <div class="icon">${item.icon}</div>
      <div class="name">${item.name}</div>
      <div class="price-tag">${isUnlocked ? (isSelected ? 'Aan ✓' : 'Kies') : `🐟 ${item.cost}`}</div>
    `;
    card.onclick = () => handleOutfitClick('cat', item);
    catGrid.appendChild(card);
  });
}

function handleOutfitClick(target, item) {
  const unlockedList = target === 'selina' ? gameState.unlockedSelina : gameState.unlockedCat;

  if (unlockedList.includes(item.id)) {
    if (target === 'selina') gameState.equippedSelina = item.id;
    else gameState.equippedCat = item.id;
    saveProgress();
    renderWardrobe();
  } else {
    if (gameState.treats >= item.cost) {
      gameState.treats -= item.cost;
      unlockedList.push(item.id);
      if (target === 'selina') gameState.equippedSelina = item.id;
      else gameState.equippedCat = item.id;
      saveProgress();
      renderWardrobe();
    } else {
      alert(`Je hebt nog ${item.cost - gameState.treats} kattensnoepjes (🐟) nodig! Speel Level 1 om er meer te vangen!`);
    }
  }
}

const squirrelJokes = [
  "IK HEB NET DRIE EIKELS OP EN NU TRILLEN MIJN SNORHAREN! *KNETTER-KNETTER!* 🐿️⚡",
  "Heb je jouw Bat-Spy outfit al gezien in de garderobe?! Daarmee vlieg je als een echte superheld over de trampoline!",
  "Jouw Maine Coon keek net heel streng naar mijn eikel... ZEG TEGEN HEM DAT HET GEEN KATTENSNOEPJE IS!",
  "Zie je al die wolken op de wereldkaart? Achter elke wolk verstopt zich een nieuw geheim eiland voor onze volgende missie!",
  "Ik probeerde net een salto op de trampoline maar ik landde met mijn staart in een bloempot! *PLOP!*"
];

function talkToSquirrel() {
  const randomText = squirrelJokes[Math.floor(Math.random() * squirrelJokes.length)];
  showDialog("🐿️⚡", "Knetter de Eekhoorn", randomText, [
    { text: "Haha, nog één!", action: talkToSquirrel },
    { text: "Doei Knetter!", action: closeDialog }
  ]);
}

function tapCloud(hintText) {
  showDialog(
    "☁️🐿️",
    "Verborgen in de Mist...",
    `${hintText}

(Binnenkort trekt de mist op als het volgende avontuur wordt toegevoegd!)`,
    [{ text: "Spannend!", action: closeDialog }]
  );
}

function openLevelIntro(levelNum) {
  if (levelNum === 1) {
    showDialog(
      "🐿️🤸🏽‍♀️",
      "Missie 1: De Zwevende Trampoline!",
      "AAAH Selina! De storm heeft alle kattensnoepjes en gouden veren de lucht in geblazen! Spring op de trampoline, maak vette SALTO'S in de lucht en verzamel snoepjes voor nieuwe outfits!",
      [
        { text: "Start Missie! 🚀", action: () => { closeDialog(); startLevel1(); } },
        { text: "Eerst Outfits kiezen 🎒", action: () => { closeDialog(); openWardrobe(); } }
      ]
    );
  }
}

function showDialog(avatar, speaker, text, buttons) {
  document.getElementById('dialog-avatar').textContent = avatar;
  document.getElementById('dialog-speaker').textContent = speaker;
  document.getElementById('dialog-text').innerText = text;

  const actionsDiv = document.getElementById('dialog-actions');
  actionsDiv.innerHTML = '';
  buttons.forEach(btn => {
    const b = document.createElement('button');
    b.className = 'btn-primary';
    b.textContent = btn.text;
    b.onclick = btn.action;
    actionsDiv.appendChild(b);
  });

  document.getElementById('dialog-overlay').classList.remove('hidden');
}

function closeDialog() {
  document.getElementById('dialog-overlay').classList.add('hidden');
}

let animationId;
let levelRunning = false;

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let player, trampoline, items, particles, score, keys, avatarImg;

function prepareAvatarImage() {
  const svgString = getAvatarSVG(gameState.equippedSelina, gameState.equippedCat);
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);
  avatarImg = img;
}

function startLevel1() {
  document.getElementById('screen-map').classList.remove('active');
  document.getElementById('screen-level1').classList.add('active');
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;

  prepareAvatarImage();

  score = 0;
  document.getElementById('lvl1-score').textContent = score;
  document.getElementById('combo-display').textContent = "";

  trampoline = {
    x: canvas.width / 2 - 60,
    y: canvas.height - 45,
    width: 120,
    height: 18,
    bounceCompression: 0
  };

  player = {
    x: canvas.width / 2,
    y: canvas.height - 160,
    vx: 0,
    vy: 0,
    radius: 34,
    angle: 0,
    isFlipping: false,
    redPandaMode: false,
    redPandaTimer: 0
  };

  items = [];
  particles = [];
  keys = { left: false, right: false };

  levelRunning = true;
  spawnItem();
  gameLoop();
}

function exitLevel() {
  levelRunning = false;
  cancelAnimationFrame(animationId);
  document.getElementById('screen-level1').classList.remove('active');
  document.getElementById('screen-map').classList.add('active');
  updateUI();
}

function showControlsHelp() {
  alert("Besturing:\n⬅️ / ➡️ : Beweeg naar links en rechts.\n🔄 SALTO : Maak hoog in de lucht een salto voor +15 bonuspunten!");
}

const btnLeft = document.getElementById('btn-left');
const btnRight = document.getElementById('btn-right');
const btnFlip = document.getElementById('btn-flip');

btnLeft.addEventListener('pointerdown', () => keys.left = true);
btnLeft.addEventListener('pointerup', () => keys.left = false);
btnLeft.addEventListener('pointerleave', () => keys.left = false);

btnRight.addEventListener('pointerdown', () => keys.right = true);
btnRight.addEventListener('pointerup', () => keys.right = false);
btnRight.addEventListener('pointerleave', () => keys.right = false);

btnFlip.addEventListener('pointerdown', triggerFlip);

window.addEventListener('keydown', (e) => {
  if (!levelRunning) return;
  if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = true;
  if (e.key === 'ArrowRight' || e.key === 'd') keys.right = true;
  if (e.key === ' ' || e.key === 'ArrowUp') triggerFlip();
});

window.addEventListener('keyup', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = false;
  if (e.key === 'ArrowRight' || e.key === 'd') keys.right = false;
});

function triggerFlip() {
  if (player.y < trampoline.y - 75 && !player.isFlipping) {
    player.isFlipping = true;
  }
}

function spawnItem() {
  if (!levelRunning) return;
  const types = [
    { emoji: '🐟', points: 10, type: 'treat' },
    { emoji: '🪶', points: 15, type: 'feather' },
    { emoji: '🐼', points: 25, type: 'redpanda' }
  ];
  const rand = Math.random();
  let chosen = types[0];
  if (rand > 0.85) chosen = types[2];
  else if (rand > 0.55) chosen = types[1];

  items.push({
    x: 35 + Math.random() * (canvas.width - 70),
    y: -30,
    vy: 2.2 + Math.random() * 1.8,
    emoji: chosen.emoji,
    points: chosen.points,
    type: chosen.type
  });

  setTimeout(spawnItem, 1050);
}

function createBurst(x, y, color) {
  for (let i = 0; i < 12; i++) {
    particles.push({
      x, y,
      vx: (Math.random() - 0.5) * 8,
      vy: (Math.random() - 0.5) * 8,
      life: 24,
      color
    });
  }
}

function update() {
  const isBatSpy = gameState.equippedSelina === "batspy";
  const isIndiana = gameState.equippedSelina === "indiana";
  const speed = (player.redPandaMode || isBatSpy) ? 7.8 : 5.6;

  if (keys.left) player.vx = -speed;
  else if (keys.right) player.vx = speed;
  else player.vx *= 0.82;

  player.x += player.vx;

  if (player.x < player.radius) player.x = player.radius;
  if (player.x > canvas.width - player.radius) player.x = canvas.width - player.radius;

  trampoline.x += (player.x - trampoline.width / 2 - trampoline.x) * 0.08;
  if (trampoline.bounceCompression > 0) trampoline.bounceCompression -= 0.8;

  player.vy += 0.41;
  player.y += player.vy;

  if (player.isFlipping) {
    player.angle += 0.25;
    if (player.angle >= Math.PI * 2) {
      player.angle = 0;
      player.isFlipping = false;
      score += 15;
      document.getElementById('lvl1-score').textContent = score;
      document.getElementById('combo-display').textContent = "SALTO! +15";
      createBurst(player.x, player.y, '#ffd166');
    }
  }

  if (player.redPandaMode) {
    player.redPandaTimer--;
    if (player.redPandaTimer <= 0) {
      player.redPandaMode = false;
      document.getElementById('combo-display').textContent = "";
    }
  }

  if (
    player.vy > 0 &&
    player.y + player.radius >= trampoline.y &&
    player.y - player.radius <= trampoline.y + trampoline.height &&
    player.x >= trampoline.x - 15 &&
    player.x <= trampoline.x + trampoline.width + 15
  ) {
    player.y = trampoline.y - player.radius;
    player.vy = player.redPandaMode ? -16.5 : -13.8;
    trampoline.bounceCompression = 10;
    player.angle = 0;
    player.isFlipping = false;
  }

  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i];
    it.y += it.vy;

    const dx = player.x - it.x;
    const dy = player.y - it.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const catchRadius = player.redPandaMode ? player.radius + 32 : player.radius + 16;

    if (dist < catchRadius) {
      const bonus = isIndiana ? 5 : 0;
      score += it.points + bonus;
      if (it.type === 'treat') gameState.treats += 2;
      if (it.type === 'redpanda') {
        player.redPandaMode = true;
        player.redPandaTimer = 300;
        document.getElementById('combo-display').textContent = "🐼 RED PANDA POWER!";
      }
      document.getElementById('lvl1-score').textContent = score;
      createBurst(it.x, it.y, '#ff9f1c');
      items.splice(i, 1);
      continue;
    }

    if (it.y > canvas.height + 30) items.splice(i, 1);
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.life--;
    if (p.life <= 0) particles.splice(i, 1);
  }

  if (score >= 150) {
    levelRunning = false;
    gameState.level1Completed = true;
    gameState.treats += 15;
    saveProgress();
    showDialog(
      "⭐🏅",
      "MISSIE VOLBRACHT SELINA!",
      "Je hebt 150 punten gehaald en 15 extra kattensnoepjes verdiend! Kijk snel in je 🎒 Outfits om een nieuwe outfit vrij te spelen!",
      [
        { text: "Naar Outfits 🎒", action: () => { closeDialog(); exitLevel(); openWardrobe(); } },
        { text: "Terug naar de Kaart 🗺️", action: () => { closeDialog(); exitLevel(); } }
      ]
    );
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const trampY = trampoline.y + trampoline.bounceCompression;
  ctx.fillStyle = '#222';
  ctx.fillRect(trampoline.x + 12, trampY + 10, 8, 25);
  ctx.fillRect(trampoline.x + trampoline.width - 20, trampY + 10, 8, 25);

  ctx.fillStyle = '#e63946';
  ctx.beginPath();
  ctx.roundRect(trampoline.x, trampY, trampoline.width, trampoline.height, 8);
  ctx.fill();

  ctx.font = '30px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  items.forEach(it => ctx.fillText(it.emoji, it.x, it.y));

  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.rotate(player.angle);

  if (player.redPandaMode) {
    ctx.font = '62px Arial';
    ctx.fillText('🐼', 0, 0);
  } else if (avatarImg && avatarImg.complete) {
    ctx.drawImage(avatarImg, -46, -44, 92, 85);
  }
  ctx.restore();

  particles.forEach(p => {
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fill();
  });
}

function gameLoop() {
  if (!levelRunning) return;
  update();
  draw();
  animationId = requestAnimationFrame(gameLoop);
}

updateUI();
