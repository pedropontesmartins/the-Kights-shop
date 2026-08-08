const coupons = {
  KNIGHT10: 60,
  BYTEBOOST: 120,
  RUNE: 180,
  MILLION: 1000000,
  ILOVEKNIGHTSSHOP: 0
};

const allItems = [
  { id: 'steel-sword', name: 'Steel Sword', type: 'Weapon', price: 80, icon: '🗡️', attack: 18, defense: 4, magic: 0, speed: 6, hp: 10 },
  { id: 'arcane-shield', name: 'Arcane Shield', type: 'Armor', price: 120, icon: '🛡️', attack: 5, defense: 24, magic: 8, speed: 2, hp: 18 },
  { id: 'moon-potion', name: 'Moon Potion', type: 'Consumable', price: 55, icon: '🧪', attack: 2, defense: 0, magic: 6, speed: 3, hp: 22 },
  { id: 'dragon-helm', name: 'Dragon Helm', type: 'Armor', price: 160, icon: '🪖', attack: 8, defense: 20, magic: 10, speed: 5, hp: 24 },
  { id: 'crystal-orb', name: 'Crystal Orb', type: 'Relic', price: 95, icon: '🔮', attack: 0, defense: 6, magic: 28, speed: 9, hp: 12 },
  { id: 'shadow-boots', name: 'Shadow Boots', type: 'Armor', price: 110, icon: '🥾', attack: 7, defense: 10, magic: 4, speed: 18, hp: 18 },
  { id: 'flame-censer', name: 'Flame Censer', type: 'Relic', price: 70, icon: '🔥', attack: 12, defense: 2, magic: 18, speed: 5, hp: 10 },
  { id: 'thunder-bow', name: 'Thunder Bow', type: 'Weapon', price: 140, icon: '🏹', attack: 24, defense: 4, magic: 12, speed: 16, hp: 15 },
  { id: 'frost-ring', name: 'Frost Ring', type: 'Accessory', price: 75, icon: '❄️', attack: 6, defense: 8, magic: 18, speed: 12, hp: 8 },
  { id: 'sunforge-spear', name: 'Sunforge Spear', type: 'Weapon', price: 185, icon: '🗡️', attack: 26, defense: 8, magic: 14, speed: 10, hp: 20 },
  { id: 'raven-helm', name: 'Raven Helm', type: 'Armor', price: 210, icon: '🪖', attack: 11, defense: 22, magic: 14, speed: 9, hp: 30 },
  { id: 'mist-vial', name: 'Mist Vial', type: 'Consumable', price: 90, icon: '🧴', attack: 4, defense: 2, magic: 18, speed: 10, hp: 26 },
  { id: 'ember-knight', name: 'Ember Knight', type: 'Ally', price: 175, icon: '🛡️', attack: 22, defense: 16, magic: 8, speed: 11, hp: 46 },
  { id: 'mira-ranger', name: 'Mira Ranger', type: 'Ally', price: 190, icon: '🏹', attack: 25, defense: 10, magic: 12, speed: 20, hp: 38 },
  { id: 'seren-mage', name: 'Seren Mage', type: 'Ally', price: 220, icon: '🔮', attack: 14, defense: 8, magic: 32, speed: 15, hp: 36 },
  { id: 'stone-titan', name: 'Stone Titan', type: 'Ally', price: 260, icon: '🪨', attack: 30, defense: 28, magic: 8, speed: 9, hp: 62 },
  { id: 'vale-healer', name: 'Vale Healer', type: 'Ally', price: 200, icon: '✨', attack: 10, defense: 14, magic: 24, speed: 13, hp: 52 },
  { id: 'sable-scout', name: 'Sable Scout', type: 'Ally', price: 245, icon: '🐺', attack: 27, defense: 12, magic: 16, speed: 24, hp: 40 },
  { id: 'lynx-sage', name: 'Lynx Sage', type: 'Ally', price: 280, icon: '🦊', attack: 18, defense: 16, magic: 29, speed: 19, hp: 50 },
  { id: 'wyvern-rider', name: 'Wyvern Rider', type: 'Ally', price: 320, icon: '🐉', attack: 32, defense: 18, magic: 15, speed: 21, hp: 58 },
  { id: 'guild-axe', name: 'Guild Axe', type: 'Weapon', price: 120, icon: '🪓', attack: 20, defense: 6, magic: 0, speed: 5, hp: 12 },
  { id: 'watcher-lantern', name: 'Watcher Lantern', type: 'Relic', price: 115, icon: '🏮', attack: 6, defense: 8, magic: 22, speed: 7, hp: 18 },
  { id: 'iron-cuirass', name: 'Iron Cuirass', type: 'Armor', price: 130, icon: '🧥', attack: 9, defense: 20, magic: 2, speed: 7, hp: 22 },
  { id: 'silver-sigil', name: 'Silver Sigil', type: 'Relic', price: 135, icon: '💠', attack: 8, defense: 10, magic: 24, speed: 8, hp: 14 },
  { id: 'phoenix-tea', name: 'Phoenix Tea', type: 'Consumable', price: 85, icon: '🍵', attack: 3, defense: 4, magic: 12, speed: 6, hp: 28 },
  { id: 'storm-talisman', name: 'Storm Talisman', type: 'Accessory', price: 145, icon: '⚡', attack: 10, defense: 8, magic: 26, speed: 20, hp: 16 },
  { id: 'royal-halberd', name: 'Royal Halberd', type: 'Weapon', price: 180, icon: '⚔️', attack: 28, defense: 12, magic: 10, speed: 9, hp: 18 },
  { id: 'gilded-mail', name: 'Gilded Mail', type: 'Armor', price: 175, icon: '🧵', attack: 10, defense: 24, magic: 8, speed: 8, hp: 32 },
  { id: 'granite-staff', name: 'Granite Staff', type: 'Weapon', price: 160, icon: '🪵', attack: 16, defense: 10, magic: 27, speed: 6, hp: 20 },
  { id: 'star-soup', name: 'Star Soup', type: 'Consumable', price: 105, icon: '🥣', attack: 5, defense: 4, magic: 16, speed: 11, hp: 30 },
  { id: 'ivy-ward', name: 'Ivy Ward', type: 'Accessory', price: 110, icon: '🌿', attack: 7, defense: 9, magic: 20, speed: 10, hp: 22 },
  { id: 'cinder-kin', name: 'Cinder Kin', type: 'Ally', price: 260, icon: '🔥', attack: 29, defense: 18, magic: 18, speed: 15, hp: 56 },
  { id: 'pearl-mender', name: 'Pearl Mender', type: 'Ally', price: 230, icon: '💎', attack: 12, defense: 20, magic: 28, speed: 14, hp: 60 },
  { id: 'night-hawk', name: 'Night Hawk', type: 'Ally', price: 290, icon: '🦅', attack: 31, defense: 15, magic: 17, speed: 26, hp: 46 },
  { id: 'glass-druid', name: 'Glass Druid', type: 'Ally', price: 275, icon: '🌙', attack: 16, defense: 14, magic: 34, speed: 18, hp: 54 },
  { id: 'ash-vanguard', name: 'Ash Vanguard', type: 'Ally', price: 310, icon: '🛡️', attack: 33, defense: 27, magic: 11, speed: 12, hp: 68 },
  { id: 'sylvan-falcon', name: 'Sylvan Falcon', type: 'Ally', price: 300, icon: '🦉', attack: 28, defense: 15, magic: 18, speed: 27, hp: 48 },
  { id: 'star-chart', name: 'Star Chart', type: 'Relic', price: 150, icon: '📜', attack: 8, defense: 8, magic: 30, speed: 12, hp: 18 },
  { id: 'sunbarrel', name: 'Sunbarrel', type: 'Relic', price: 160, icon: '🛢️', attack: 12, defense: 12, magic: 26, speed: 8, hp: 24 },
  { id: 'iron-mace', name: 'Iron Mace', type: 'Weapon', price: 125, icon: '🔨', attack: 22, defense: 10, magic: 2, speed: 7, hp: 10 },
  { id: 'glacier-vow', name: 'Glacier Vow', type: 'Accessory', price: 155, icon: '🧊', attack: 9, defense: 18, magic: 22, speed: 13, hp: 19 },
  { id: 'dawn-apple', name: 'Dawn Apple', type: 'Consumable', price: 95, icon: '🍏', attack: 2, defense: 5, magic: 10, speed: 5, hp: 32 },
  { id: 'copper-plate', name: 'Copper Plate', type: 'Armor', price: 120, icon: '🧤', attack: 8, defense: 16, magic: 3, speed: 4, hp: 20 },
  { id: 'sapphire-crown', name: 'Sapphire Crown', type: 'Accessory', price: 165, icon: '👑', attack: 11, defense: 12, magic: 27, speed: 15, hp: 20 },
  { id: 'gale-sabre', name: 'Gale Sabre', type: 'Weapon', price: 170, icon: '🗡️', attack: 29, defense: 7, magic: 14, speed: 23, hp: 16 },
  { id: 'moss-plate', name: 'Moss Plate', type: 'Armor', price: 150, icon: '🌲', attack: 10, defense: 21, magic: 11, speed: 7, hp: 28 },
  { id: 'runebloom', name: 'Runebloom', type: 'Relic', price: 175, icon: '🌼', attack: 10, defense: 12, magic: 31, speed: 18, hp: 16 },
  { id: 'jade-potion', name: 'Jade Potion', type: 'Consumable', price: 100, icon: '🧪', attack: 4, defense: 3, magic: 16, speed: 10, hp: 36 },
  { id: 'thorn-blade', name: 'Thorn Blade', type: 'Weapon', price: 190, icon: '🗡️', attack: 31, defense: 8, magic: 12, speed: 17, hp: 16 },
  { id: 'ember-guard', name: 'Ember Guard', type: 'Ally', price: 330, icon: '🛡️', attack: 34, defense: 26, magic: 13, speed: 11, hp: 74 },
  { id: 'highland-scout', name: 'Highland Scout', type: 'Ally', price: 345, icon: '🏹', attack: 36, defense: 16, magic: 18, speed: 30, hp: 56 },
  { id: 'aurora-archivist', name: 'Aurora Archivist', type: 'Ally', price: 360, icon: '📚', attack: 18, defense: 18, magic: 38, speed: 20, hp: 58 },
  { id: 'rune-priest', name: 'Rune Priest', type: 'Ally', price: 350, icon: '✨', attack: 17, defense: 22, magic: 40, speed: 17, hp: 64 },
  { id: 'azure-warden', name: 'Azure Warden', type: 'Ally', price: 375, icon: '🛡️', attack: 38, defense: 30, magic: 18, speed: 14, hp: 82 },
  { id: 'dawn-sentinel', name: 'Dawn Sentinel', type: 'Ally', price: 395, icon: '🌅', attack: 42, defense: 24, magic: 16, speed: 18, hp: 78 },
  { id: 'starforged-helm', name: 'Starforged Helm', type: 'Armor', price: 200, icon: '👑', attack: 12, defense: 26, magic: 16, speed: 8, hp: 34 },
  { id: 'lunar-bastion', name: 'Lunar Bastion', type: 'Relic', price: 210, icon: '🌙', attack: 9, defense: 20, magic: 28, speed: 12, hp: 30 }
];

