import { useState, useEffect, useMemo } from "react";
import { CartContext } from "./CartContext";

const STORAGE_KEY = "gameplay_habana_carrito";

// ==========================================
// NORMALIZAR JUEGO PS5
// ==========================================

function normalizeGame(j) {
  const id = j.Id ?? j.id;
  const nombre = j.Nombre ?? j.nombre;
  const portada = j.Portada ?? j.portada;
  const anno = j.AnnoAct ?? j.anno;

  return {
    id,
    tipo: "ps5",
    nombre: nombre || "Sin nombre",
    portada: portada || "",
    anno: anno ?? null,
  };
}

// ==========================================
// CART PROVIDER
// ==========================================

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);

      const items = raw ? JSON.parse(raw) : [];

      return Array.isArray(items) ? items : [];
    } catch (error) {
      console.error("Error cargando carrito:", error);
      return [];
    }
  });

  // ==========================================
  // GUARDAR EN LOCALSTORAGE
  // ==========================================

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cartItems)
      );
    } catch (error) {
      console.error("Error guardando carrito:", error);
    }
  }, [cartItems]);

  // ==========================================
  // AGREGAR JUEGO
  // ==========================================

  const addToCart = (item) => {
    if (!item) {
      return { status: "error" };
    }

    const finalItem = normalizeGame(item);

    if (finalItem.id == null) {
      return { status: "error" };
    }

    const existe = cartItems.some(
      (g) =>
        String(g.id) === String(finalItem.id) &&
        g.tipo === finalItem.tipo
    );

    if (existe) {
      return { status: "duplicate" };
    }

    setCartItems((prev) => {
      const duplicado = prev.some(
        (g) =>
          String(g.id) === String(finalItem.id) &&
          g.tipo === finalItem.tipo
      );

      if (duplicado) return prev;

      return [...prev, finalItem];
    });

    return { status: "added" };
  };

  // ==========================================
  // ACTUALIZAR JUEGO
  // ==========================================

  const updateCartItem = (id, nuevoItem) => {
    setCartItems((prev) =>
      prev.map((item) =>
        String(item.id) === String(id)
          ? normalizeGame(nuevoItem)
          : item
      )
    );
  };

  // ==========================================
  // ELIMINAR JUEGO
  // ==========================================

  const removeFromCart = (id) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => String(item.id) !== String(id)
      )
    );
  };

  // ==========================================
  // VACIAR CARRITO
  // ==========================================

  const clearCart = () => {
    setCartItems([]);
  };

  // ==========================================
  // COMPROBAR SI EXISTE
  // ==========================================

  const isInCart = (id) => {
    return cartItems.some(
      (item) =>
        String(item.id) === String(id) &&
        item.tipo === "ps5"
    );
  };

  // ==========================================
  // TOTALES
  // ==========================================

  const totals = useMemo(() => {
    return {
      count: cartItems.length,
    };
  }, [cartItems]);

  // ==========================================
  // CONTEXTO
  // ==========================================

  const value = {
    cartItems,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    isInCart,
    cartCount: cartItems.length,
    totals,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}