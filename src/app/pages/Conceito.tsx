import { PageLayout } from "../components/PageLayout";

export function Conceito() {
  return (
    <PageLayout title="Conceito do Museu" accentColor="#FFB347">
      <div className="max-w-3xl">
        <p className="text-2xl md:text-3xl leading-snug font-light mb-12">
          O Museu Virtual das Mini Pichações nasce da ideia de preservar
          manifestações urbanas que, por sua natureza, são temporárias.
        </p>

        <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
          <p>
            Pichações em banheiros, bares, muros e espaços públicos registram
            frases, desenhos, protestos, declarações e marcas do cotidiano que
            frequentemente desaparecem com o tempo.
          </p>

          <div className="border-l-4 border-[#FFB347] pl-8 my-8">
            <p className="text-lg text-foreground">
              Nosso acervo é composto por fotografias autorais, produzidas pela
              equipe durante saídas de campo em diferentes pontos de Porto
              Alegre. Cada registro busca documentar essas expressões em seu
              contexto original, valorizando-as como parte da memória urbana e
              da identidade cultural da cidade.
            </p>
          </div>

          <p>
            Mais do que reunir imagens, o museu propõe um espaço de reflexão
            sobre a relação entre arte, comunicação, ocupação do espaço público
            e preservação da memória coletiva.
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
