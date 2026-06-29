import { PageLayout } from "../components/PageLayout";

export function Identidade() {
  return (
    <PageLayout
      title="Identidade"
      accentColor="#F06FA0"
      subtitle="Missão · Visão · Valores"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-1 bg-[#F5C800]" />
            <h2
              className="text-2xl uppercase"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              Missão
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground">
            Atuar na salvaguarda digital e na difusão das "mini pichações",
            documentando os desabafos, o humor e a arte marginal das superfícies
            da cidade antes que sejam apagados, transformando o que é passageiro
            em memória coletiva e acessível.
          </p>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-1 bg-[#F07030]" />
            <h2
              className="text-2xl uppercase"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              Visão
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground">
            Ser o principal espaço digital de contra-memória urbana de Porto
            Alegre, consolidando as "mini pichações" como uma subcultura viva e
            um patrimônio legítimo. Queremos expandir nosso mapa para que cada
            beco, banheiro e parede de bar seja reconhecido como uma página
            aberta da história da cidade.
          </p>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-1 bg-[#F06FA0]" />
            <h2
              className="text-2xl uppercase"
              style={{ fontFamily: "'Anton', sans-serif" }}
            >
              Valores
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground">
            Acreditamos na rua como patrimônio vivo e na construção de um acervo
            colaborativo e feito por muitas mãos. Nosso compromisso é com a
            contra-memória, a resistência ao apagamento urbano e a valorização da
            autenticidade do cotidiano, transformando a efemeridade das calçadas,
            bares e banheiros em um registro digital protegido.
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
