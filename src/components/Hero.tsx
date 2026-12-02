import { FloatingPetals } from "./FloatingPetals";
import firstDate from "@/assets/moment-1.jpg";

export const Hero = () => (
  <section className="relative isolate overflow-hidden bg-gradient-romance">
    <FloatingPetals />
    <div className="relative mx-auto grid min-h-[88svh] max-w-6xl items-center gap-12 px-8 py-20 sm:px-14 md:grid-cols-2">
      <header className="text-center md:text-left">
        <p className="font-script text-3xl text-primary">Feliz aniversário</p>
        <h1 className="my-4 text-7xl italic leading-none text-gradient-gold lg:text-8xl">
          Eu + Você
        </h1>
        <p className="font-script text-4xl text-foreground">e seus 15 anos ♡</p>
        <a href="#album" className="mt-8 inline-block rounded-full border border-primary/50 px-6 py-3 text-sm text-foreground transition-colors hover:bg-primary/10">
          Abrir nosso álbum
        </a>
      </header>
      <figure className="relative mx-auto w-full max-w-sm rotate-2 bg-[#fff7ec] p-3 pb-5 shadow-2xl">
        <span aria-hidden="true" className="absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 -rotate-6 bg-[#dcc49d]/85" />
        <img src={firstDate} alt="Nós dois no nosso primeiro encontro" className="aspect-[4/5] w-full object-cover" />
        <figcaption className="mt-4 text-center font-script text-2xl text-[#522b3e]">O começo de tudo ♡</figcaption>
      </figure>
    </div>
  </section>
);
