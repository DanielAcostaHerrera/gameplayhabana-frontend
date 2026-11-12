export const CATEGORIA_INMOBILIARIA = 0;
export const SUBCATEGORIAS_RENTA = [2, 3, 4];

export function muestraDisponible(categoria, subcategoria) {
  return (
    Number(categoria) === CATEGORIA_INMOBILIARIA &&
    SUBCATEGORIAS_RENTA.includes(Number(subcategoria))
  );
}

export function valorDisponible(categoria, subcategoria, actual) {
  if (!muestraDisponible(categoria, subcategoria)) return true;
  return Boolean(actual);
}
