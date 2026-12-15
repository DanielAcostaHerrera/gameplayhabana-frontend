export default function InfoNegocio() {
  return (
    <div className="info-negocio-wrapper">
      <header className="info-header">
        <h1 className="info-titulo">
          <span aria-hidden="true">🎮</span> GAMEPLAY HABANA
        </h1>
        <p className="info-subtitulo">
          La tendencia en Cuba <span aria-hidden="true">🇨🇺</span>
        </p>
      </header>

      <section className="info-bloque">
        <p className="info-parrafo">
          ¡Bienvenido a GamePlay Habana! Somos una tienda especializada en
          videojuegos, tecnología y entretenimiento digital, con más de 15 años
          de experiencia en la industria.
        </p>
        <p className="info-parrafo">
          Somos pioneros en ofrecer soluciones para los amantes de los
          videojuegos en Cuba, con un amplio catálogo de títulos para PC y
          consolas, desde los clásicos más recordados hasta los últimos
          estrenos.
        </p>
      </section>

      <section className="info-bloque">
        <h2 className="info-seccion-titulo">
          <span aria-hidden="true">🔥</span> ¿Qué encontrarás en GamePlay Habana?
        </h2>
        <ul className="info-lista">
          <li><span aria-hidden="true">🎮</span> Videojuegos para PC y todas las principales plataformas.</li>
          <li><span aria-hidden="true">🕹️</span> Juegos para PlayStation, Xbox, Nintendo y consolas retro.</li>
          <li><span aria-hidden="true">💻</span> Juegos PC-Crack y PC-Online.</li>
          <li><span aria-hidden="true">🚀</span> Últimos estrenos y actualizaciones.</li>
          <li><span aria-hidden="true">🛠️</span> Instalación de Windows y servicios técnicos.</li>
          <li><span aria-hidden="true">🎯</span> Accesorios y soluciones para gamers.</li>
        </ul>
      </section>

      <section className="info-bloque">
        <h2 className="info-seccion-titulo">¿Por qué elegirnos?</h2>
        <ul className="info-lista info-lista-check">
          <li>Más de 15 años de experiencia.</li>
          <li>Amplio catálogo de videojuegos.</li>
          <li>Estrenos y novedades constantemente.</li>
          <li>Calidad y garantía en nuestros servicios.</li>
          <li>Atención personalizada y soporte técnico.</li>
          <li>Respaldo energético para ofrecerte un mejor servicio.</li>
        </ul>
      </section>

      <section className="info-bloque info-bloque-contacto">
        <div className="info-contacto-item">
          <h2 className="info-seccion-titulo">
            <span aria-hidden="true">📍</span> Visítanos
          </h2>
          <p className="info-parrafo">
            Playa, La Habana, Cuba.<br />
            Calle 76 #2306 entre 23 y 25.
          </p>
        </div>

        <div className="info-contacto-item">
          <h2 className="info-seccion-titulo">
            <span aria-hidden="true">📲</span> Contacto
          </h2>
          <p className="info-parrafo">
            WhatsApp:{" "}
            <a
              className="info-whatsapp"
              href="https://wa.me/5353158417"
              target="_blank"
              rel="noopener noreferrer"
            >
              +53 53158417
            </a>
          </p>
        </div>
      </section>

      <footer className="info-footer">
        <p className="info-footer-marca">GAMEPLAY HABANA</p>
        <p className="info-footer-frase">
          Estrenos diarios… No mañana, no pasado… ¡Siempre!
        </p>
        <p className="info-footer-frase">
          <span aria-hidden="true">🎮</span> La tendencia en Cuba.
        </p>
      </footer>
    </div>
  );
}