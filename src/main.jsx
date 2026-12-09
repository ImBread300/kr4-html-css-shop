import { createRoot } from 'react-dom/client';
import App from './App';
import { ShopProvider } from './ShopState';
import { categories, products } from './products';
import { initializeTheme } from './theme';
import {
  calculateDiscount,
  formatPrice,
  formatShortDescription,
  getProductStatus,
} from './productUtils';
import '../css/style.css';
import '../css/responsive.css';

initializeTheme();
createRoot(document.getElementById('root')).render(
  <ShopProvider>
    <App />
  </ShopProvider>,
);

if (import.meta.env.DEV) {
  console.table(
    products.map((product) => ({
      Товар: product.name,
      Цена: formatPrice(product.price),
      'Скидка, %': calculateDiscount(product.price, product.oldPrice),
      'Цена снижена': product.oldPrice > product.price,
      Статус: getProductStatus(product),
      Описание: formatShortDescription(product, categories[product.category]),
    })),
  );
}
