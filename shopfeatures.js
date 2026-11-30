/* Adds repeatable ownership and a progressively discovered item encyclopedia. */
state.itemCounts = new Map();

// Expand each owned entry by its quantity so existing stat and income calculations
// naturally count every purchased copy.
getOwnedItems = function getOwnedItemsWithDuplicates() {
  return allItems.flatMap(item => Array.from({ length: state.itemCounts.get(item.id) || 0 }, () => item));
};

getTotalOwnedCount = function getTotalOwnedCount() {
  return [...state.itemCounts.values()].reduce((total, count) => total + count, 0);
};

// Keep every item in the rotating stock; buying an item no longer removes it.
generateShop = function generateRepeatableShop() {
  state.shop = shuffle(allItems).slice(0, Math.min(SHOP_SIZE, allItems.length));
  stockCountEl.textContent = `${state.shop.length} shown`;
};

renderCatalog = function renderRepeatableCatalog() {
  catalogEl.innerHTML = state.shop.map(item => {
    const count = state.itemCounts.get(item.id) || 0;
    return `
      <article class="item ${item.type === 'Ally' ? 'ally-item' : ''} ${count ? 'owned-item' : ''}" data-id="${item.id}">
        <div class="item-visual">${item.icon}</div>
        <div class="item-content">
          <div class="item-tag">${item.type}${count ? ` · owned ${count}` : ''}</div>
          <h3 class="item-name">${item.name}</h3>
          <div class="item-meta"><span class="price">${item.price} B</span><button class="add-btn" type="button">${count ? 'Buy again' : 'Add'}</button></div>
        </div>
      </article>`;
  }).join('');
};

renderInventory = function renderStackedInventory() {
  const owned = allItems.filter(item => (state.itemCounts.get(item.id) || 0) > 0);
  inventoryCountEl.textContent = String(getTotalOwnedCount());
  if (!owned.length) {
    inventoryListEl.innerHTML = '<div class="empty-inventory">Your inventory is empty. Buy an item to start building your guild.</div>';
    return;
  }
  inventoryListEl.innerHTML = owned.map(item => {
    const count = state.itemCounts.get(item.id);
    const combinedMultiplier = getItemMultiplier(item) * count;
    return `<div class="inventory-item"><div class="inventory-icon">${item.icon}</div><div class="inventory-meta"><strong>${item.name} <span class="stack-count">×${count}</span></strong><span>${item.type} • combined multiplier x${combinedMultiplier.toFixed(1)}</span></div></div>`;
  }).join('');
};

renderEncyclopedia = function renderEncyclopedia() {
  const discoveredCount = allItems.filter(item => (state.itemCounts.get(item.id) || 0) > 0).length;
  document.getElementById('encyclopediaProgress').textContent = `${discoveredCount} / ${allItems.length} discovered`;
  document.getElementById('encyclopediaList').innerHTML = allItems.map(item => {
    const count = state.itemCounts.get(item.id) || 0;
    if (!count) {
      return `<article class="encyclopedia-entry undiscovered"><div class="encyclopedia-icon">?</div><div class="encyclopedia-details"><strong>Unknown entry</strong><small>Purchase this good to reveal its encyclopedia entry.</small></div></article>`;
    }
    const multiplier = getItemMultiplier(item) * count;
    return `<article class="encyclopedia-entry discovered"><div class="encyclopedia-icon">${item.icon}</div><div class="encyclopedia-details"><strong>${item.name}</strong><small>${item.type} · ${item.price} B</small><small class="encyclopedia-quantity">Owned: ${count} · combined multiplier: x${multiplier.toFixed(1)}</small><small>ATK ${item.attack} · DEF ${item.defense} · MAG ${item.magic} · SPD ${item.speed} · HP ${item.hp}</small></div></article>`;
  }).join('');
};

// A single item may be added repeatedly from the shop; cart quantity remains supported too.
document.addEventListener('click', event => {
  const addButton = event.target.closest('.add-btn');
  if (!addButton) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const card = addButton.closest('.item');
  const item = state.shop.find(entry => entry.id === card?.dataset.id);
  if (item) addToCart({ id: item.id, name: item.name, price: item.price, icon: item.icon });
}, true);

checkout = function checkoutRepeatableItems() {
  const subtotal = getCartTotal();
  if (!state.cart.length) {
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
  state.cart.forEach(cartItem => {
    const count = (state.itemCounts.get(cartItem.id) || 0) + cartItem.qty;
    state.itemCounts.set(cartItem.id, count);
    state.ownedIds.add(cartItem.id);
  });
  state.cart = [];
  couponInput.value = '';
  couponStatusEl.textContent = 'Purchase complete! Encyclopedia updated and your copies are contributing to team power.';
  couponStatusEl.classList.remove('error');
  updateWallet();
  updateCartUI();
  renderInventory();
  renderEncyclopedia();
  refreshShop();
  updateTeamPower();
  checkAchievements();
};

toggleView = function toggleAllViews(target) {
  ['shop', 'inventory', 'encyclopedia'].forEach(view => {
    document.getElementById(`${view}View`).classList.toggle('active', target === view);
  });
  document.querySelectorAll('.tab-btn').forEach(button => {
    button.classList.toggle('active', button.dataset.view === target);
  });
};

// Capture tab clicks so the original two-view handler does not override the new view.
document.addEventListener('click', event => {
  const tab = event.target.closest('.tab-btn');
  if (!tab) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  toggleView(tab.dataset.view);
}, true);

// Achievements that describe item ownership count copies, while collection achievements
// still require each distinct item in that category.
achievements.find(item => item.id === 'guild-binder').check = () => getTotalOwnedCount() >= 3;
achievements.find(item => item.id === 'forge-scout').check = () => getTotalOwnedCount() >= 5;
achievements.find(item => item.id === 'veteran-rank').check = () => getTotalOwnedCount() >= 10;
achievements.find(item => item.id === 'crown-of-the-realm').check = () => getTotalOwnedCount() >= 25;
achievements.find(item => item.id === 'banner-bearer').check = () => getOwnedItems().filter(item => item.type === 'Ally').length >= 5;
achievements.find(item => item.id === 'true-ally').check = () => getOwnedItems().filter(item => item.type === 'Ally').length >= 8;
achievements.find(item => item.id === 'peace-at-last').check = () => state.spent >= 1000000 && state.ownedIds.size === allItems.length;

// Refresh the new panels after initial game setup.
renderInventory();
renderEncyclopedia();
