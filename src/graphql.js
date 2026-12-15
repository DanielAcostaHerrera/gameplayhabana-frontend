import gql from "graphql-tag";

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
