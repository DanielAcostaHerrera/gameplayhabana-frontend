import gql from "graphql-tag";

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
