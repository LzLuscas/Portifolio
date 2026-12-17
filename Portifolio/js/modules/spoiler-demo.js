export function initSpoilerDemo() {
  const spoilerBtn = document.getElementById('toggle-spoiler-btn');
  const overlayRevealBtn = document.getElementById('overlay-reveal-btn');
  const spoilerOverlay = document.getElementById('spoiler-overlay');
  const spoilerTargets = document.querySelectorAll('.spoiler-target');
  const spoilerLabel = document.getElementById('spoiler-btn-label');
  const spoilerStatus = document.getElementById('spoiler-status');

  if (!spoilerBtn || !overlayRevealBtn || !spoilerOverlay || !spoilerLabel || !spoilerStatus) {
    return;
  }

  let isRevealed = false;

  function setSpoilerRevealed(revealed) {
    isRevealed = revealed;
    spoilerTargets.forEach((el) => el.classList.toggle('revealed', isRevealed));
    spoilerOverlay.classList.toggle('opacity-0', isRevealed);
    spoilerOverlay.classList.toggle('pointer-events-none', isRevealed);
    spoilerLabel.textContent = isRevealed ? 'Ocultar Spoiler' : 'Revelar Spoiler';
    spoilerStatus.textContent = isRevealed ? 'Revelado' : 'Oculto';
    spoilerStatus.className = isRevealed
      ? 'rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300'
      : 'rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300';
  }

  spoilerBtn.addEventListener('click', () => setSpoilerRevealed(!isRevealed));
  overlayRevealBtn.addEventListener('click', () => setSpoilerRevealed(true));
}
