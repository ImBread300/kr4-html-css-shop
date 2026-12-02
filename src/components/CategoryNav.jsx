import { categories } from '../products';

export default function CategoryNav({ page }) {
  return (
    <nav className="category-nav" aria-label="Категории товаров">
      {Object.entries(categories).map(([id, name]) => (
        <a
          key={id}
          className={`category-nav__link${page === `${id}.html` ? ' category-nav__link--active' : ''}`}
          aria-current={page === `${id}.html` ? 'page' : undefined}
          href={`${id}.html`}
        >
          {name}
        </a>
      ))}
    </nav>
  );
}
