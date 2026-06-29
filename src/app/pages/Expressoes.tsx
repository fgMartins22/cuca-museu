import { PageLayout } from "../components/PageLayout";

export function Expressoes() {
  return (
    <PageLayout title="Expressões do Cotidiano" accentColor="#F8A0B8">
      <div className="max-w-3xl">
        <p className="text-2xl md:text-3xl leading-snug font-light mb-12">
          Cada peça do acervo é uma janela para o interior de quem deixou sua
          marca — anônima, espontânea e irreversivelmente humana.
        </p>

        <div className="space-y-8">
          <div className="border-l-4 border-[#F8A0B8] pl-8">
            <p className="text-base leading-relaxed text-muted-foreground">
              Um desenho simples, sem assinatura ou contexto explícito, mas que
              evidencia a presença da criatividade no cotidiano (já que foi feito
              com corretivo). Assim como outras marcas registradas no acervo,
              essa imagem transforma uma superfície comum em um espaço de
              expressão pessoal.
            </p>
          </div>

          <div className="border-l-4 border-[#F06FA0] pl-8">
            <p className="text-base leading-relaxed text-muted-foreground">
              Essa intervenção combina ilustração e linguagem escrita para criar
              uma mensagem de humor. Encontrada em um banheiro, ela demonstra
              como esses espaços se tornam ambientes de comunicação espontânea,
              onde diferentes pessoas deixam registros de pensamentos, piadas e
              desenhos que dialogam entre si.
            </p>
          </div>

          <div className="bg-muted p-6 mt-4">
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">
              Nota curatorial
            </p>
            <p className="text-base text-foreground">
              O acervo completo de expressões está disponível na Exposição
              Virtual — cada peça registrada em campo, sem edição ou
              interpretação, exatamente como foi encontrada.
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
