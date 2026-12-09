import { categories, productHref } from '../products';
import ProductSpecs from './ProductSpecs';
import imageDimensions from '../imageDimensions.json';
import { formatPrice, getProductStatus } from '../productUtils';
import { useShop } from '../ShopState';
import { flyToShopSection } from '../shopMotion';

const images = import.meta.glob('../../images/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
});

const responsiveImages = import.meta.glob('../../images/responsive/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export default function ProductCard({
  product: p,
  onOrder,
  detailed = false,
  heading = 3,
  inCatalog = false,
  titleId,
}) {
  const {
    favorites,
    cart,
    comparison,
    toggleFavorite,
    changeQuantity,
    toggleComparison,
    openQuickView,
  } = useShop();
  const favorite = favorites.includes(p.id);
  const compared = comparison.includes(p.id);
  const quantity = cart[p.id] ?? 0;
  const Heading = `h${heading}`;
  const status = getProductStatus(p);
  const badgeStyle = ['sale', 'markdown-medium', 'new'].includes(status);
  const imageName = p.image.split('/').pop().replace('.png', '');
  const { width, height } = imageDimensions[imageName];
  const variants = [240, 480, 960, width]
    .map((width) => {
      const url = responsiveImages[`../../images/responsive/${imageName}-${width}.webp`];
      return url ? `${url} ${width}w` : null;
    })
    .filter(Boolean);
  const srcSet = variants.join(', ');
  const sizes = detailed
    ? '(min-width: 1082px) 480px, (min-width: 768px) calc((100vw - 122px) / 2), (min-width: 546px) 480px, calc(100vw - 66px)'
    : inCatalog
      ? '(min-width: 1440px) 245px, (min-width: 1148px) 388px, (min-width: 1024px) calc((100vw - 372px) / 2), (min-width: 768px) calc((100vw - 108px) / 2), calc(100vw - 50px)'
      : '(min-width: 1148px) 333px, (min-width: 1024px) calc((100vw - 150px) / 3), (min-width: 768px) calc((100vw - 108px) / 2), calc(100vw - 50px)';
  return (
    <article
      className={`${p.modifiers}${detailed ? ' product-card--horizontal' : ' product-card--linked'}`}
    >
      <div className="product-card__media">
        <picture className="product-card__picture">
          <source srcSet={srcSet} sizes={sizes} type="image/webp" />
          <img
            className="product-card__image"
            src={images[`../../${p.image}`]}
            alt={p.imageAlt}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <button
          type="button"
          className="button product-card__favorite"
          aria-pressed={favorite}
          aria-label={`Избранное: ${p.name}`}
          onClick={(event) => {
            if (!favorite) flyToShopSection(event.currentTarget, 'favorites');
            toggleFavorite(p.id);
          }}
        >
          <span aria-hidden="true">{favorite ? '★' : '☆'}</span>
        </button>
        {p.badge && (
          <span
            className={`product-card__badge${badgeStyle ? ` product-card__badge--${status}` : ''}`}
          >
            {p.badge}
          </span>
        )}
      </div>
      <div className="product-card__content">
        <p className="product-card__category">{categories[p.category]}</p>
        <Heading className="product-card__title" id={titleId}>
          {detailed ? (
            p.name
          ) : (
            <a className="product-card__link" href={productHref(p.id)}>
              {p.name}
            </a>
          )}
        </Heading>
        <p className="product-card__description">{p.description}</p>
        {detailed && (
          <>
            <p>{p.detailsDescription}</p>
            <ProductSpecs product={p} />
            <p>Размер и состав комплекта уточняются при оформлении заявки.</p>
          </>
        )}
        {p.condition && <p className="product-card__condition">{p.condition}</p>}
        <p className="product-card__price">
          {p.oldPrice ? (
            <>
              <span className="product-card__old-price">
                Старая цена: <del>{formatPrice(p.oldPrice)}</del>
              </span>
              <span className="product-card__current-price">
                {status === 'sale' ? 'Цена со скидкой' : 'Цена с уценкой'}: {formatPrice(p.price)}
              </span>
            </>
          ) : (
            `Цена: ${formatPrice(p.price)}`
          )}
        </p>
        <div className="product-card__actions">
          {!detailed && (
            <button
              type="button"
              className="button button--secondary"
              onClick={() => openQuickView(p)}
            >
              Быстрый просмотр
            </button>
          )}
          <button
            type="button"
            className="button button--primary"
            onClick={(event) => {
              flyToShopSection(event.currentTarget, 'cart');
              changeQuantity(p.id, 1);
            }}
          >
            {quantity ? `В корзине: ${quantity}. Добавить ещё` : 'В корзину'}
          </button>
          <button
            type="button"
            className="button button--secondary"
            aria-pressed={compared}
            onClick={(event) => {
              if (!compared) flyToShopSection(event.currentTarget, 'compare');
              toggleComparison(p.id);
            }}
            aria-label={`Сравнить: ${p.name}`}
          >
            {compared ? 'В сравнении' : 'Сравнить'}
          </button>
          <button
            className="button button--secondary product-card__button"
            type="button"
            onClick={() => onOrder(p)}
          >
            Заказать
          </button>
        </div>
      </div>
    </article>
  );
}