const SHOP_SIZE = 10;
const categoryAchievementTypes = ['Weapon', 'Armor', 'Ally', 'Relic', 'Consumable', 'Accessory'];

const achievements = [
  { id: 'first-steps', title: 'First Steps', description: 'Buy your first item.', check: () => state.ownedIds.size >= 1 },
  { id: 'guild-binder', title: 'Guild Binder', description: 'Own 3 items.', check: () => state.ownedIds.size >= 3 },
  { id: 'forge-scout', title: 'Forge Scout', description: 'Own 5 items.', check: () => state.ownedIds.size >= 5 },
  { id: 'battle-ready', title: 'Battle Ready', description: 'Reach 150 team power.', check: () => getTeamStats().power >= 150 },
  { id: 'silver-ledger', title: 'Silver Ledger', description: 'Spend 5,000 Byterium.', check: () => state.spent >= 5000 },
  { id: 'potion-keeper', title: 'Potion Keeper', description: 'Own a consumable.', check: () => getOwnedItems().some(item => item.type === 'Consumable') },
  { id: 'veteran-rank', title: 'Veteran Rank', description: 'Own 10 items.', check: () => state.ownedIds.size >= 10 },
  { id: 'banner-bearer', title: 'Banner Bearer', description: 'Own 5 allies.', check: () => getOwnedItems().filter(item => item.type === 'Ally').length >= 5 },
  { id: 'roadside-victor', title: 'Roadside Victor', description: 'Win 3 encounters.', check: () => state.roadsideWins >= 3 },
  { id: 'wealthy-warden', title: 'Wealthy Warden', description: 'Reach 2,000 Byterium.', check: () => state.wallet >= 2000 },
  { id: 'true-ally', title: 'True Ally', description: 'Own 8 allies.', check: () => getOwnedItems().filter(item => item.type === 'Ally').length >= 8 },
  { id: 'guild-master', title: 'Guild Master', description: 'Reach 500 team power.', check: () => getTeamStats().power >= 500 },
  { id: 'grand-campaign', title: 'Grand Campaign', description: 'Spend 250,000 Byterium.', check: () => state.spent >= 250000 },
  { id: 'crown-of-the-realm', title: 'Crown of the Realm', description: 'Own 25 items.', check: () => state.ownedIds.size >= 25 },
  { id: 'coin-hoarder', title: 'Coin Hoarder', description: 'Hold 10,000 Byterium.', check: () => state.wallet >= 10000 },
  { id: 'peace-at-last', title: 'Peace at Last', description: 'Spend 1,000,000 and own every item.', check: () => state.spent >= 1000000 && state.ownedIds.size === allItems.length },
  ...categoryAchievementTypes.map(type => ({
    id: `full-${type.toLowerCase()}-collection`,
    title: `${type} Collector`,
    description: `Own every ${type.toLowerCase()} item.`,
    check: () => {
      const categoryItems = allItems.filter(item => item.type === type);
      return categoryItems.length > 0 && categoryItems.every(item => state.ownedIds.has(item.id));
    }
  }))
];

