import { Link } from "react-router-dom";

const catalogos = [
  {
    id: "ps5",
    nombre: "PlayStation 5",
    detalle:
      "Explora el catálogo completo de juegos para PS5: portadas, año de lanzamiento y sinopsis de cada título.",
    to: "/ps5",
  },
];

export default function Bienvenida() {
  return (
    <section className="bienvenida">
      <div className="bienvenida-logo">
        <img src="/logo.png" alt="Gameplay Habana" />
      </div>

      <h1>Gameplay Habana</h1>

      <p className="bienvenida-texto">
        ¡Bienvenidos a GamePlay Habana! Somos una tienda especializada en
        videojuegos, tecnología y entretenimiento digital, con más de 15 años
        de experiencia en la industria.
      </p>

      <p className="bienvenida-texto">
        Somos pioneros en ofrecer soluciones para los amantes de los videojuegos
        en Cuba, con un amplio catálogo de títulos para PC y consolas, desde los
        clásicos más recordados hasta los últimos estrenos.
      </p>

      <div className="catalogos-entrada">
        {catalogos.map((catalogo) => (
          <Link key={catalogo.id} to={catalogo.to} className="catalogo-entrada">
            <span className="catalogo-entrada-consola">
              <span className="catalogo-entrada-icono" aria-hidden="true">
                🎮
              </span>
              {catalogo.nombre}
            </span>
            <span className="catalogo-entrada-detalle">{catalogo.detalle}</span>
            <span className="catalogo-entrada-accion">Entrar al catálogo →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

