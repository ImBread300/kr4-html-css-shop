import { useRef, useState } from 'react';
import { useShop } from './ShopState';
import { DeliveryCalculator, PickupMap } from './components/DeliveryTools';
import { originAddress, originName } from './delivery';
import { setTheme } from './theme';

export function Header({ page, headerRef }) {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  const { favorites, cartCount, comparison } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  function closeOnEscape(event) {
    if (event.key === 'Escape' && menuOpen && menuButton.current.getClientRects().length) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header ref={headerRef} className="site-header" onKeyDown={closeOnEscape}>
      <div className="site-header__inner">
        <div className="site-header__bar">
          <a className="site-header__logo" href="index.html">
            <img className="site-header__avatar" src={`${import.meta.env.BASE_URL}vibeshop-avatar.png`}
              alt="" width="48" height="48" />
            Vibeshop
          </a>
          <button
            type="button"
            className="button button--secondary theme-toggle"
            aria-label="Тёмная тема"
            aria-pressed={dark}
            onClick={() => {
              setTheme(dark ? 'light' : 'dark');
              setDark(!dark);
            }}
          >
            <span aria-hidden="true">{dark ? '☾' : '☀'}</span>
          </button>
          <a
            className={
              page === 'account.html'
                ? 'site-header__account site-nav__link site-nav__link--active'
                : 'site-header__account site-nav__link'
            }
            href="account.html"
            aria-current={page === 'account.html' ? 'page' : undefined}
          >
            Личный кабинет
          </a>
          <button
            ref={menuButton}
            className="button button--secondary site-header__menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            Меню
          </button>
        </div>

        <nav
          id="primary-navigation"
          className={menuOpen ? 'site-nav site-nav--open' : 'site-nav'}
          aria-label="Основная навигация"
          onClick={(event) => {
            if (event.target.closest('a')) setMenuOpen(false);
          }}
        >
          <ul className="site-nav__list">
            <li className="site-nav__item">
              <a
                className={
                  page === 'index.html' ? 'site-nav__link site-nav__link--active' : 'site-nav__link'
                }
                aria-current={page === 'index.html' ? 'page' : undefined}
                href="index.html"
              >
                Главная
              </a>
            </li>
            <li className="site-nav__item">
              <a
                className={
                  page === 'catalog.html'
                    ? 'site-nav__link site-nav__link--active'
                    : 'site-nav__link'
                }
                aria-current={page === 'catalog.html' ? 'page' : undefined}
                href="catalog.html"
              >
                Каталог
              </a>
            </li>
            <li className="site-nav__item">
              <a
                className={
                  page === 'index.html#advantages'
                    ? 'site-nav__link site-nav__link--active'
                    : 'site-nav__link'
                }
                href="index.html#advantages"
              >
                Преимущества
              </a>
            </li>
            <li className="site-nav__item">
              <a
                className={
                  page === 'index.html#popular'
                    ? 'site-nav__link site-nav__link--active'
                    : 'site-nav__link'
                }
                href="index.html#popular"
              >
                Популярные товары
              </a>
            </li>
            <li className="site-nav__item">
              <a
                className={
                  page === 'delivery.html'
                    ? 'site-nav__link site-nav__link--active'
                    : 'site-nav__link'
                }
                aria-current={page === 'delivery.html' ? 'page' : undefined}
                href="delivery.html"
              >
                Доставка и оплата
              </a>
            </li>
            {[
              ['favorites.html', 'Избранное', favorites.length],
              ['compare.html', 'Сравнение', comparison.length],
              ['cart.html', 'Корзина', cartCount],
            ].map(([href, label, count]) => (
              <li className="site-nav__item" key={href}>
                <a
                  className={
                    page === href ? 'site-nav__link site-nav__link--active' : 'site-nav__link'
                  }
                  aria-current={page === href ? 'page' : undefined}
                  href={href}
                >
                  {label}
                  {count > 0 && ` (${count})`}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
const footerLinks = [
  ['index.html', 'Главная'],
  ['catalog.html', 'Каталог'],
  ['account.html', 'Личный кабинет'],
  ['favorites.html', 'Избранное'],
  ['compare.html', 'Сравнение'],
  ['cart.html', 'Корзина'],
  ['delivery.html', 'Доставка и оплата'],
];

export function Footer() {
  return (
    <footer className="site-footer" id="contacts">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <a className="site-footer__logo" href="index.html">
            <img className="site-footer__mark" src={`${import.meta.env.BASE_URL}vibeshop-avatar.png`}
              alt="" width="88" height="88" loading="lazy" />
            <span>Vibeshop</span>
          </a>
          <p>Противогазы, костюмы и аксессуары.</p>
        </div>
        <nav className="site-footer__nav" aria-label="Навигация в подвале">
          {footerLinks.map(([href, label]) => (
            <a className="button button--secondary" key={href} href={href}>{label}</a>
          ))}
        </nav>
        <a className="button button--secondary site-footer__contacts" href="contacts.html">
          Контакты
        </a>
        <p className="site-footer__copyright">&copy; 2026 Vibeshop. Все права защищены.</p>
      </div>
    </footer>
  );
}
export function HomeIntro() {
  return (
    <>
      <section className="hero">
        <h1>Интернет-магазин Vibeshop</h1>
        <p>Каталог противогазов, костюмов и аксессуаров.</p>
        <a className="button button--primary" href="#popular">
          Перейти к товарам
        </a>
      </section>
      <section className="section" id="advantages">
        <h2 className="section__title">Преимущества магазина</h2>

        <ul className="advantages-list">
          <li className="advantages-list__item">Фильтры по категориям и цене.</li>
          <li className="advantages-list__item">Быстрый просмотр характеристик.</li>
          <li className="advantages-list__item">Сравнение товаров и избранное.</li>
          <li className="advantages-list__item">Расчёт стоимости доставки.</li>
        </ul>
      </section>
    </>
  );
}
export function Reviews() {
  return (
    <>
      <section className="section reviews" id="reviews" aria-labelledby="reviews-title">
        <h2 className="section__title" id="reviews-title">
          Отзывы о сайте
        </h2>
        <p className="reviews__note">Примеры отзывов о сайте.</p>

        <ul className="reviews__list">
          <li className="reviews__item">
            <figure className="review-card">
              <figcaption className="review-card__author">Анна</figcaption>
              <p className="review-card__rating">
                <span className="visually-hidden">Оценка: 5 из 5</span>
                <span aria-hidden="true">★★★★★</span>
              </p>
              <blockquote className="review-card__text">
                Понятное меню: легко найти каталог и посмотреть товары. Особенно удобно, что фильтры
                остаются рядом при прокрутке.
              </blockquote>
            </figure>
          </li>
          <li className="reviews__item">
            <figure className="review-card">
              <figcaption className="review-card__author">Иосиф</figcaption>
              <p className="review-card__rating">
                <span className="visually-hidden">Оценка: 3 из 5</span>
                <span aria-hidden="true">★★★☆☆</span>
              </p>
              <blockquote className="review-card__text">
                Карточки аккуратные, изображения хорошо видны. Цена и кнопка заказа сразу на виду —
                не приходится искать нужную информацию.
              </blockquote>
            </figure>
          </li>
          <li className="reviews__item">
            <figure className="review-card">
              <figcaption className="review-card__author">Владимир</figcaption>
              <p className="review-card__rating">
                <span className="visually-hidden">Оценка: 4 из 5</span>
                <span aria-hidden="true">★★★★☆</span>
              </p>
              <blockquote className="review-card__text">
                Форма заявки простая, ошибки в полях подсвечиваются. Хотелось бы видеть больше
                подробностей о каждом товаре.
              </blockquote>
            </figure>
          </li>
        </ul>
      </section>

    </>
  );
}
export function Contacts() {
  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <a className="breadcrumbs__link" href="index.html">
          Главная
        </a>
        <span className="breadcrumbs__current" aria-current="page">
          Контакты
        </span>
      </nav>

      <section className="section">
        <h1>Контакты</h1>

        <ul>
          <li>Телефон: +7 (900) 000-00-00</li>
          <li>E-mail: info@example.com</li>
          <li>
            Адрес: {originAddress} ({originName})
          </li>
        </ul>
      </section>

      <PickupMap showAddress={false} />

    </>
  );
}
export function Delivery() {
  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <a className="breadcrumbs__link" href="index.html">
          Главная
        </a>
        <span className="breadcrumbs__current" aria-current="page">
          Доставка и оплата
        </span>
      </nav>
      <section className="section">
        <h1>Доставка и оплата</h1>
        <p>На сайте можно оформить заявку и рассчитать ориентировочную стоимость доставки.</p>
        <div className="info-grid">
          <section className="info-card">
            <h2>Оформление заявки</h2>
            <p>
              Выберите товар и нажмите «Заказать». Укажите контактные данные и комментарий. После
              проверки полей появится сообщение об успехе.
            </p>
          </section>
          <section className="info-card">
            <h2>Доставка</h2>
            <p>
              Стоимость можно оценить в калькуляторе ниже. В заявке можно указать город и удобный
              способ получения.
            </p>
          </section>
          <section className="info-card">
            <h2>Оплата</h2>
            <p>
              При оформлении заявки можно выбрать оплату при получении или по QR-коду.
              Сайт не подтверждает оплату автоматически.
            </p>
          </section>
        </div>
        <p>
          <a className="button button--primary" href="catalog.html">
            Перейти в каталог
          </a>{' '}
          <a className="button button--secondary" href="contacts.html">
            Контакты
          </a>
        </p>
      </section>
      <DeliveryCalculator />
      <PickupMap />
    </>
  );
}
