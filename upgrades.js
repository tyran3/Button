(() => {
  const SAVE_KEY = 'click-counter-save';
  const MAX_UPGRADES = 50;
  const MULTIPLIER_PER_UPGRADE = 1.1;
  const FIRST_UPGRADE_COST = 250;
  const PRICE_GROWTH = 1.45;

  const list = document.querySelector('#rebirth-content .rebirth-list');
  const clicksDisplay = document.getElementById('count');
  const actionButton = document.getElementById('action-button');
  if (!list || !clicksDisplay || !actionButton) return;

  function loadUpgrades() {
    try {
      const save = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
      return Number.isInteger(save.upgrades) ? Math.min(MAX_UPGRADES, Math.max(0, save.upgrades)) : 0;
    } catch {
      return 0;
    }
  }

  let upgrades = loadUpgrades();
  const originalSetItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function (key, value) {
    if (key === SAVE_KEY) {
      try {
        const save = JSON.parse(value);
        save.upgrades = upgrades;
        value = JSON.stringify(save);
      } catch {
        // Leave malformed values as-is.
      }
    }
    return originalSetItem.call(this, key, value);
  };

  const row = document.createElement('div');
  row.className = 'bubble auto-row';
  row.id = 'upgrade-row';
  row.innerHTML = `
    <p>UPGRADES<small id="upgrade-count">0/50 Upgrades</small><small id="upgrade-multiplier">Click multiplier: 1.0x</small></p>
    <button class="toggle-button" id="buy-upgrade" type="button">Buy</button>`;
  const rebirthBubble = list.querySelector('.bubble');
  if (rebirthBubble) rebirthBubble.after(row);
  else list.prepend(row);

  const priceLabel = document.createElement('small');
  priceLabel.id = 'upgrade-price';
  priceLabel.style.cssText = 'display:block;margin-top:3px;color:#52525b;font-size:.78rem;font-weight:500';
  row.querySelector('p').appendChild(priceLabel);

  const style = document.createElement('style');
  style.textContent = `
    #upgrade-row{gap:10px}
    #upgrade-row p{line-height:1.35}
    #upgrade-row .toggle-button{min-width:100px;white-space:nowrap}
    #upgrade-row .toggle-button:disabled{opacity:.55;cursor:not-allowed}
  `;
  document.head.appendChild(style);

  const countLabel = row.querySelector('#upgrade-count');
  const multiplierLabel = row.querySelector('#upgrade-multiplier');
  const button = row.querySelector('#buy-upgrade');

  function currentClicks() {
    return Number((clicksDisplay.textContent || '').replace(/[^\d-]/g, '')) || 0;
  }

  function upgradeCost() {
    return Math.floor(FIRST_UPGRADE_COST * Math.pow(PRICE_GROWTH, upgrades));
  }

  function refreshUpgradeUI() {
    const multiplier = Math.pow(MULTIPLIER_PER_UPGRADE, upgrades);
    countLabel.textContent = `${upgrades}/${MAX_UPGRADES} Upgrades`;
    multiplierLabel.textContent = `Click multiplier: ${multiplier.toFixed(2)}x`;
    if (upgrades >= MAX_UPGRADES) {
      priceLabel.textContent = 'Maximum upgrades reached';
      button.textContent = 'MAX';
      button.disabled = true;
    } else {
      const price = upgradeCost();
      priceLabel.textContent = `Price: ${price.toLocaleString()} clicks`;
      button.textContent = 'Upgrade';
      button.disabled = currentClicks() < price;
    }
  }

  let wrapped = false;
  function installClickMultiplier() {
    if (wrapped || typeof window.awardClicks !== 'function') return;
    const awardClicks = window.awardClicks;
    window.awardClicks = function (amount) {
      const scaledAmount = amount > 0
        ? Math.max(1, Math.floor(amount * Math.pow(MULTIPLIER_PER_UPGRADE, upgrades)))
        : amount;
      return awardClicks.call(this, scaledAmount);
    };
    wrapped = true;
  }
  installClickMultiplier();
  const wrapRetry = setInterval(() => {
    installClickMultiplier();
    if (wrapped) clearInterval(wrapRetry);
  }, 50);

  button.addEventListener('click', () => {
    if (upgrades >= MAX_UPGRADES) return;
    const cost = upgradeCost();
    if (currentClicks() < cost || typeof window.awardClicks !== 'function') return;

    // Negative award amount deducts the price using the game's own state/save flow.
    window.awardClicks(-cost);
    upgrades += 1;
    try {
      const save = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
      save.upgrades = upgrades;
      localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    } catch (error) {
      console.warn('Could not save upgrade progress.', error);
    }
    refreshUpgradeUI();
  });

  const clickObserver = new MutationObserver(refreshUpgradeUI);
  clickObserver.observe(clicksDisplay, { childList: true, characterData: true, subtree: true });
  refreshUpgradeUI();
})();
