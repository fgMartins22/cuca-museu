import { PageLayout } from "../components/PageLayout";

const tipos = [
  {
    nome: "Escrititos",
    cor: "#F5C800",
    num: "01",
    desc: "Textos manuscritos, frases filosóficas, desabafos e reflexões do cotidiano. A palavra como único instrumento.",
  },
  {
    nome: "Ajuntados",
    cor: "#F06FA0",
    num: "02",
    desc: "Ilustrações combinadas com texto, onde a arte e a palavra se encontram para criar uma mensagem única.",
  },
  {
    nome: "Quebra-molas",
    cor: "#F07030",
    num: "03",
    desc: "Pixel art e grafismos digitalizados — manifestações da cultura gamer e da internet impressas na superfície urbana.",
  },
  {
    nome: "Desenhados",
    cor: "#A8D8A8",
    num: "04",
    desc: "Desenhos puros, ilustrações, rabiscos e arte visual sem texto. A imagem fala por si.",
  },
];

export function Tipologias() {
  return (
    <PageLayout
      title="Tipologias"
      accentColor="#A8D8A8"
      subtitle="Quatro categorias que organizam o acervo"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
        {tipos.map((t) => (
          <div key={t.nome} className="bg-background p-8 md:p-10">
            <div className="flex items-start gap-4 mb-6">
              <span className="text-xs font-mono text-muted-foreground mt-1">
                {t.num}
              </span>
              <div className="w-8 h-1 mt-2.5" style={{ backgroundColor: t.cor }} />
            </div>
            <h2
              className="text-4xl uppercase mb-4"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              "{t.nome}"
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {t.desc}
            </p>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
