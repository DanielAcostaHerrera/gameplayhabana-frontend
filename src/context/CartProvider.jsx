import { useState, useEffect } from "react";
import { CartContext } from "./CartContext";

const STORAGE_KEY = "gameplay_habana_carrito";

function normalizeItem(item) {
  let tipo = "ps5";

  if (item.tipo === "accesorio") {
    tipo = "accesorio";
  } else if (item.tipo === "pc") {
    tipo = "pc";
  }

  return {
    id: item.Id ?? item.id,
    tipo,
    nombre: item.Titulo ?? item.Nombre ?? item.nombre ?? "Sin nombre",
    portada: item.Foto ?? item.Portada ?? item.portada ?? "",
    precio:
      tipo === "accesorio"
        ? String(item.Precio ?? item.precio ?? "")
        : "",
    anno:
      tipo === "ps5" || tipo === "pc"
        ? (item.AnnoAct ?? item.anno ?? null)
        : null,
  };
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const items = raw ? JSON.parse(raw) : [];

      return Array.isArray(items)
        ? items.map(normalizeItem).filter((item) => item.id != null)
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const isInCart = (id, tipo = "ps5") => {
    return cartItems.some(
      (item) =>
        String(item.id) === String(id) &&
        item.tipo === tipo
    );
  };

  const addToCart = (item) => {
    if (!item) return { status: "error" };

    const nuevo = normalizeItem(item);

    if (nuevo.id == null) {
      return { status: "error" };
    }

    if (isInCart(nuevo.id, nuevo.tipo)) {
      return { status: "duplicate" };
    }

    setCartItems((prev) => {
      const existe = prev.some(
        (actual) =>
          String(actual.id) === String(nuevo.id) &&
          actual.tipo === nuevo.tipo
      );

      return existe ? prev : [...prev, nuevo];
    });

    return { status: "added" };
  };

  const removeFromCart = (id, tipo = "ps5") => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            String(item.id) === String(id) &&
            item.tipo === tipo
          )
      )
    );
  };

  const updateCartItem = (id, nuevoItem, tipo = "ps5") => {
    setCartItems((prev) =>
      prev.map((item) =>
        String(item.id) === String(id) && item.tipo === tipo
          ? normalizeItem({ ...nuevoItem, id, tipo })
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateCartItem,
        clearCart,
        isInCart,
        cartCount: cartItems.length,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}