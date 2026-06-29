import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Introdução", path: "/introducao" },
  { label: "Origem do Projeto", path: "/origem" },
  { label: "Sobre o Museu", path: "/sobre" },
  { label: "Identidade", path: "/identidade" },
  { label: "Conceito", path: "/conceito" },
  { label: "Tipologias", path: "/tipologias" },
  { label: "Expressões", path: "/expressoes" },
  { label: "Preservar", path: "/preservar" },
];

export function Navigation() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1A1A1A]">
      <div className="max-w-screen-xl mx-auto px-6 h-14 flex items-center justify-between gap-8">
        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 text-white text-sm uppercase tracking-[0.2em] font-semibold hover:text-[#F5C800] transition-colors"
          style={{ fontFamily: "'Anton', sans-serif", letterSpacing: "0.15em" }}
        >
          Mini Pichações
        </Link>

        {/* Desktop links */}
        <div className="hidden xl:flex items-center gap-6 overflow-x-auto">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`shrink-0 text-[11px] uppercase tracking-widest transition-colors whitespace-nowrap ${
                location.pathname === link.path
                  ? "text-[#F5C800]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Exposição button — always visible */}
        <Link
          to="/exposicao"
          className={`hidden xl:inline-block shrink-0 text-[11px] uppercase tracking-widest px-4 py-2 transition-all font-bold ${
            location.pathname === "/exposicao"
              ? "bg-white text-[#1A1A1A]"
              : "bg-[#F5C800] text-[#1A1A1A] hover:bg-[#FFD740]"
          }`}
        >
          Exposição
        </Link>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="xl:hidden text-white p-1"
          aria-label="Menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="xl:hidden bg-[#1A1A1A] border-t border-white/10">
          <div className="max-w-screen-xl mx-auto px-6 py-4 flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={`text-sm uppercase tracking-widest py-1 border-b border-white/5 ${
                  location.pathname === link.path
                    ? "text-[#F5C800]"
                    : "text-white/70"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/exposicao"
              onClick={() => setOpen(false)}
              className="mt-2 inline-block text-sm uppercase tracking-widest px-4 py-2 bg-[#F5C800] text-[#1A1A1A] font-bold self-start"
            >
              Exposição Virtual
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
