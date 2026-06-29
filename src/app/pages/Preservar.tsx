import { PageLayout } from "../components/PageLayout";

export function Preservar() {
  return (
    <PageLayout title="O que queremos preservar?" accentColor="#F5C800">
      <div className="max-w-3xl">
        <p className="text-2xl md:text-3xl leading-snug font-light mb-12">
          Mais do que registrar pichações, o Museu Virtual das Mini Pichações
          busca preservar fragmentos da memória urbana.
        </p>

        <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
          <p>
            Cada desenho, frase ou intervenção representa um momento, uma emoção
            ou uma forma de comunicação que pode desaparecer com o tempo.
          </p>

          <div className="border-l-4 border-[#F5C800] pl-8 my-8">
            <p className="text-lg text-foreground">
              Ao documentar essas manifestações, transformamos expressões
              efêmeras em um acervo digital acessível, valorizando a
              diversidade de vozes presentes no espaço público.
            </p>
          </div>

          <p>
            <strong>Mais do que reunir imagens</strong>, o museu propõe um
            espaço de reflexão sobre a relação entre arte, comunicação,
            ocupação do espaço público e preservação da memória coletiva.
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
