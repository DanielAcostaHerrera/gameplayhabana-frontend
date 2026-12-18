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
// JUEGOS PC
// ==========================================

const JUEGO_PC_FIELDS = `
  Id
  Nombre
  AnnoAct
  Portada
  Requisitos
  Sinopsis
  Tamano
  TamanoFormateado
`;

export const CREAR_JUEGO_PC = gql`
  mutation ($data: CrearPCInput!) {
    crearJuegoPC(data: $data) {
      ${JUEGO_PC_FIELDS}
    }
  }
`;

export const ACTUALIZAR_JUEGO_PC = gql`
  mutation ($data: ActualizarPCInput!) {
    actualizarJuegoPC(data: $data) {
      ${JUEGO_PC_FIELDS}
    }
  }
`;

export const ELIMINAR_JUEGO_PC = gql`
  mutation ($id: Int!) {
    eliminarJuegoPC(id: $id)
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