import { useLayoutEffect, useRef, useState } from 'react';
import { formatPrice } from '../productUtils';
import { estimateDelivery, originAddress } from '../delivery';
import { DeliveryCalculator } from './DeliveryTools';
export default function OrderDialog({ product, profile, onClose, onSuccess }) {
  const dialogRef = useRef(null);
  const [invalid, setInvalid] = useState([]);
  const [method, setMethod] = useState('pickup');
  const [payment, setPayment] = useState('on-receipt');
  const [destination, setDestination] = useState(null);
  const [deliveryError, setDeliveryError] = useState(false);
  const subtotal = product.total ?? product.price;
  const shipping = method === 'pickup' ? 0 : destination && estimateDelivery(destination).price;
  useLayoutEffect(() => {
    dialogRef.current.showModal();
  }, []);
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setInvalid(
      Array.from(form.elements)
        .filter((el) => el.willValidate && !el.validity.valid)
        .map((el) => el.id),
    );
    if (!form.reportValidity()) return;
    if (shipping === null) {
      setDeliveryError(true);
      return;
    }
    onSuccess(
      { method, destination: method === 'courier' ? destination : null, price: shipping },
      payment,
    );
    dialogRef.current.close();
  }
  return (
    <dialog
      ref={dialogRef}
      onClose={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="order-dialog"
      id="order-dialog"
      aria-labelledby="order-dialog-title"
    >
      <div className="order-dialog__header">
        <h2 id="order-dialog-title">Оформление заявки</h2>
        <button
          className="button button--secondary order-dialog__close"
          type="button"
          aria-label="Закрыть окно заявки"
          onClick={() => dialogRef.current.close()}
        >
          ×
        </button>
      </div>

      <label className="order-form__label" htmlFor="order-delivery-method">
        Способ получения
      </label>
      <select
        id="order-delivery-method"
        className="order-form__select"
        value={method}
        onChange={(event) => {
          setMethod(event.target.value);
          setDestination(null);
          setDeliveryError(false);
        }}
      >
        <option value="pickup">Самовывоз</option>
        <option value="courier">Доставка по адресу</option>
      </select>
      {method === 'pickup' ? (
        <p>Самовывоз: {originAddress}.</p>
      ) : (
        <DeliveryCalculator onDestinationChange={setDestination} />
      )}
      {deliveryError && shipping === null && <p role="alert">Выберите точку доставки.</p>}

      <form
        onSubmit={submit}
        className="order-form"
        id="order-form"
        action="#"
        method="post"
        noValidate
      >
        {product.items ? (
          <div className="order-form__field order-form__field--wide">
            <p>
              <strong>Товары из корзины</strong>
            </p>
            <ul>
              {product.items.map(({ product: item, quantity }) => (
                <li key={item.id}>
                  {item.name} × {quantity}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="order-form__field order-form__field--wide">
            <label className="order-form__label" htmlFor="selected-product">
              Товар
            </label>
            <input
              className="order-form__input"
              id="selected-product"
              name="selected-product"
              value={product.name}
              type="text"
              readOnly
            />
          </div>
        )}

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-name">
            Имя
          </label>
          <input
            className="order-form__input"
            id="order-name"
            aria-invalid={invalid.includes('order-name') || undefined}
            name="name"
            defaultValue={profile.name}
            type="text"
            placeholder="Введите ваше имя"
            minLength="2"
            autoComplete="given-name"
            required
          />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-email">
            E-mail
          </label>
          <input
            className="order-form__input"
            id="order-email"
            aria-invalid={invalid.includes('order-email') || undefined}
            name="email"
            defaultValue={profile.email}
            type="email"
            placeholder="example@mail.ru"
            autoComplete="email"
            required
          />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-phone">
            Телефон
          </label>
          <input
            className="order-form__input"
            id="order-phone"
            aria-invalid={invalid.includes('order-phone') || undefined}
            aria-describedby="order-phone-hint"
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="+7 (900) 000-00-00"
            pattern={'^\\+7 \\(\\d{3}\\) \\d{3}-\\d{2}-\\d{2}$'}
            required
          />
          <small className="order-form__hint" id="order-phone-hint">
            Формат: +7 (900) 000-00-00
          </small>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-date">
            Дата связи
          </label>
          <input className="order-form__input" id="order-date" name="date" type="date" />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-topic">
            Тема заявки
          </label>
          <select
            className="order-form__select"
            id="order-topic"
            aria-invalid={invalid.includes('order-topic') || undefined}
            defaultValue="product"
            name="topic"
            required
          >
            <option value="">Выберите тему</option>
            <option value="product">Заказ товара</option>
            <option value="consultation">Консультация</option>
            <option value="delivery">Доставка</option>
          </select>
        </div>

        <div className="order-form__field order-form__field--wide">
          <label className="order-form__label" htmlFor="order-comment">
            Комментарий
          </label>
          <textarea
            className="order-form__textarea"
            id="order-comment"
            name="comment"
            rows="4"
            placeholder="Укажите дополнительную информацию"
          ></textarea>
        </div>

        <div className="order-form__field order-form__field--wide">
          <label className="order-form__label" htmlFor="order-payment">
            Способ оплаты
          </label>
          <select
            id="order-payment"
            className="order-form__select"
            value={payment}
            onChange={(event) => setPayment(event.target.value)}
          >
            <option value="on-receipt">При получении</option>
            <option value="qr">Сразу по QR-коду</option>
          </select>
          {payment === 'qr' && (
            <div className="order-payment__qr">
              <img
                src={`${import.meta.env.BASE_URL}qr-code.png`}
                width="192"
                height="192"
                alt="QR-код для оплаты заказа"
              />
              <p>
                Перед оплатой проверьте получателя и сумму. Сайт не подтверждает оплату
                автоматически.
              </p>
            </div>
          )}
        </div>

        <div className="order-form__field order-form__field--wide" aria-live="polite">
          <p>Товары: {formatPrice(subtotal)}</p>
          <p>Доставка: {shipping === null ? 'выберите точку' : formatPrice(shipping)}</p>
          <p>
            <strong>
              Итого: {shipping === null ? 'после выбора точки' : formatPrice(subtotal + shipping)}
            </strong>
          </p>
        </div>

        <div className="order-form__field order-form__field--checkbox">
          <label className="order-form__label">
            <input
              className="order-form__checkbox"
              id="order-agreement"
              aria-invalid={invalid.includes('order-agreement') || undefined}
              name="agreement"
              type="checkbox"
              required
            />
            Я согласен на обработку данных
          </label>
        </div>

        <div className="order-form__actions">
          <button
            className="button button--secondary"
            type="button"
            id="close-order-dialog"
            onClick={() => dialogRef.current.close()}
          >
            Закрыть
          </button>
          <button className="button button--primary" type="submit">
            Отправить заявку
          </button>
        </div>
      </form>
    </dialog>
  );
}
