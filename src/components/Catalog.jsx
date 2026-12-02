import { useState } from 'react';
import { products, categories, filterProducts } from '../products';
import CategoryNav from './CategoryNav';
import ProductCard from './ProductCard';

const emptyFilters = { categories: [], from: '', to: '' };
export default function Catalog({ onOrder, page }) {
  const [filters, setFilters] = useState(emptyFilters);
  const [applied, setApplied] = useState(emptyFilters);
  const [error, setError] = useState('');
  const visible = filterProducts(products, applied);
  function apply(event) {
    event.preventDefault();
    if (filters.from !== '' && filters.to !== '' && Number(filters.from) > Number(filters.to)) {
      setError('Цена «До» должна быть не меньше цены «От».');
      return;
    }
    setError('');
    setApplied(filters);
  }
  return (
    <>
      <section className="section">
        <h1>Каталог товаров</h1>
        <p>
          Противогазы, костюмы и аксессуары. Выберите категорию или оформите заявку из карточки
          товара.
        </p>
        <CategoryNav page={page} />
      </section>
      <div className="catalog-layout">
        <aside className="catalog-filters">
          <h2 className="catalog-filters__title">Фильтры</h2>
          <form
            className="catalog-filters__form"
            onSubmit={apply}
            onReset={() => {
              setFilters(emptyFilters);
              setApplied(emptyFilters);
              setError('');
            }}
          >
            <fieldset className="catalog-filters__group">
              <legend>Категория</legend>
              {Object.entries(categories).map(([id, name]) => (
                <label key={id} className="catalog-filters__label">
                  <input
                    className="catalog-filters__checkbox"
                    type="checkbox"
                    checked={filters.categories.includes(id)}
                    onChange={(e) =>
                      setFilters({
                        ...filters,
                        categories: e.target.checked
                          ? [...filters.categories, id]
                          : filters.categories.filter((value) => value !== id),
                      })
                    }
                  />{' '}
                  {name}
                </label>
              ))}
            </fieldset>
            <fieldset className="catalog-filters__group">
              <legend>Цена</legend>
              {[
                ['from', 'От'],
                ['to', 'До'],
              ].map(([key, label]) => (
                <label key={key} className="catalog-filters__label">
                  {label}
                  <input
                    className="catalog-filters__input"
                    type="number"
                    min="0"
                    value={filters[key]}
                    onChange={(e) => {
                      setFilters({ ...filters, [key]: e.target.value });
                      setError('');
                    }}
                  />
                </label>
              ))}
            </fieldset>
            {error && <p role="alert">{error}</p>}
            <button className="button button--primary" type="submit">
              Применить
            </button>{' '}
            <button className="button button--secondary" type="reset">
              Сбросить
            </button>
          </form>
        </aside>
        <section className="catalog-products">
          <h2 className="catalog-products__title">Список товаров</h2>
          <p role="status">Найдено товаров: {visible.length}</p>
          {!visible.length && (
            <p>По выбранным условиям товаров нет. Измените фильтры или нажмите «Сбросить».</p>
          )}
          <div className="products-grid">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} onOrder={onOrder} inCatalog />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
