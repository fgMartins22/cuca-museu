import { PageLayout } from "../components/PageLayout";

export function OrigemProjeto() {
  return (
    <PageLayout
      title="Origem do Projeto"
      accentColor="#F07030"
      subtitle="Como tudo começou na UFRGS"
    >
      <div className="max-w-3xl">
        <p className="text-2xl md:text-3xl leading-snug font-light mb-12">
          A ideia nasceu de uma experiência cotidiana e despretensiosa no
          campus da Universidade Federal do Rio Grande do Sul.
        </p>

        <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
          <p>
            Ao observar e registrar os escritos, desabafos e tiradas humorísticas
            nas portas das cabines dos banheiros universitários, surgiu a percepção
            de que aquelas manifestações comunicavam algo profundo sobre a
            identidade e o cotidiano dos estudantes. O impulso inicial foi o de
            criar um "arquivo" para registrar aquela expressividade.
          </p>

          <div className="border-l-4 border-[#F07030] pl-8 my-8">
            <p className="text-lg text-foreground">
              No entanto, sob a ética da cibermuseologia e inspirando-se em
              iniciativas consolidadas como o Museu de Memes, a ideia evoluiu:
              não se tratava de um mero depósito de imagens, mas sim da urgência
              de um museu virtual.
            </p>
          </div>

          <p>
            O projeto passa a ser entendido como um ato político e cultural de
            preservação — um esforço para salvar do apagamento expressões que,
            embora marginais, constituem parte genuína da memória coletiva urbana.
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
