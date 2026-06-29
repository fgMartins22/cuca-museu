import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Navigation } from "../components/Navigation";
import img1 from "../../imports/1.jpg";

const sections = [
  { title: "Introdução", path: "/introducao", color: "#F5C800", num: "01" },
  { title: "Origem do Projeto", path: "/origem", color: "#F07030", num: "02" },
  { title: "Sobre o Museu", path: "/sobre", color: "#F8C8DC", num: "03" },
  { title: "Identidade", path: "/identidade", color: "#F06FA0", num: "04" },
  { title: "Conceito do Museu", path: "/conceito", color: "#FFB347", num: "05" },
  { title: "Tipologias", path: "/tipologias", color: "#A8D8A8", num: "06" },
  { title: "Expressões do Cotidiano", path: "/expressoes", color: "#F8A0B8", num: "07" },
  { title: "O que Preservar?", path: "/preservar", color: "#F5C800", num: "08" },
];

export function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col">
        {/* Cover image fills the screen */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src={img1}
            alt="O Museu Virtual das Mini Pichações"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-[#1A1A1A]/60" />
        </div>

        {/* Hero text */}
        <div className="relative flex-1 flex flex-col justify-end max-w-screen-xl mx-auto w-full px-6 md:px-12 pb-16 pt-28">
          <p className="text-white/60 text-xs uppercase tracking-[0.3em] mb-4">
            Cibermuseologia · Porto Alegre
          </p>
          <h1
            className="text-white text-5xl sm:text-7xl md:text-[7rem] xl:text-[9rem] leading-none uppercase mb-6"
            style={{ fontFamily: "'Anton', sans-serif", lineHeight: 0.9 }}
          >
            O Museu Virtual<br />
            das Mini<br />
            Pichações
          </h1>

          <Link
            to="/exposicao"
            className="inline-block self-start bg-[#F5C800] text-[#1A1A1A] text-sm uppercase tracking-widest font-bold px-8 py-4 hover:bg-[#FFD740] transition-colors"
          >
            Ver Exposição Virtual →
          </Link>
        </div>
      </section>

      {/* Section index */}
      <section className="bg-[#1A1A1A] py-16 px-6 md:px-12">
        <div className="max-w-screen-xl mx-auto">
          <p className="text-white/40 text-xs uppercase tracking-[0.3em] mb-8">
            Navegar pelo museu
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
            {sections.map((s) => (
              <Link
                key={s.path}
                to={s.path}
                className="group flex flex-col p-6 bg-[#1A1A1A] hover:bg-[#252525] transition-colors"
              >
                <span className="text-white/20 text-xs font-mono mb-4">
                  {s.num}
                </span>
                <div
                  className="w-8 h-1 mb-4 transition-all group-hover:w-12"
                  style={{ backgroundColor: s.color }}
                />
                <h2
                  className="text-white text-2xl uppercase leading-tight group-hover:text-[#F5C800] transition-colors"
                  style={{ fontFamily: "'Anton', sans-serif" }}
                >
                  {s.title}
                </h2>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] border-t border-white/10 px-6 md:px-12 py-8">
        <div className="max-w-screen-xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p
            className="text-white text-lg uppercase"
            style={{ fontFamily: "'Anton', sans-serif" }}
          >
            Mini Pichações
          </p>
          <p className="text-white/40 text-xs">
            Aimée P. Leonhardt & Brenda Felix · UFRGS
          </p>
        </div>
      </footer>
    </div>
  );
}
