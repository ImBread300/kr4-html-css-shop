import { useLayoutEffect, useRef } from 'react';
import { productHref } from '../products';
import ProductCard from './ProductCard';

export default function ProductQuickView({ product, onClose, onOrder }) {
  const dialog = useRef(null);
  useLayoutEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="order-dialog quick-view"
      aria-labelledby="quick-view-title"
      onClose={onClose}
    >
      <div className="quick-view__toolbar">
        <a href={productHref(product.id)}>На страницу товара</a>
        <button
          type="button"
          className="button button--secondary"
          aria-label="Закрыть быстрый просмотр"
          onClick={() => dialog.current.close()}
        >
          ×
        </button>
      </div>
      <ProductCard
        product={product}
        detailed
        heading={2}
        titleId="quick-view-title"
        onOrder={(item) => {
          dialog.current.close();
          onOrder(item);
        }}
      />
    </dialog>
  );
}
