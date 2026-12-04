(() => {
  const SAVE_KEY = 'click-counter-save';
  const MAX_UPGRADES = 50;
  const MULTIPLIER_PER_UPGRADE = 1.1;
  const FIRST_UPGRADE_COST = 250;
  const PRICE_GROWTH = 1.45;

  function findElements(attempt = 0) {
    const rebirthContent = document.getElementById('rebirth-content');
    const rebirthDrawer = document.getElementById('rebirth-drawer');
    const countDisplay = document.getElementById('count');
    if ((!rebirthContent || !rebirthDrawer || !countDisplay) && attempt < 30) {
      setTimeout(() => findElements(attempt + 1), 100);
      return;
    }
    if (!rebirthContent || !rebirthDrawer || !countDisplay) return;

    if (document.getElementById('upgrade-row')) return;

    let save;
    try { save = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); }
    catch { save = {}; }
    let upgrades = Number.isInteger(save.upgrades)
      ? Math.min(MAX_UPGRADES, Math.max(0, save.upgrades))
      : 0;

    const row = document.createElement('div');
    row.className = 'bubble auto-row';
    row.id = 'upgrade-row';
    row.innerHTML = `
      <p>
        <strong>UPGRADES</strong>
        <small id="upgrade-count">0/50 Upgrades</small>
        <small id="upgrade-multiplier">Click multiplier: 1.00x</small>
      </p>
      <button class="toggle-button" id="buy-upgrade" type="button">Upgrade</button>`;

    const rebirthBubble = Array.from(rebirthContent.querySelectorAll('.bubble')).find((bubble) =>
      bubble.textContent.includes('Rebirth'));

    if (rebirthBubble && rebirthBubble.nextSibling) {
      rebirthContent.insertBefore(row, rebirthBubble.nextSibling);
    } else {
      rebirthContent.prepend(row);
    }

    const price = document.createElement('small');
    price.id = 'upgrade-price';
    row.querySelector('p').appendChild(price);

    const style = document.createElement('style');
    style.textContent = `
      #upgrade-row{gap:10px!important}
      #upgrade-row p{line-height:1.35;margin:0}
      #upgrade-row p strong{display:block}
      #upgrade-row #upgrade-count,#upgrade-row #upgrade-multiplier,#upgrade-row #upgrade-price{display:block;margin-top:3px}
      #upgrade-row #upgrade-price{color:#52525b;font-size:.78rem;font-weight:500}
      #upgrade-row #buy-upgrade{min-width:100px;white-space:nowrap}
      #upgrade-row #buy-upgrade:disabled{opacity:.55!important;cursor:not-allowed!important}
    `;
    document.head.appendChild(style);

    const countLabel = document.getElementById('upgrade-count');
    const multiplierLabel = document.getElementById('upgrade-multiplier');
    const priceLabel = document.getElementById('upgrade-price');
    const buyButton = document.getElementById('buy-upgrade');

    function getClicks() {
      const parsed = parseInt((countDisplay.textContent || '').replace(/[^0-9]/g, ''), 10);
      return Number.isFinite(parsed) ? parsed : 0;
    }

    function getCost() {
      return Math.floor(FIRST_UPGRADE_COST * Math.pow(PRICE_GROWTH, upgrades));
    }

    function getMultiplier() {
      return Math.pow(MULTIPLIER_PER_UPGRADE, upgrades);
    }

    function saveUpgrades() {
      let current;
      try { current = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); }
      catch { current = {}; }
      current.upgrades = upgrades;
      try { localStorage.setItem(SAVE_KEY, JSON.stringify(current)); }
      catch (error) { console.warn('Could not save upgrades.', error); }
    }

    function refresh() {
      const cost = getCost();
      countLabel.textContent = `${upgrades}/${MAX_UPGRADES} Upgrades`;
      multiplierLabel.textContent = `Click multiplier: ${getMultiplier().toFixed(2)}x`;
      if (upgrades >= MAX_UPGRADES) {
        priceLabel.textContent = 'Maximum upgrades reached';
        buyButton.textContent = 'MAX';
        buyButton.disabled = true;
      } else {
        priceLabel.textContent = `Price: ${cost.toLocaleString()} clicks`;
        buyButton.textContent = 'Upgrade';
        buyButton.disabled = getClicks() < cost;
      }
    }

    let awardWrapped = false;
    function wrapAwardClicks() {
      if (awardWrapped || typeof window.awardClicks !== 'function') return;
      const originalAward = window.awardClicks;
      window.awardClicks = function (amount) {
        if (amount > 0) {
          amount = Math.max(1, Math.floor(amount * getMultiplier()));
        }
        return originalAward.call(this, amount);
      };
      awardWrapped = true;
    }

    buyButton.addEventListener('click', () => {
      if (upgrades >= MAX_UPGRADES) return;
      wrapAwardClicks();
      const cost = getCost();
      if (getClicks() < cost) return;

      if (typeof window.awardClicks === 'function') {
        window.awardClicks(-cost);
      } else {
        return;
      }

      upgrades += 1;
      saveUpgrades();
      refresh();
    });

    wrapAwardClicks();
    const wrapInterval = setInterval(() => {
      wrapAwardClicks();
      if (awardWrapped) clearInterval(wrapInterval);
    }, 100);

    const observer = new MutationObserver(refresh);
    observer.observe(countDisplay, { childList: true, characterData: true, subtree: true });
    refresh();
  }

  findElements();
})();
