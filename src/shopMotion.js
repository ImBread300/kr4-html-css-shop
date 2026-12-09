const symbols = { cart: '🛒', compare: '⇄', favorites: '★' };

export function flyToShopSection(source, section) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !source.animate) return;
  const link = document.querySelector(`.site-nav a[href="${section}.html"]`);
  const target = link?.getClientRects().length
    ? link
    : document.querySelector('.site-header__menu-toggle');
  if (!target?.getClientRects().length) return;

  const start = source.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  const x = end.left + end.width / 2 - start.left - start.width / 2;
  const y = end.top + end.height / 2 - start.top - start.height / 2;
  const icon = document.createElement('span');
  icon.className = 'shop-flight';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = symbols[section];
  icon.style.left = `${start.left + start.width / 2}px`;
  icon.style.top = `${start.top + start.height / 2}px`;
  (source.closest('dialog[open]') ?? document.body).append(icon);
  const animation = icon.animate(
    [
      { transform: 'translate(-50%, -50%) scale(0.85)', opacity: 1 },
      {
        transform: `translate(calc(-50% + ${x * 0.45}px), calc(-50% + ${y * 0.45 - 30}px)) scale(1.15)`,
        opacity: 1,
        offset: 0.45,
      },
      { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(0.45)`, opacity: 0 },
    ],
    { duration: 540, easing: 'ease-out' },
  );
  animation.finished.then(
    () => icon.remove(),
    () => icon.remove(),
  );
}
