import { products, productHref } from '../products';
import { formatPrice } from '../productUtils';
import { useShop } from '../ShopState';
import ProductCard from './ProductCard';

const thumbnails = import.meta.glob('../../images/responsive/*-240.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function FavoritesPage({ onOrder }) {
  const { favorites } = useShop();
  const items = products.filter((product) => favorites.includes(product.id));
  return (
    <section className="section">
      <h1>Избранное</h1>
      {items.length > 0 ? (
        <div className="products-grid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} heading={2} onOrder={onOrder} />
          ))}
        </div>
      ) : (
        <p>
          В избранном пока ничего нет. <a href="catalog.html">Перейти в каталог</a>
        </p>
      )}
    </section>
  );
}

export function CartPage({ onOrder }) {
  const { cart, changeQuantity, removeFromCart } = useShop();
  const items = products
    .filter((product) => cart[product.id] > 0)
    .map((product) => ({ product, quantity: cart[product.id] }));
  const total = items.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);

  return (
    <section className="section">
      <h1>Корзина</h1>
      {items.length > 0 ? (
        <>
          <ul className="cart-list">
            {items.map(({ product, quantity }) => (
              <li className="cart-item" key={product.id}>
                <div>
                  <a className="cart-item__product" href={productHref(product.id)}>
                    <img
                      className="cart-item__thumbnail"
                      src={thumbnails[`../../${product.image.replace('images/', 'images/responsive/').replace('.png', '-240.webp')}`]}
                      width="108"
                      height="108"
                      alt=""
                    />
                    <span>
                      <span className="cart-item__name">{product.name}</span>
                      <span className="cart-item__unit-price">{formatPrice(product.price)} за шт.</span>
                    </span>
                  </a>
                </div>
                <div
                  className="cart-item__quantity"
                  role="group"
                  aria-label={`Количество: ${product.name}`}
                >
                  <button
                    type="button"
                    className="button button--secondary"
                    aria-label={`Уменьшить количество: ${product.name}`}
                    onClick={() => changeQuantity(product.id, -1)}
                    disabled={quantity === 1}
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    className="button button--secondary"
                    aria-label={`Увеличить количество: ${product.name}`}
                    onClick={() => changeQuantity(product.id, 1)}
                  >
                    +
                  </button>
                </div>
                <strong>{formatPrice(product.price * quantity)}</strong>
                <button
                  type="button"
                  className="button button--secondary"
                  aria-label={`Удалить из корзины: ${product.name}`}
                  onClick={() => removeFromCart(product.id)}
                >
                  Удалить
                </button>
              </li>
            ))}
          </ul>
          <p role="status">
            <strong>Итого: {formatPrice(total)}</strong>
          </p>
          <button
            type="button"
            className="button button--primary"
            onClick={() => onOrder({ id: 'cart', name: 'Товары из корзины', items, total })}
          >
            Оформить заявку
          </button>
        </>
      ) : (
        <p>
          Корзина пуста. <a href="catalog.html">Перейти в каталог</a>
        </p>
      )}
    </section>
  );
}
