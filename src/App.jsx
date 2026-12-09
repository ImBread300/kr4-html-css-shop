import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { products, categories } from './products';
import { Header, Footer, HomeIntro, Reviews, Contacts, Delivery } from './StaticContent';
import CategoryNav from './components/CategoryNav';
import ProductCard from './components/ProductCard';
import Catalog from './components/Catalog';
import OrderDialog from './components/OrderDialog';
import ProductReviews from './components/ProductReviews';
import ProductQuickView from './components/ProductQuickView';
import RecentlyViewed from './components/RecentlyViewed';
import ComparePage from './components/ComparePage';
import AccountPage from './components/AccountPage';
import { CartPage, FavoritesPage } from './components/ShoppingPages';
import { useShop } from './ShopState';

const page = location.pathname.split('/').pop() || 'index.html';
const isProductPage = page === 'product.html';
const productId = new URLSearchParams(location.search).get('id');
const detail = isProductPage ? products.find((product) => String(product.id) === productId) : null;
const productTitle = detail?.name ?? 'Товар не найден';

export default function App() {
  const { recordOrder, profile, viewProduct, quickView, closeQuickView } = useShop();
  const [selected, setSelected] = useState(null);
  const [success, setSuccess] = useState(false);
  const header = useRef(null);
  useEffect(() => {
    if (!isProductPage) return;
    document.title = `${productTitle} — Vibeshop`;
    if (detail) {
      viewProduct(detail.id);
      document.querySelector('meta[name="description"]').content =
        `${detail.name}. ${detail.description}`;
    }
  }, []);
  useLayoutEffect(() => {
    const update = () =>
      document.documentElement.style.setProperty(
        '--header-height',
        `${header.current.getBoundingClientRect().height}px`,
      );
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header.current);
    if (location.hash)
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView(),
      );
    return () => observer.disconnect();
  }, []);
  const order = (product) => {
    setSuccess(false);
    setSelected(product);
  };
  const category = page.replace('.html', '');
  const shoppingTitle = {
    'favorites.html': 'Избранное',
    'cart.html': 'Корзина',
    'compare.html': 'Сравнение товаров',
    'account.html': 'Личный кабинет',
  }[page];
  let content;
  if (page === 'catalog.html') content = <Catalog onOrder={order} page={page} />;
  else if (page === 'favorites.html') content = <FavoritesPage onOrder={order} />;
  else if (page === 'cart.html') content = <CartPage onOrder={order} />;
  else if (page === 'compare.html') content = <ComparePage />;
  else if (page === 'account.html') content = <AccountPage />;
  else if (categories[category])
    content = (
      <section className="section">
        <h1>{categories[category]}</h1>
        <CategoryNav page={page} />
        <p>
          <a className="button button--secondary" href="catalog.html">
            Перейти ко всем товарам
          </a>
        </p>
        <p>Товаров в категории: {products.filter((p) => p.category === category).length}</p>
        <div className="products-grid">
          {products
            .filter((p) => p.category === category)
            .map((p) => (
              <ProductCard key={p.id} product={p} onOrder={order} heading={2} />
            ))}
        </div>
        <p>
          <a className="button button--secondary" href="catalog.html">
            Перейти ко всем товарам
          </a>
        </p>
      </section>
    );
  else if (detail)
    content = (
      <section className="section">
        <h1>{detail.name}</h1>
        <ProductCard product={detail} onOrder={order} detailed heading={2} />
        <p>
          <a href="delivery.html">Доставка и оплата</a> ·{' '}
          <a href={`${detail.category}.html`}>Другие товары категории</a>
        </p>
        <ProductReviews key={detail.id} product={detail} />
      </section>
    );
  else if (isProductPage)
    content = (
      <section className="section">
        <h1>{productTitle}</h1>
        <p>Проверьте ссылку или выберите товар в каталоге.</p>
        <a className="button button--primary" href="catalog.html">
          Перейти в каталог
        </a>
      </section>
    );
  else if (page === 'contacts.html') content = <Contacts />;
  else if (page === 'delivery.html') content = <Delivery />;
  else
    content = (
      <>
        <HomeIntro />
        <section className="section" id="popular">
          <h2 className="section__title">Популярные товары</h2>
          <div className="products-grid">
            {products.slice(0, 3).map((p) => (
              <ProductCard key={p.id} product={p} onOrder={order} />
            ))}
          </div>
        </section>
        <Reviews />
      </>
    );
  return (
    <>
      <Header page={page} headerRef={header} />
      <main className="site-main">
        {page !== 'index.html' && !['contacts.html', 'delivery.html'].includes(page) && (
          <nav className="breadcrumbs" aria-label="Хлебные крошки">
            <a href="index.html">Главная</a>
            {page !== 'catalog.html' && !shoppingTitle && (
              <>
                {' '}
                / <a href="catalog.html">Каталог</a>
              </>
            )}
            <span className="breadcrumbs__current" aria-current="page">
              {isProductPage ? productTitle : shoppingTitle || categories[category] || 'Каталог'}
            </span>
          </nav>
        )}
        {content}
        {(page === 'index.html' || page === 'catalog.html' || detail) && (
          <RecentlyViewed onOrder={order} currentId={detail?.id} />
        )}
      </main>
      <Footer />
      {quickView && !selected && (
        <ProductQuickView
          product={quickView}
          onClose={closeQuickView}
          onOrder={(product) => {
            closeQuickView();
            order(product);
          }}
        />
      )}
      {selected && (
        <OrderDialog
          key={selected.id}
          product={selected}
          profile={profile}
          onClose={() => setSelected(null)}
          onSuccess={(delivery, payment) => {
            recordOrder(selected, delivery, payment);
            setSuccess(true);
          }}
        />
      )}
      <div className="viewport-actions">
        <div className={success ? 'success-message' : undefined}>
          <p role="status">{success ? 'Форма успешно отправлена!' : ''}</p>
          {success && (
            <button
              type="button"
              className="button button--secondary"
              onClick={() => setSuccess(false)}
              aria-label="Закрыть сообщение"
            >
              ×
            </button>
          )}
        </div>
        <a className="back-to-top" href="#" aria-label="Вернуться в начало страницы">
          ^
        </a>
      </div>
    </>
  );
}
