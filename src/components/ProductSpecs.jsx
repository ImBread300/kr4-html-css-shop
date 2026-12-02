import { categories } from '../products';
import { formatPrice } from '../productUtils';

export default function ProductSpecs({ product }) {
  return (
    <div
      className="table-wrapper"
      role="region"
      aria-label={`Характеристики: ${product.name}`}
      tabIndex={0}
    >
      <table className="product-table">
        <caption>Характеристики товара</caption>
        <thead>
          <tr>
            <th scope="col">Параметр</th>
            <th scope="col">Значение</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Модель</th>
            <td>{product.name}</td>
          </tr>
          <tr>
            <th scope="row">Категория</th>
            <td>
              <a href={`${product.category}.html`}>{categories[product.category]}</a>
            </td>
          </tr>
          <tr>
            <th scope="row">Цена</th>
            <td>{formatPrice(product.price)}</td>
          </tr>
          <tr>
            <th scope="row">Размер и комплектация</th>
            <td>Уточняются при оформлении заявки</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