const state = {
  wallet: 420,
  cart: [],
  couponBonus: 0,
  couponUsed: new Set(),
  ownedIds: new Set(),
  spent: 0,
  achievements: new Set(),
  shop: [],
  roadsideWins: 0,
  kingMode: false
};

const startScreenEl = document.getElementById('startScreen');
const startGameBtn = document.getElementById('startGameBtn');
const shopRootEl = document.getElementById('shopRoot');
const walletAmountEl = document.getElementById('walletAmount');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const subtotalEl = document.getElementById('subtotal');
const couponBonusEl = document.getElementById('couponBonus');
const totalEl = document.getElementById('total');
const couponInput = document.getElementById('couponInput');
const couponStatusEl = document.getElementById('couponStatus');
const applyCouponBtn = document.getElementById('applyCoupon');
const checkoutBtn = document.getElementById('checkoutBtn');
const catalogEl = document.getElementById('catalog');
const stockCountEl = document.getElementById('stockCount');
const rerollBtn = document.getElementById('rerollBtn');
const toggleAchievementsBtn = document.getElementById('toggleAchievements');
const achievementBoxEl = document.getElementById('achievementBox');
const achievementListEl = document.getElementById('achievementList');
const inventoryListEl = document.getElementById('inventoryList');
const inventoryCountEl = document.getElementById('inventoryCount');
const passiveIncomeValueEl = document.getElementById('passiveIncomeValue');
const teamPowerValueEl = document.getElementById('teamPowerValue');
const atkBarEl = document.getElementById('atkBar');
const defBarEl = document.getElementById('defBar');
const magBarEl = document.getElementById('magBar');
const spdBarEl = document.getElementById('spdBar');
const hpBarEl = document.getElementById('hpBar');
const atkStatEl = document.getElementById('atkStat');
const defStatEl = document.getElementById('defStat');
const magStatEl = document.getElementById('magStat');
const spdStatEl = document.getElementById('spdStat');
const hpStatEl = document.getElementById('hpStat');
const battleBtn = document.getElementById('battleBtn');
const enemyDiceEl = document.getElementById('enemyDice');
const enemyPowerEl = document.getElementById('enemyPower');
const teamPowerEnemyEl = document.getElementById('teamPowerEnemy');
const battleResultEl = document.getElementById('battleResult');

