import gql from "graphql-tag";

// ==========================================
// JUEGOS PS5
// ==========================================

export const GET_JUEGO = gql`
  query ($Id: Int!) {
    juegoPS5(Id: $Id) {
      Id
      Nombre
      AnnoAct
      Portada
      Sinopsis
    }
  }
`;

export const GET_JUEGOS = gql`
  query ($page: Int!, $limit: Int!, $nombre: String) {
    juegosPS5(page: $page, limit: $limit, nombre: $nombre) {
      juegos {
        Id
        Nombre
        Portada
      }
      total
    }
  }
`;

// ==========================================
// ACCESORIOS
// ==========================================

export const GET_ACCESORIO = gql`
  query ($Id: Int!) {
    accesorio(Id: $Id) {
      Id
      Titulo
      Precio
      Foto
      Detalles
    }
  }
`;

export const GET_ACCESORIOS = gql`
  query ($page: Int!, $limit: Int!, $titulo: String) {
    accesorios(page: $page, limit: $limit, titulo: $titulo) {
      accesorios {
        Id
        Titulo
        Precio
        Foto
        Detalles
      }
      total
    }
  }
`;
