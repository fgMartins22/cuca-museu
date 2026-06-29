import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Navigation } from "../components/Navigation";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

import foto1 from "../../imports/WhatsApp_Image_2026-06-28_at_19.13.51.jpeg";
import foto2 from "../../imports/WhatsApp_Image_2026-06-28_at_19.13.53__2_.jpeg";
import foto3 from "../../imports/WhatsApp_Image_2026-06-28_at_19.13.53__3_.jpeg";
import foto4 from "../../imports/WhatsApp_Image_2026-06-28_at_19.13.54__5_.jpeg";
import foto5 from "../../imports/WhatsApp_Image_2026-06-28_at_19.13.54.jpeg";
import foto6 from "../../imports/WhatsApp_Image_2026-06-28_at_19.13.55__3_.jpeg";
import foto7 from "../../imports/WhatsApp_Image_2026-06-28_at_19.13.45__1_.jpeg";
import foto8 from "../../imports/WhatsApp_Image_2026-06-28_at_19.13.46__1_.jpeg";
import foto9 from "../../imports/WhatsApp_Image_2026-06-28_at_19.13.46__2_.jpeg";
import foto10 from "../../imports/WhatsApp_Image_2026-06-28_at_19.13.51__4_.jpeg";

const pecas = [
  { src: foto1, alt: "Mini pichação — peça 001", numero: "001" },
  { src: foto2, alt: "Mini pichação — peça 002", numero: "002" },
  { src: foto3, alt: "Mini pichação — peça 003", numero: "003" },
  { src: foto4, alt: "Mini pichação — peça 004", numero: "004" },
  { src: foto5, alt: "Mini pichação — peça 005", numero: "005" },
  { src: foto6, alt: "Mini pichação — peça 006", numero: "006" },
  { src: foto7, alt: "Mini pichação — peça 007", numero: "007" },
  { src: foto8, alt: "Mini pichação — peça 008", numero: "008" },
  { src: foto9, alt: "Mini pichação — peça 009", numero: "009" },
  { src: foto10, alt: "Mini pichação — peça 010", numero: "010" },
];

export function ExposicaoVirtual() {
  const [aberta, setAberta] = useState<number | null>(null);

  const abrir = (i: number) => setAberta(i);
  const fechar = () => setAberta(null);
  const anterior = () =>
    setAberta((p) => (p !== null ? (p - 1 + pecas.length) % pecas.length : null));
  const proxima = () =>
    setAberta((p) => (p !== null ? (p + 1) % pecas.length : null));

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A1A1A" }}>
      <Navigation />

      {/* Header */}
      <header className="pt-14 border-b border-white/10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-12 md:py-16">
          <p className="text-white/40 text-xs uppercase tracking-[0.3em] mb-3">
            Museu Virtual das Mini Pichações
          </p>
          <h1
            className="text-5xl sm:text-7xl md:text-8xl uppercase text-white leading-none mb-6"
            style={{ fontFamily: "'Anton', sans-serif", lineHeight: 0.95 }}
          >
            Exposição<br />Virtual
          </h1>
          <p className="text-white/50 text-sm max-w-lg">
            Acervo fotográfico coletado em campo em Porto Alegre — registros sem
            edição, exatamente como encontrados. {pecas.length} peças em exibição.
          </p>
        </div>
      </header>

      {/* Gallery grid */}
      <main className="max-w-screen-xl mx-auto px-6 md:px-12 py-12">
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
          {pecas.map((peca, i) => (
            <button
              key={i}
              onClick={() => abrir(i)}
              className="break-inside-avoid w-full group relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#F5C800]"
              aria-label={`Ampliar peça ${peca.numero}`}
            >
              <ImageWithFallback
                src={peca.src}
                alt={peca.alt}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Label overlay on hover */}
              <div className="absolute inset-0 bg-[#1A1A1A]/0 group-hover:bg-[#1A1A1A]/40 transition-all duration-300 flex items-end">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white font-mono text-xs px-3 py-2">
                  Nº {peca.numero}
                </span>
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Lightbox */}
      {aberta !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0D0D0D]/95 flex items-center justify-center"
          onClick={fechar}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") anterior();
            if (e.key === "ArrowRight") proxima();
            if (e.key === "Escape") fechar();
          }}
          tabIndex={0}
          role="dialog"
          aria-modal="true"
        >
          {/* Image container */}
          <div
            className="relative max-w-4xl w-full mx-16"
            onClick={(e) => e.stopPropagation()}
          >
            <ImageWithFallback
              src={pecas[aberta].src}
              alt={pecas[aberta].alt}
              className="w-full max-h-[75vh] object-contain"
            />

            {/* Caption bar */}
            <div className="flex items-center justify-between mt-4 px-1">
              <span className="text-white/40 font-mono text-xs">
                Nº {pecas[aberta].numero}
              </span>
              <span className="text-white/40 font-mono text-xs">
                {aberta + 1} / {pecas.length}
              </span>
            </div>

            {/* Yellow accent line */}
            <div
              className="h-px bg-[#F5C800] mt-2"
              style={{ width: `${((aberta + 1) / pecas.length) * 100}%` }}
            />
          </div>

          {/* Prev button */}
          <button
            onClick={(e) => { e.stopPropagation(); anterior(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-3"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* Next button */}
          <button
            onClick={(e) => { e.stopPropagation(); proxima(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-3"
            aria-label="Próxima"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Close */}
          <button
            onClick={fechar}
            className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors p-2"
            aria-label="Fechar"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Thumbnails */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 max-w-sm overflow-x-auto px-2">
            {pecas.map((p, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setAberta(i); }}
                className={`shrink-0 w-10 h-10 overflow-hidden transition-all ${
                  i === aberta
                    ? "ring-2 ring-[#F5C800] opacity-100"
                    : "opacity-40 hover:opacity-70"
                }`}
                aria-label={`Ir para peça ${p.numero}`}
              >
                <ImageWithFallback
                  src={p.src}
                  alt={p.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
