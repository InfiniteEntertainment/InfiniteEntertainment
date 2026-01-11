(function () {
  const cards = Array.from(document.querySelectorAll('.parallax'));
  if (!cards.length) return;

  let ticking = false;

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function update() {
    const viewportH = window.innerHeight || document.documentElement.clientHeight;
    const viewportMid = viewportH / 2;

    for (const card of cards) {
      const img = card.querySelector('img');
      if (!img) continue;

      const rect = card.getBoundingClientRect();
      const cardMid = rect.top + rect.height / 2;

      const dist = cardMid - viewportMid;

      const speed = parseFloat(card.dataset.speed || '0.15');

      // Same “simple” idea as your sample: dist * speed, clamped.
      // Increase clamp if you want stronger parallax.
      const shift = clamp(-dist * speed, -60, 60);

      img.style.transform = `translate3d(0, ${shift}px, 0) scale(1.08)`;
    }
  }

  function onScrollOrResize() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize);

  window.addEventListener('load', () => {
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
    update();
  });
})();
