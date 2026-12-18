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
// JUEGOS PC
// ==========================================

export const GET_JUEGO_PC = gql`
  query ($id: Int!) {
    juegoPC(id: $id) {
      Id
      Nombre
      AnnoAct
      Portada
      Requisitos
      Sinopsis
      Tamano
      TamanoFormateado
    }
  }
`;

export const GET_JUEGOS_PC = gql`
  query ($page: Int!, $limit: Int!, $nombre: String) {
    catalogoFiltradoPC(page: $page, limit: $limit, nombre: $nombre) {
      juegos {
        Id
        Nombre
        Portada
        AnnoAct
        Tamano
        TamanoFormateado
      }
      total
    }
  }
`;

export const GET_CATALOGO_PC = gql`
  query ($page: Int!, $limit: Int!) {
    catalogoPC(page: $page, limit: $limit) {
      juegos {
        Id
        Nombre
        Portada
        AnnoAct
        Tamano
        TamanoFormateado
      }
      total
    }
  }
`;

export const GET_ULTIMOS_ESTRENOS_PC = gql`
  query ($limit: Int!) {
    ultimosEstrenosPC(limit: $limit) {
      juegos {
        Id
        Nombre
        Portada
        AnnoAct
        Tamano
        TamanoFormateado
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