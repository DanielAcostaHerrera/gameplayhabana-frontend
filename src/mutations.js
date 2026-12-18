import gql from "graphql-tag";

// ==========================================
// JUEGOS PS5
// ==========================================

const JUEGO_FIELDS = `
  Id
  Nombre
  AnnoAct
  Portada
  Sinopsis
`;

export const CREAR_JUEGO = gql`
  mutation ($data: CrearPS5Input!) {
    crearJuegoPS5(data: $data) {
      ${JUEGO_FIELDS}
    }
  }
`;

export const ACTUALIZAR_JUEGO = gql`
  mutation ($data: ActualizarJuegoInput!) {
    actualizarJuegoPS5(data: $data) {
      ${JUEGO_FIELDS}
    }
  }
`;

export const ELIMINAR_JUEGO = gql`
  mutation ($Id: Int!) {
    eliminarJuegoPS5(Id: $Id)
  }
`;

// ==========================================
// ACCESORIOS
// ==========================================

const ACCESORIO_FIELDS = `
  Id
  Titulo
  Precio
  Foto
  Detalles
`;

export const CREAR_ACCESORIO = gql`
  mutation ($data: CrearAccesorioInput!) {
    crearAccesorio(data: $data) {
      ${ACCESORIO_FIELDS}
    }
  }
`;

export const ACTUALIZAR_ACCESORIO = gql`
  mutation ($data: ActualizarAccesorioInput!) {
    actualizarAccesorio(data: $data) {
      ${ACCESORIO_FIELDS}
    }
  }
`;

export const ELIMINAR_ACCESORIO = gql`
  mutation ($Id: Int!) {
    eliminarAccesorio(Id: $Id)
  }
`;