function formatByterium(value) {
  return `${value} B`;
}

function getOwnedItems() {
  return allItems.filter(item => state.ownedIds.has(item.id));
}

function getItemMultiplier(item) {
  if (item.type === 'Ally') return 1.5;
  if (item.type === 'Weapon') return 1.2;
  if (item.type === 'Armor') return 1.1;
  if (item.type === 'Relic') return 1.4;
  if (item.type === 'Accessory') return 1.0;
  if (item.type === 'Consumable') return 1.3;
  return 0.8;
}

function getPassiveIncome() {
  const owned = getOwnedItems();
  const allyCount = owned.filter(item => item.type === 'Ally').length;
  const multiplierTotal = owned
    .filter(item => item.type !== 'Ally')
    .reduce((sum, item) => sum + getItemMultiplier(item), 0);

  return Math.max(1, Math.round((1 + allyCount) * (1 + multiplierTotal / 8)));
}

function renderInventory() {
  const owned = getOwnedItems();
  inventoryCountEl.textContent = String(owned.length);

  if (!owned.length) {
    inventoryListEl.innerHTML = '<div class="empty-inventory">Your inventory is empty. Buy an ally, relic, or gear to start building your guild.</div>';
    return;
  }

  inventoryListEl.innerHTML = owned.map(item => `
    <div class="inventory-item">
      <div class="inventory-icon">${item.icon}</div>
      <div class="inventory-meta">
        <strong>${item.name}</strong>
        <span>${item.type} • x${getItemMultiplier(item).toFixed(1)}</span>
      </div>
    </div>
  `).join('');
}

function getCartTotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function shuffle(items) {
  const clone = [...items];
  for (let i = clone.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [clone[i], clone[j]] = [clone[j], clone[i]];
  }
  return clone;
}

function generateShop() {
  const available = shuffle(allItems.filter(item => !state.ownedIds.has(item.id)));
  state.shop = available.slice(0, SHOP_SIZE);

  if (state.shop.length === 0) {
    state.shop = shuffle(allItems).slice(0, Math.min(SHOP_SIZE, allItems.length));
  }

  stockCountEl.textContent = `${state.shop.length} shown`;
}

function refreshShop() {
  generateShop();
  renderCatalog();
}

function renderCatalog() {
  catalogEl.innerHTML = state.shop.map((item) => {
    const owned = state.ownedIds.has(item.id);
    return `
      <article class="item ${item.type === 'Ally' ? 'ally-item' : ''} ${owned ? 'owned-item' : ''}" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-icon="${item.icon}">
        <div class="item-visual">${item.icon}</div>
        <div class="item-content">
          <div class="item-tag">${item.type}</div>
          <h3 class="item-name">${item.name}</h3>
          <div class="item-meta">
            <span class="price">${item.price} B</span>
            <button class="add-btn" type="button" ${owned ? 'disabled' : ''}>${owned ? 'Owned' : 'Add'}</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function getTeamStats() {
  const totals = { attack: 0, defense: 0, magic: 0, speed: 0, hp: 0 };
  const owned = getOwnedItems();

  owned.forEach((item) => {
    totals.attack += item.attack || 0;
    totals.defense += item.defense || 0;
    totals.magic += item.magic || 0;
    totals.speed += item.speed || 0;
    totals.hp += item.hp || 0;
  });

  const power = Math.round(
    totals.attack * 1.3 +
    totals.defense * 1.2 +
    totals.magic * 1.4 +
    totals.speed * 1.1 +
    totals.hp * 0.9
  );

  return { ...totals, power };
}

function updateTeamPower() {
  const stats = getTeamStats();
  const maxValue = Math.max(1, stats.attack, stats.defense, stats.magic, stats.speed, stats.hp);

  const entries = [
    { el: atkBarEl, value: stats.attack, label: atkStatEl },
    { el: defBarEl, value: stats.defense, label: defStatEl },
    { el: magBarEl, value: stats.magic, label: magStatEl },
    { el: spdBarEl, value: stats.speed, label: spdStatEl },
    { el: hpBarEl, value: stats.hp, label: hpStatEl }
  ];

  entries.forEach(({ el, value, label }) => {
    const percent = Math.min(100, (value / maxValue) * 100);
    el.style.setProperty('--level', `${percent}%`);
    label.textContent = value;
  });

  teamPowerValueEl.textContent = stats.power;
  teamPowerEnemyEl.textContent = stats.power;
}

function renderAchievements() {
  achievementListEl.innerHTML = achievements.map((achievement) => {
    const unlocked = achievement.check();
    return `
      <div class="achievement ${unlocked ? 'unlocked' : 'locked'}">
        <span class="achievement-badge">${unlocked ? '✓' : '•'}</span>
        <div>
          <strong>${achievement.title}</strong>
          <small>${achievement.description}</small>
        </div>
      </div>
    `;
  }).join('');
}

function checkAchievements() {
  achievements.forEach((achievement) => {
    if (achievement.check()) {
      state.achievements.add(achievement.id);
    }
  });
  renderAchievements();
}

function updateWallet() {
  walletAmountEl.textContent = state.wallet;
  const bonusText = state.kingMode ? ' + 1000/s' : '';
  passiveIncomeValueEl.textContent = `${getPassiveIncome()} / 2s${bonusText}`;
}

function updateCartUI() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = `${totalItems} item${totalItems === 1 ? '' : 's'}`;

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = '<div class="empty-cart">Your cart is empty, knight.</div>';
  } else {
    cartItemsEl.innerHTML = state.cart.map(item => `
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <div class="cart-details">
            <span>${formatByterium(item.price)}</span>
            <div class="qty-controls">
              <button class="qty-btn" data-action="decrease" data-id="${item.id}" type="button">-</button>
              <span>${item.qty}</span>
              <button class="qty-btn" data-action="increase" data-id="${item.id}" type="button">+</button>
            </div>
          </div>
        </div>
        <button class="remove-btn" data-action="remove" data-id="${item.id}" type="button">Remove</button>
      </div>
    `).join('');
  }

  const subtotal = getCartTotal();
  subtotalEl.textContent = formatByterium(subtotal);
  couponBonusEl.textContent = formatByterium(state.couponBonus);
  totalEl.textContent = formatByterium(subtotal);
}

function addToCart(product) {
  const existing = state.cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
}

function changeQty(id, delta) {
  const item = state.cart.find(entry => entry.id === id);

  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    state.cart = state.cart.filter(entry => entry.id !== id);
  }

  updateCartUI();
}

function removeItem(id) {
  state.cart = state.cart.filter(item => item.id !== id);
  updateCartUI();
}

function applyCoupon() {
  const code = couponInput.value.trim().toUpperCase();

  if (!code) {
    couponStatusEl.textContent = 'Enter a code first.';
    couponStatusEl.classList.add('error');
    return;
  }

  if (state.couponUsed.has(code)) {
    couponStatusEl.textContent = 'That coupon was already claimed.';
    couponStatusEl.classList.add('error');
    return;
  }

  if (code === 'ILOVEKNIGHTSSHOP') {
    state.couponUsed.add(code);
    state.kingMode = true;
    couponInput.value = '';
    couponStatusEl.textContent = 'King mode activated! +1000 Byterium per second.';
    couponStatusEl.classList.remove('error');
    updateWallet();
    updateCartUI();
    updateTeamPower();
    checkAchievements();
    return;
  }

  if (!coupons[code]) {
    couponStatusEl.textContent = 'Invalid code.';
    couponStatusEl.classList.add('error');
    return;
  }

  state.couponUsed.add(code);
  state.couponBonus += coupons[code];
  state.wallet += coupons[code];
  couponInput.value = '';
  couponStatusEl.textContent = `Coupon accepted! +${coupons[code]} Byterium added.`;
  couponStatusEl.classList.remove('error');

  updateWallet();
  updateCartUI();
  updateTeamPower();
  checkAchievements();
}

function checkout() {
  const subtotal = getCartTotal();

  if (state.cart.length === 0) {
    couponStatusEl.textContent = 'Your cart is empty.';
    couponStatusEl.classList.add('error');
    return;
  }

  if (state.wallet < subtotal) {
    couponStatusEl.textContent = 'Not enough Byterium to complete the purchase.';
    couponStatusEl.classList.add('error');
    return;
  }

  state.wallet -= subtotal;
  state.spent += subtotal;

  state.cart.forEach(item => {
    state.ownedIds.add(item.id);
  });

  state.cart = [];
  couponInput.value = '';
  couponStatusEl.textContent = 'Purchase complete! Welcome back to the forge.';
  couponStatusEl.classList.remove('error');

  updateWallet();
  updateCartUI();
  renderInventory();
  refreshShop();
  updateTeamPower();
  checkAchievements();
}

function rerollShop() {
  const rerollCost = 25;

  if (state.wallet < rerollCost) {
    couponStatusEl.textContent = `You need ${rerollCost} Byterium to reroll.`;
    couponStatusEl.classList.add('error');
    return;
  }

  state.wallet -= rerollCost;
  generateShop();
  renderCatalog();
  updateWallet();
  couponStatusEl.textContent = 'The forge has refreshed. A new set of relics and allies awaits.';
  couponStatusEl.classList.remove('error');
}

function rollEncounter() {
  const teamStats = getTeamStats();
  const dice = Math.ceil(Math.random() * 20);
  const dangerBias = Math.random() < 0.7 ? 1.35 : 1.0;
  const enemyPower = Math.max(25, Math.round((Math.random() * 220 + dice * 14) * dangerBias));

  enemyDiceEl.textContent = dice;
  enemyPowerEl.textContent = enemyPower;

  if (enemyPower > teamStats.power) {
    const loss = Math.max(35, Math.round((enemyPower - teamStats.power) * 1.4 + dice * 3));
    state.wallet = Math.max(0, state.wallet - loss);
    battleResultEl.textContent = `Defeat! The enemy scored ${enemyPower} power and stole ${loss} B.`;
    battleResultEl.classList.add('bad');
    battleResultEl.classList.remove('good');
  } else {
    const gain = Math.max(12, Math.round((teamStats.power - enemyPower) * 0.35 + dice * 5));
    state.wallet += gain;
    state.roadsideWins += 1;
    battleResultEl.textContent = `Victory! Your guild won ${gain} B from a ${dice}-sided clash.`;
    battleResultEl.classList.add('good');
    battleResultEl.classList.remove('bad');
  }

  updateWallet();
  updateTeamPower();
  checkAchievements();
}

function toggleView(target) {
  const shopView = document.getElementById('shopView');
  const inventoryView = document.getElementById('inventoryView');
  const buttons = document.querySelectorAll('.tab-btn');

  shopView.classList.toggle('active', target === 'shop');
  inventoryView.classList.toggle('active', target === 'inventory');

  buttons.forEach(button => {
    const active = button.dataset.view === target;
    button.classList.toggle('active', active);
  });
}

function toggleAchievements() {
  const hidden = achievementBoxEl.classList.toggle('hidden');
  toggleAchievementsBtn.textContent = hidden ? 'Show' : 'Hide';
  toggleAchievementsBtn.setAttribute('aria-label', hidden ? 'Show achievements' : 'Hide achievements');
}

function startGame() {
  startScreenEl.classList.add('hidden');
  shopRootEl.classList.add('ready');
}

document.addEventListener('click', (event) => {
  const addButton = event.target.closest('.add-btn');
  if (addButton) {
    if (addButton.disabled) {
      return;
    }

    const itemCard = addButton.closest('.item');
    const item = state.shop.find(entry => entry.id === itemCard.dataset.id);

    if (!item) {
      return;
    }

    if (state.ownedIds.has(item.id)) {
      couponStatusEl.textContent = `${item.name} is already in your roster.`;
      couponStatusEl.classList.add('error');
      return;
    }

    addToCart({
      id: item.id,
      name: item.name,
      price: Number(item.price),
      icon: item.icon
    });
    return;
  }

  const button = event.target.closest('.qty-btn');
  if (button) {
    const action = button.dataset.action;
    const id = button.dataset.id;
    if (action === 'increase') changeQty(id, 1);
    if (action === 'decrease') changeQty(id, -1);
    return;
  }

  const removeButton = event.target.closest('.remove-btn');
  if (removeButton) {
    removeItem(removeButton.dataset.id);
  }

  const tabButton = event.target.closest('.tab-btn');
  if (tabButton) {
    toggleView(tabButton.dataset.view);
  }
});

applyCouponBtn.addEventListener('click', applyCoupon);
checkoutBtn.addEventListener('click', checkout);
rerollBtn.addEventListener('click', rerollShop);
battleBtn.addEventListener('click', rollEncounter);
toggleAchievementsBtn.addEventListener('click', toggleAchievements);
startGameBtn.addEventListener('click', startGame);

couponInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    applyCoupon();
  }
});

generateShop();
renderCatalog();
renderInventory();
updateWallet();
updateCartUI();
updateTeamPower();
checkAchievements();
setInterval(() => {
  state.wallet += getPassiveIncome();
  updateWallet();
  updateTeamPower();
  checkAchievements();
}, 2000);

setInterval(() => {
  if (state.kingMode) {
    state.wallet += 1000;
    updateWallet();
    updateTeamPower();
    checkAchievements();
  }
}, 1000);
