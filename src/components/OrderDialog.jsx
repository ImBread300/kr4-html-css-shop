import { useLayoutEffect, useRef, useState } from 'react';
import { formatPrice } from '../productUtils';
export default function OrderDialog({ product, profile, onClose, onSuccess }) {
  const dialogRef = useRef(null);
  const [invalid, setInvalid] = useState([]);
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
    onSuccess();
    dialogRef.current.close();
  }
  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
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
            <p>Итого: {formatPrice(product.total)}</p>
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
