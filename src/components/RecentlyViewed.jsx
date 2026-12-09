import { products } from '../products';
import { useShop } from '../ShopState';
import ProductCard from './ProductCard';

export default function RecentlyViewed({ onOrder, currentId }) {
  const { recentlyViewed } = useShop();
  const items = recentlyViewed
    .filter((id) => id !== currentId)
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  if (!items.length) return null;
  return (
    <section className="section recently-viewed" aria-labelledby="recently-viewed-title">
      <h2 id="recently-viewed-title">Недавно просмотренные товары</h2>
      <div className="products-grid">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} onOrder={onOrder} />
        ))}
      </div>
    </section>
  );
}
