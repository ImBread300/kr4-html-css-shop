import { createContext, useContext } from 'react';
import useStoredState from './useStoredState';

const ShopContext = createContext(null);
const emptyComparison = [];
const emptyProfile = { name: '', email: '' };
const emptyOrders = [];
const emptyShop = {
  favorites: [],
  cart: {},
  comparison: emptyComparison,
  profile: emptyProfile,
  orders: emptyOrders,
};

export function ShopProvider({ children }) {
  const [
    { favorites, cart, comparison = emptyComparison, profile = emptyProfile, orders = emptyOrders },
    update,
  ] = useStoredState('shop-project:shopping', emptyShop);

  function toggleFavorite(id) {
    update((shop) => ({
      ...shop,
      favorites: shop.favorites.includes(id)
        ? shop.favorites.filter((favorite) => favorite !== id)
        : [...shop.favorites, id],
    }));
  }

  function changeQuantity(id, change) {
    update((shop) => {
      const cart = { ...shop.cart };
      const quantity = (cart[id] ?? 0) + change;
      if (quantity > 0) cart[id] = quantity;
      else delete cart[id];
      return { ...shop, cart };
    });
  }

  function toggleComparison(id) {
    update((shop) => {
      const selected = shop.comparison ?? emptyComparison;
      return {
        ...shop,
        comparison: selected.includes(id)
          ? selected.filter((item) => item !== id)
          : [...selected, id],
      };
    });
  }

  function removeFromCart(id) {
    update((shop) => {
      const cart = { ...shop.cart };
      delete cart[id];
      return { ...shop, cart };
    });
  }

  function saveProfile(profile) {
    update((shop) => ({ ...shop, profile }));
  }

  function recordOrder(selection) {
    const items = (selection.items ?? [{ product: selection, quantity: 1 }]).map(
      ({ product, quantity }) => ({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity,
      }),
    );
    const order = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      items,
      total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    };
    update((shop) => {
      const cart = { ...shop.cart };
      if (selection.items) {
        for (const { id, quantity } of items) {
          const remaining = (cart[id] ?? 0) - quantity;
          if (remaining > 0) cart[id] = remaining;
          else delete cart[id];
        }
      }
      return { ...shop, cart, orders: [order, ...(shop.orders ?? emptyOrders)] };
    });
  }

  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  return (
    <ShopContext.Provider
      value={{
        favorites,
        cart,
        cartCount,
        comparison,
        toggleComparison,
        toggleFavorite,
        changeQuantity,
        removeFromCart,
        profile,
        orders,
        saveProfile,
        recordOrder,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  return useContext(ShopContext);
}
