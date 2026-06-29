import { PageLayout } from "../components/PageLayout";

export function SobreMuseu() {
  return (
    <PageLayout title="Sobre o Museu" accentColor="#F8C8DC">
      <div className="max-w-3xl">
        <p className="text-2xl md:text-3xl leading-snug font-light mb-12">
          Inicialmente pensado como o "Museu Virtual das Pichações de Portas de
          Banheiro da UFRGS", o projeto passou por um amadurecimento conceitual.
        </p>

        <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
          <p>
            Percebeu-se que limitar o acervo aos banheiros e aos muros da
            universidade reduzia o potencial do projeto. Essas "mini pichações"
            operam como uma verdadeira subcultura urbana e estão espalhadas por
            toda a cidade.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-10">
            {[
              { lugar: "Instituto de Artes da UFRGS", desc: "Paredes históricas cobertas de intervenções e registros." },
              { lugar: "Bares da Cidade Baixa", desc: "O coração boêmio de Porto Alegre e suas superfícies falantes." },
              { lugar: "Espaço Urbano", desc: "Esquinas, muros e banheiros que viram páginas abertas." },
            ].map((item) => (
              <div key={item.lugar} className="border border-border p-5">
                <div className="w-6 h-1 bg-[#F06FA0] mb-3" />
                <h3 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wider">
                  {item.lugar}
                </h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-lg text-foreground">
            Assim, o escopo foi expandido para abraçar a cidade, transformando o
            projeto no{" "}
            <strong>Museu Virtual das Mini Pichações</strong>.
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
