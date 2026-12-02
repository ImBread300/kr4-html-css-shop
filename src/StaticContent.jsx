import { useRef, useState } from 'react';
import { useShop } from './ShopState';

export function Header({ page, headerRef }) {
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
            ShopProject
          </a>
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
                  page === 'contacts.html'
                    ? 'site-nav__link site-nav__link--active'
                    : 'site-nav__link'
                }
                aria-current={page === 'contacts.html' ? 'page' : undefined}
                href="contacts.html"
              >
                Контакты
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
                  page === 'index.html#contacts'
                    ? 'site-nav__link site-nav__link--active'
                    : 'site-nav__link'
                }
                href="index.html#contacts"
              >
                Обратная связь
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
export function Footer() {
  return (
    <footer className="site-footer" id="contacts">
      <p>&copy; 2026 Учебный проект. Все права защищены.</p>
      <p>Дисциплина: Фронтенд и бэкенд разработка</p>
    </footer>
  );
}
export function HomeIntro() {
  return (
    <>
      <section className="hero">
        <h1>Учебный интернет-магазин</h1>
        <p>
          Это стартовая страница учебного frontend-проекта. В дальнейшем на её основе будет
          разработан многостраничный сайт интернет-магазина или каталога услуг.
        </p>
        <a className="button button--primary" href="#popular">
          Перейти к товарам
        </a>
      </section>
      <section className="section" id="advantages">
        <h2 className="section__title">Преимущества проекта</h2>

        <ul className="advantages-list">
          <li className="advantages-list__item">Понятная HTML-структура.</li>
          <li className="advantages-list__item">Семантические блоки страницы.</li>
          <li className="advantages-list__item">Подключение внешнего CSS-файла.</li>
          <li className="advantages-list__item">Подготовка к разработке многостраничного сайта.</li>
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
        <p className="reviews__note">Учебные примеры отзывов для демонстрации блока.</p>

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

      <aside className="aside-info">
        <h2 className="aside-info__title">Информация для студентов</h2>
        <p>
          На следующих практических занятиях этот проект будет расширяться: появятся формы,
          модальное окно, дополнительные страницы, БЭМ-структура и адаптивная версия сайта.
        </p>
      </aside>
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
        <p>Здесь размещается контактная информация учебного интернет-магазина.</p>

        <ul>
          <li>Телефон: +7 (900) 000-00-00</li>
          <li>E-mail: info@example.com</li>
          <li>Адрес: г. Москва, учебный проект</li>
        </ul>
      </section>

      <section className="section" id="feedback">
        <h2 className="section__title">Обратная связь</h2>
        <p>Для отправки заявки выберите товар на главной странице и нажмите «Заказать».</p>
        <a className="button button--primary" href="index.html#popular">
          Перейти к товарам
        </a>
      </section>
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
        <p>Это учебный магазин. Реальные продажи, доставка и приём платежей не осуществляются.</p>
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
              В форме можно выбрать тему «Доставка» и указать город и удобный способ получения в
              комментарии. Расчёт стоимости доставки пока не реализован.
            </p>
          </section>
          <section className="info-card">
            <h2>Оплата</h2>
            <p>
              Цены служат примером оформления каталога. Платёжная система не подключена, оплачивать
              заказ на сайте не нужно.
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
    </>
  );
}
