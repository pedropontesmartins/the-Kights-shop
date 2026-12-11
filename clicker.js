(() => {
  const clickButton = document.getElementById('clickerButton');
  const upgradeButton = document.getElementById('clickerUpgrade');
  const clicksLabel = document.getElementById('clickerClicks');
  const rateLabel = document.getElementById('clickerRate');
  const feedback = document.getElementById('clickerFeedback');
  const upgradeBaseCost = 50;

  state.clickerClicks = 0;
  state.clickerLevel = 0;

  function upgradeCost() {
    return Math.round(upgradeBaseCost * (1.7 ** state.clickerLevel));
  }

  function renderClicker() {
    const reward = state.clickerLevel + 1;
    clickButton.textContent = `+${reward} B`;
    clicksLabel.textContent = `${state.clickerClicks} tap${state.clickerClicks === 1 ? '' : 's'}`;
    rateLabel.textContent = `+${reward} B / tap`;
    upgradeButton.textContent = `Upgrade · ${upgradeCost()} B`;
  }

  clickButton.addEventListener('click', () => {
    state.clickerClicks += 1;
    const bonus = state.clickerClicks % 10 === 0 ? 5 : 0;
    const reward = state.clickerLevel + 1 + bonus;
    state.wallet += reward;
    updateWallet();
    feedback.textContent = bonus ? `Rune streak! +${reward} B earned.` : `+${reward} B forged.`;
    feedback.classList.remove('error');
    renderClicker();
  });

  upgradeButton.addEventListener('click', () => {
    const cost = upgradeCost();
    if (state.wallet < cost) {
      feedback.textContent = `You need ${cost - state.wallet} more B for this upgrade.`;
      feedback.classList.add('error');
      return;
    }

    state.wallet -= cost;
    state.clickerLevel += 1;
    updateWallet();
    feedback.textContent = `Forge upgraded! Each tap now earns ${state.clickerLevel + 1} B.`;
    feedback.classList.remove('error');
    renderClicker();
  });

  const originalResetGame = resetGame;
  resetGame = function resetGameWithClicker() {
    originalResetGame();
    state.clickerClicks = 0;
    state.clickerLevel = 0;
    feedback.textContent = 'Tap to earn your first coin.';
    feedback.classList.remove('error');
    renderClicker();
  };

  renderClicker();
})();
