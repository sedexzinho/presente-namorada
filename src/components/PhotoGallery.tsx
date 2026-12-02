import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import photo2 from "@/assets/moment-1.jpg";
import photo3 from "@/assets/moment-2.jpg";
import photo4 from "@/assets/moment-3.jpg";
import photo5 from "@/assets/moment-4.jpg";
import photo6 from "@/assets/moment-5.jpg";
import photo7 from "@/assets/moment-6.jpg";
import photo8 from "@/assets/moment-7.jpg";
import photo9 from "@/assets/moment-8.jpg";
import photo10 from "@/assets/moment-9.jpg";
import photo11 from "@/assets/moment-10.jpg";
import photo12 from "@/assets/moment-11.jpg";
import photo13 from "@/assets/moment-12.jpg";
import photo14 from "@/assets/moment-15.jpg";
import photo18 from "@/assets/moment-20.jpg";
import photo15 from "@/assets/moment-17.jpg";
import photo16 from "@/assets/moment-18.jpg";
import photo17 from "@/assets/moment-19.jpg";
import photo19 from "@/assets/moment-21.jpg";
import photo20 from "@/assets/moment-22.jpg";


const photos = [
  { src: photo2, alt: "Nosso primeiro café", caption: "O começo de tudo, nosso primeiro encontro" },
  { src: photo3, alt: "Pés na areia", caption: "Nosso primeiro Natal juntos" },
  { src: photo4, alt: "Piquenique", caption: "Indo pra Suzano juntos" },
  { src: photo5, alt: "Virada do ano", caption: "Nosso Halloween juntos" },
  { src: photo6, alt: "Filme no sofá", caption: "Amei essa saidinha com meus sogros" },
  { src: photo7, alt: "Dia de chuva", caption: "Uma das minhas fotos favoritas, nossa primeira viagem pra praia juntos, amor" },
  { src: photo8, alt: "Aniversário de namoro", caption: "Nosso primeiro evento de carros juntos, amor" },
  { src: photo9, alt: "Viagem inesperada", caption: "Minha primeira vez em Tietê, amor" },
  { src: photo10, alt: "Cozinhando juntos", caption: "Aniversário de 14 anos da minha princesa" },
  { src: photo11, alt: "Dançando", caption: "Nossa primeira vez no cinema, amor, pra assistir Noiva Cadáver" },
  { src: photo12, alt: "Passeio de bicicleta", caption: "Lembro até hoje de como fiquei queimado depois" },
  { src: photo13, alt: "Carta especial", caption: "Nosso primeiro Ano Novo juntos, amor" },
  { src: photo14, alt: "Carta especial", caption: "Nossa última viagem, minha viagem favorita" },
  { src: photo15, alt: "Carta especial", caption: "Minha primeira vez em uma pista de verdade, ver onde Ayrton Senna correu" },
  { src: photo16, alt: "Carta especial", caption: "Eu só amo muito essa foto" },
  { src: photo17, alt: "Carta especial", caption: "Simplesmente linda, minha namorada" },
  { src: photo18, alt: "Carta especial", caption: "Indo sozinhos pra casa da minha madrinha" },
  { src: photo19, alt: "Carta especial", caption: "De novo a linda da minha namorada" },
  { src: photo20, alt: "Carta especial", caption: "Passeio no villa_lobos pertinho  do natal, todo mundo da minha familia" },

];

export const PhotoGallery = () => {
  const [index, setIndex] = useState(0);
  const current = photos[index];
  const move = (step: number) => setIndex(i => (i + step + photos.length) % photos.length);

  return (
    <section id="album" className="album-room">
      <div className="album-spread">
        <div className="album-copy">
          <p className="dedication">Nós ♡</p>
          <h2>Nosso álbum</h2>
          <div aria-live="polite" aria-atomic="true">
            <p className="album-caption">{current.caption}</p>
            <p className="album-count">Foto {index + 1} de {photos.length}</p>
          </div>
          <div className="album-controls">
            <button onClick={() => move(-1)} aria-label="Foto anterior"><ChevronLeft /></button>
            <button onClick={() => move(1)} aria-label="Próxima foto"><ChevronRight /></button>
          </div>
        </div>
        <figure className="album-print">
          <img key={current.src} src={current.src} alt={current.caption} loading="lazy" />
        </figure>
      </div>
      <div className="contact-sheet" aria-label="Escolher uma lembrança">
        {photos.map((photo, i) => (
          <button key={photo.src} aria-label={`Ver foto ${i + 1}: ${photo.caption}`} aria-pressed={i === index} onClick={() => setIndex(i)}>
            <img src={photo.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </section>
  );
};
