export default function Bienvenida() {
  return (
    <section className="bienvenida-hero">
      <div className="bienvenida-hero-fondo" aria-hidden="true">
        <img src="/bienvenida-hero.png" alt="" />
      </div>

      <div className="bienvenida-hero-contenido">
        <div className="bienvenida-col-izq">
          <div className="bienvenida-hero-logo">
            <img src="/logo.png" alt="Gameplay Habana" />
            <span className="bienvenida-hero-tagline">
              LA TENDENCIA EN CUBA
            </span>
          </div>

          <h1 className="bienvenida-hero-titulo">
            ¡Bienvenidos a <span>GamePlay Habana!</span>
          </h1>

          <p className="bienvenida-hero-parrafo">
            Somos una tienda especializada en{" "}
            <strong>videojuegos, tecnología y entretenimiento digital</strong>,
            con más de <strong>15 años</strong> de experiencia en la industria.
          </p>

          <p className="bienvenida-hero-parrafo">
            Somos pioneros en ofrecer soluciones para los amantes de los
            videojuegos en Cuba, con un amplio catálogo de títulos para{" "}
            <strong>PC y consolas</strong>, desde los clásicos más recordados
            hasta los últimos estrenos.
          </p>

          <p className="bienvenida-hero-slogan">
            ¡Tu pasión, <span>nuestra misión!</span>
          </p>

          <div className="bienvenida-contacto">
            <div className="contacto-item">
              <span className="contacto-icono" aria-hidden="true">📍</span>
              <div>
                <span className="contacto-etiqueta">Nuestra Dirección:</span>
                <span className="contacto-valor">
                  Calle 76 entre 23 y 25, #2306
                  <br />
                  Apartamento 2, Playa Buena Vista
                </span>
              </div>
            </div>

            <div className="contacto-item">
              <span className="contacto-icono" aria-hidden="true">✉️</span>
              <div>
                <span className="contacto-etiqueta">Correo Electrónico:</span>
                <span className="contacto-valor">gameplayhabana@gmail.com</span>
              </div>
            </div>

            <div className="contacto-item">
              <span className="contacto-icono" aria-hidden="true">💬</span>
              <div>
                <span className="contacto-etiqueta">WhatsApp / Teléfono:</span>
                <span className="contacto-valor contacto-valor-grande">
                  +53 53158417
                </span>
              </div>
            </div>
          </div>

          <div className="bienvenida-sellos">
            <div className="sello">
              <span aria-hidden="true">🛡️</span>
              <span>Calidad Garantizada</span>
            </div>
            <div className="sello">
              <span aria-hidden="true">⚡</span>
              <span>Soporte Técnico</span>
            </div>
            <div className="sello">
              <span aria-hidden="true">🚀</span>
              <span>Actualizados al Momento</span>
            </div>
            <div className="sello">
              <span aria-hidden="true">🤝</span>
              <span>Los Mejores Servicios</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}