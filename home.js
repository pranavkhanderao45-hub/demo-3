/* =============================================
   HOME PAGE JAVASCRIPT
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  // Stat counters are handled by main.js
  // Add extra flair for home page
  initPriceTicker();
  initFeatureCards();
});

function initPriceTicker() {
  // Pause ticker on hover
  const ticker = document.querySelector('.ticker-content');
  if (!ticker) return;
  const bar = document.querySelector('.ticker-track');
  if (bar) {
    bar.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
    bar.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
  }
}

function initFeatureCards() {
  const cards = document.querySelectorAll('.feature-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', (e) => {
      const accent = card.style.getPropertyValue('--accent') || '#22c55e';
      card.style.boxShadow = `0 20px 48px rgba(0,0,0,0.5), 0 0 0 1px ${accent}33`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = '';
    });
  });
}
