(() => {
  const SAVE_KEY = 'click-counter-save';
  const button = document.getElementById('action-button');
  const status = document.getElementById('event-status');
  const resetAll = document.getElementById('reset-progress');
  if (!button || !status || !resetAll) return;

  const style = document.createElement('style');
  style.textContent = `
    #action-button.spin-on-click img{animation:clicker-spin .48s cubic-bezier(.2,.8,.2,1)}
    @keyframes clicker-spin{to{transform:rotate(360deg)}}
    #passion-project{margin:0;text-align:center;font-size:.95rem;font-weight:800;line-height:1.35;background:linear-gradient(90deg,#ef4444,#f97316,#eab308,#22c55e,#3b82f6,#a855f7,#ec4899,#ef4444);background-size:300% 100%;color:transparent;background-clip:text;-webkit-background-clip:text;animation:passion-rainbow 4s linear infinite}
    @keyframes passion-rainbow{to{background-position:300% 0}}
    #reset-rebirths{position:fixed;z-index:11;top:14px;left:205px;padding:10px 14px;border:2px solid #92400e;border-radius:8px;background:#d97706;color:#fff;font-size:.8rem;font-weight:800;cursor:pointer}
    #reset-rebirths:hover{background:#b45309}
    #token-event-screen{position:fixed;inset:0;z-index:2000;display:none;place-items:center;overflow:hidden;background:radial-gradient(ellipse at center,#34204d 0%,#11101d 65%,#06060d 100%);color:#fff;text-align:center}
    #token-event-screen.active{display:grid}
    #token-event-screen .chest-scene{position:relative;display:grid;justify-items:center;gap:20px;padding:24px;width:min(760px,100vw)}
    #token-event-screen .chest-title{margin:0;font-size:clamp(1.7rem,5vw,3rem);font-weight:900;text-shadow:0 0 18px #fbbf24}
    #token-event-screen .chest{position:relative;width:min(42vw,250px);height:min(32vw,170px);min-width:170px;min-height:120px;filter:drop-shadow(0 10px 26px #f59e0b99);animation:chest-bob 1s ease-in-out infinite alternate}
    #token-event-screen .chest-base{position:absolute;left:7%;right:7%;bottom:0;height:57%;border:5px solid #9a5b0d;border-radius:16px 16px 24px 24px;background:linear-gradient(135deg,#fff1a8,#eab12a 28%,#bd7410 58%,#ffe47a 78%,#a55d0a);box-shadow:inset 0 7px 10px #fff8,inset 0 -12px 12px #67370688}
    #token-event-screen .chest-lid{position:absolute;left:7%;right:7%;top:5%;height:48%;border:5px solid #9a5b0d;border-radius:70% 70% 10px 10px / 100% 100% 15px 15px;background:linear-gradient(135deg,#fff0a0,#e6a51c 40%,#a65f0b 76%,#ffe47a);transform-origin:12% 100%;animation:chest-open 1s .45s cubic-bezier(.2,.8,.2,1) forwards}
    #token-event-screen .chest-lock{position:absolute;left:50%;top:46%;width:25px;height:40px;border:4px solid #fff0a0;border-radius:6px;background:#9c5b12;transform:translateX(-50%);z-index:2}
    #token-event-screen .token{position:absolute;left:50%;top:52%;width:75px;height:75px;display:grid;place-items:center;border:4px solid #fff2a1;border-radius:50%;background:radial-gradient(circle at 30% 25%,#fff9b8,#f5c52c 50%,#a75b08);color:#fff;font-size:2.7rem;font-weight:1000;text-shadow:0 2px 6px #7c4000;box-shadow:0 0 25px #ffdf57,0 0 65px #ffb31b;transform:translate(-50%,35px) scale(.25);opacity:0;animation:token-rise 1.1s 1.1s cubic-bezier(.15,.8,.2,1) forwards}
    #token-event-screen .spark{position:absolute;left:var(--sx);top:var(--sy);color:#ffe27a;font-size:var(--ss);text-shadow:0 0 12px #ffd700;animation:spark-burst 1.7s ease-out var(--sd) infinite}
    #token-event-screen .event-countdown{display:none;margin:0;font-size:clamp(1.5rem,5vw,2.6rem);font-weight:900;text-shadow:0 0 18px #fbbf24}
    #token-event-screen.countdown .chest-scene{display:none}
    #token-event-screen.countdown .event-countdown{display:block}
    @keyframes chest-open{to{transform:rotate(-30deg) translateY(-20px)}}
    @keyframes chest-bob{to{translate:0 -8px}}
    @keyframes token-rise{to{opacity:1;transform:translate(-50%,-55px) scale(1.1)}}
    @keyframes spark-burst{0%{opacity:0;transform:translate(0,18px) scale(.2) rotate(0)}25%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1.3) rotate(180deg)}}
    @media(max-width:480px){#reset-rebirths{left:auto;right:12px;top:66px}}
    @media(prefers-reduced-motion:reduce){#passion-project{animation:none}#action-button.spin-on-click img{animation-duration:.8s}#token-event-screen .chest,#token-event-screen .chest-lid,#token-event-screen .token,#token-event-screen .spark{animation-duration:2s}}
  `;
  document.head.appendChild(style);

  if (!document.getElementById('passion-project')) {
    const passion = document.createElement('p');
    passion.id = 'passion-project';
    passion.textContent = 'Passion Project, Enjoy!';
    const credit = document.getElementById('credit-banner');
    (credit || button).before(passion);
  }

  button.addEventListener('click', () => {
    if (document.getElementById('clicker-toggle')?.getAttribute('aria-pressed') === 'true') return;
    button.classList.remove('spin-on-click');
    void button.offsetWidth;
    button.classList.add('spin-on-click');
  });
  button.addEventListener('animationend', (event) => {
    if (event.animationName === 'clicker-spin') button.classList.remove('spin-on-click');
  });

  if (!document.getElementById('reset-rebirths')) {
    const resetButton = document.createElement('button');
    resetButton.id = 'reset-rebirths';
    resetButton.type = 'button';
    resetButton.textContent = 'Reset Rebirths';
    resetButton.setAttribute('aria-label', 'Reset progress while keeping Pirate Shop Tokens');
    resetAll.after(resetButton);
    resetButton.addEventListener('click', () => {
      if (!confirm('Reset clicks, rebirths, upgrades, and autoclicker settings? Pirate Shop Tokens will be kept.')) return;
      resetProgress(true);
    });
  }

  const eventScreen = document.createElement('div');
  eventScreen.id = 'token-event-screen';
  eventScreen.setAttribute('role', 'alertdialog');
  eventScreen.setAttribute('aria-modal', 'true');
  eventScreen.setAttribute('aria-live', 'assertive');
  eventScreen.innerHTML = '<div class="chest-scene"><p class="chest-title">A Pirate Shop Token!</p><div class="chest" aria-hidden="true"><div class="chest-lid"></div><div class="chest-base"></div><div class="chest-lock"></div><div class="token">T</div></div><p class="chest-caption">A royal treasure has been discovered!</p></div><p class="event-countdown" id="event-reset-countdown"></p>';
  document.body.appendChild(eventScreen);
  for (let i = 0; i < 34; i++) {
    const spark = document.createElement('span');
    spark.className = 'spark';
    spark.textContent = Math.random() > .5 ? '✦' : '✧';
    spark.style.setProperty('--sx', `${Math.random() * 100}%`);
    spark.style.setProperty('--sy', `${Math.random() * 100}%`);
    spark.style.setProperty('--ss', `${Math.random() * 20 + 10}px`);
    spark.style.setProperty('--sd', `${Math.random() * 1.7}s`);
    spark.style.setProperty('--dx', `${(Math.random() - .5) * 260}px`);
    spark.style.setProperty('--dy', `${(Math.random() - .5) * 200 - 40}px`);
    eventScreen.appendChild(spark);
  }

  function resetProgress(keepTokens) {
    let save = {};
    try { save = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch {}
    save.clicks = 0;
    save.rebirths = 0;
    save.autoRebirth = false;
    save.autoclicker = false;
    save.upgrades = 0;
    if (!keepTokens) save.pirateTokens = 0;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (error) { console.warn('Could not save reset progress.', error); }
    window.location.reload();
  }

  let tokenSequenceActive = false;
  function startTokenSequence() {
    if (tokenSequenceActive) return;
    tokenSequenceActive = true;
    // These are global lexical bindings from the game's inline script. Owning the
    // phase here prevents its old celebration/shutdown timers from racing this UI.
    if (typeof phase !== 'undefined') phase = 'celebration';
    if (typeof pirateTokens !== 'undefined') {
      pirateTokens += 1;
      if (typeof updateUI === 'function') updateUI();
      if (typeof saveGame === 'function') saveGame();
    }
    document.body.classList.remove('celebrating', 'shutdown', 'shutdown-chaos', 'reconstructing');
    document.getElementById('celebration-layer')?.replaceChildren();
    eventScreen.classList.remove('countdown');
    eventScreen.classList.add('active');
    let seconds = 5;
    setTimeout(() => {
      eventScreen.classList.add('countdown');
      const countdown = document.getElementById('event-reset-countdown');
      const tick = () => {
        countdown.textContent = `Progress reset in ${seconds}…`;
        if (seconds <= 0) {
          resetProgress(true);
          return;
        }
        seconds -= 1;
        setTimeout(tick, 1000);
      };
      tick();
    }, 5000);
  }

  // Replace the game handler before the next 10-second roll can fire. No original
  // celebration timer is started, so the chest and five-second reset countdown
  // are the only event sequence and can award only one token.
  const originalStartCelebration = window.startCelebration;
  if (typeof originalStartCelebration === 'function') {
    window.startCelebration = function (message, awardToken, showConfetti = true) {
      if (awardToken && /Pirate Shop Token found!/i.test(message)) {
        startTokenSequence();
        return;
      }
      return originalStartCelebration.call(this, message, awardToken, showConfetti);
    };
  }
})();
