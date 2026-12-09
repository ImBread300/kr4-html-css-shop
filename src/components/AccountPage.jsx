import { useState } from 'react';
import { productHref } from '../products';
import { formatPrice } from '../productUtils';
import { useShop } from '../ShopState';

const dateFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeStyle: 'short' });

export default function AccountPage() {
  const { profile, orders, saveProfile } = useShop();
  const [message, setMessage] = useState('');

  function submitProfile(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    saveProfile({ name: data.get('name').trim(), email: data.get('email').trim() });
    setMessage('Профиль сохранён.');
  }

  return (
    <section className="section">
      <h1>Личный кабинет</h1>
      <p>Профиль и история заявок хранятся в этом браузере.</p>
      <div className="account-layout">
        <section className="info-card">
          <h2>Профиль</h2>
          <p>Имя и e-mail будут подставляться в форму заявки.</p>
          <form className="account-form" onSubmit={submitProfile} onChange={() => setMessage('')}>
            <label htmlFor="account-name">Имя</label>
            <input
              id="account-name"
              className="order-form__input"
              name="name"
              autoComplete="given-name"
              defaultValue={profile.name}
              maxLength={60}
            />
            <label htmlFor="account-email">E-mail</label>
            <input
              id="account-email"
              className="order-form__input"
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={profile.email}
              maxLength={254}
            />
            <button type="submit" className="button button--primary">
              Сохранить профиль
            </button>
            <p role="status">{message}</p>
          </form>
        </section>
        <section className="info-card">
          <h2>История заявок</h2>
          {orders.length === 0 ? (
            <p>
              Заявок пока нет. <a href="catalog.html">Перейти в каталог</a>
            </p>
          ) : (
            <ul className="account-orders">
              {orders.map((order) => (
                <li key={order.id}>
                  <h3>
                    Заявка от{' '}
                    <time dateTime={order.date}>{dateFormat.format(new Date(order.date))}</time>
                  </h3>
                  <ul>
                    {order.items.map((item) => (
                      <li key={item.id}>
                        <a href={productHref(item.id)}>{item.name}</a> × {item.quantity}
                      </li>
                    ))}
                  </ul>
                  {order.delivery && (
                    <p>
                      {order.delivery.method === 'pickup'
                        ? 'Самовывоз'
                        : `Доставка до точки ${order.delivery.destination.join(', ')} · ${formatPrice(order.delivery.price)}`}
                    </p>
                  )}
                  <p>
                    <strong>Итого: {formatPrice(order.total)}</strong>
                  </p>
                  {order.payment && (
                    <p>Способ оплаты: {order.payment === 'qr' ? 'QR-код' : 'при получении'}.</p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </section>
  );
}
