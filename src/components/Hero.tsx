import firstDate from "@/assets/moment-1.jpg";

export const Hero = () => (
  <section className="keepsake-cover" id="inicio">
    <nav aria-label="Partes do presente" className="cover-nav">
      <a className="monogram" href="#inicio" aria-label="Início">E + V</a>
      <div><a href="#album">Álbum</a><a href="#historia">História</a><a href="#cartas">Cartas</a></div>
    </nav>
    <div className="cover-spread">
      <header>
        <p className="dedication">Feliz aniversário</p>
        <h1>Eu <i>+</i> Você</h1>
        <p className="cover-script">e seus 15 anos ♡</p>
        <a className="cover-button" href="#album">Abrir nosso álbum</a>
      </header>
      <figure className="portrait">
        <img src={firstDate} alt="Nós dois no nosso primeiro encontro" />
        <figcaption>O começo de tudo</figcaption>
      </figure>
    </div>
  </section>
);
