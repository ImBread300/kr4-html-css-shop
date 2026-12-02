import { categories, products, productHref } from '../products';
import { calculateDiscount, formatPrice } from '../productUtils';
import { useShop } from '../ShopState';

const rows = [
  ['Цена', (product) => formatPrice(product.price)],
  ['Старая цена', (product) => (product.oldPrice ? formatPrice(product.oldPrice) : '—')],
  [
    'Снижение цены',
    (product) => {
      const discount = calculateDiscount(product.price, product.oldPrice);
      return discount ? `${discount}%` : '—';
    },
  ],
  ['Состояние', (product) => product.condition || 'Без отметки об уценке'],
  ['Описание', (product) => product.description],
];

export default function ComparePage() {
  const { comparison, toggleComparison } = useShop();
  const items = comparison
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);
  const groups = Object.entries(categories)
    .map(([id, name]) => ({
      id,
      name,
      items: items.filter((product) => product.category === id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <section className="section">
      <h1>Сравнение товаров</h1>
      {!groups.length && <p role="status">Выберите товары для сравнения.</p>}
      <p>
        <a href="catalog.html">Перейти в каталог</a>
      </p>
      {groups.map((group) => (
        <ComparisonGroup key={group.id} {...group} onRemove={toggleComparison} />
      ))}
    </section>
  );
}

function ComparisonGroup({ id, name, items, onRemove }) {
  const titleId = `comparison-${id}`;
  return (
    <section className="section">
      <h2 id={titleId}>{name}</h2>
      {items.length === 1 && <p>Добавьте ещё один товар из этой категории для сравнения.</p>}
      <div className="table-wrapper" role="region" aria-labelledby={titleId} tabIndex={0}>
        <table className="product-table comparison-table">
          <thead>
            <tr>
              <th scope="col">Характеристика</th>
              {items.map((product) => (
                <th scope="col" key={product.id}>
                  <a href={productHref(product.id)}>{product.name}</a>
                  <button
                    type="button"
                    className="button button--secondary"
                    aria-label={`Убрать из сравнения: ${product.name}`}
                    onClick={() => onRemove(product.id)}
                  >
                    Убрать
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {items.map((product) => (
                  <td key={product.id}>{value(product)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
