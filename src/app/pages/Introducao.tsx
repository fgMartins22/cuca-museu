import { PageLayout } from "../components/PageLayout";

export function Introducao() {
  return (
    <PageLayout title="Introdução" accentColor="#F5C800">
      <div className="max-w-3xl">
        <p className="text-2xl md:text-3xl leading-snug font-light text-foreground mb-12">
          O avanço das tecnologias digitais transformou profundamente a relação
          entre a sociedade, a memória e as instituições museológicas.
        </p>

        <div className="border-l-4 border-[#F5C800] pl-8 mb-10">
          <p className="text-lg leading-relaxed text-muted-foreground">
            A cibermuseologia emerge nesse cenário como um campo de possibilidades
            para a salvaguarda de patrimônios que, por sua natureza, são efêmeros,
            marginais ou intangíveis.
          </p>
        </div>

        <p className="text-base leading-relaxed text-muted-foreground">
          As "mini pichações" — escritos, desenhos e intervenções encontradas nas
          superfícies urbanas de Porto Alegre — são um exemplo preciso desse tipo
          de patrimônio: ao mesmo tempo acessíveis e invisíveis, cotidianas e
          expressivas, destinadas ao apagamento e à permanência na memória de quem
          as lê.
        </p>
      </div>
    </PageLayout>
  );
}
