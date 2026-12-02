import { useState } from 'react';
import useStoredState from '../useStoredState';

const emptyReviews = [];
const ratingFormat = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });
const reviewDate = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium' });

export default function ProductReviews({ product }) {
  const [reviews, updateReviews] = useStoredState(
    `shop-project:reviews:${product.id}`,
    emptyReviews,
  );
  const [message, setMessage] = useState('');
  const average = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;

  function submitReview(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const author = data.get('author').trim();
    const text = data.get('review').trim();
    const rating = Number(data.get('rating'));
    if (!author || !text || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      setMessage('Укажите имя, выберите оценку и напишите отзыв.');
      return;
    }
    const review = {
      id: crypto.randomUUID(),
      author,
      text,
      rating,
      date: new Date().toISOString(),
    };
    updateReviews((previous) => [review, ...previous]);
    form.reset();
    setMessage('Отзыв сохранён.');
  }

  return (
    <section className="product-reviews" aria-labelledby="product-reviews-title">
      <h2 id="product-reviews-title">Отзывы о товаре</h2>
      {reviews.length ? (
        <>
          <p>
            Средняя оценка: {ratingFormat.format(average)} из 5. Отзывов: {reviews.length}.
          </p>
          <ul className="product-reviews__list">
            {reviews.map((review) => (
              <li className="review-card" key={review.id}>
                <strong>{review.author}</strong>
                <p>
                  Оценка: {review.rating} из 5 ·{' '}
                  <time dateTime={review.date}>{reviewDate.format(new Date(review.date))}</time>
                </p>
                <p className="product-reviews__text">{review.text}</p>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p>Отзывов пока нет.</p>
      )}

      <h3>Оставить отзыв</h3>
      <p>Отзывы сохраняются в этом браузере.</p>
      <form className="product-reviews__form" onSubmit={submitReview}>
        <div className="product-reviews__field">
          <label htmlFor="review-author">Имя</label>
          <input
            id="review-author"
            className="order-form__input"
            name="author"
            maxLength={60}
            required
          />
        </div>
        <div className="product-reviews__field">
          <label htmlFor="review-rating">Оценка</label>
          <select
            id="review-rating"
            className="order-form__select"
            name="rating"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Выберите оценку
            </option>
            {[5, 4, 3, 2, 1].map((rating) => (
              <option key={rating} value={rating}>
                {rating} из 5
              </option>
            ))}
          </select>
        </div>
        <div className="product-reviews__field">
          <label htmlFor="review-text">Ваш отзыв</label>
          <textarea
            id="review-text"
            className="order-form__textarea"
            name="review"
            maxLength={1000}
            rows={4}
            required
          />
        </div>
        <button type="submit" className="button button--primary">
          Сохранить отзыв
        </button>
        <p role="status">{message}</p>
      </form>
    </section>
  );
}
