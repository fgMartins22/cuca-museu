import { Navigation } from "./Navigation";

interface PageLayoutProps {
  title: string;
  accentColor: string;
  textColor?: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function PageLayout({
  title,
  accentColor,
  textColor = "#1A1A1A",
  subtitle,
  children,
}: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Header band */}
      <header className="pt-14" style={{ backgroundColor: accentColor }}>
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-10 md:py-16">
          <p
            className="text-xs uppercase tracking-[0.3em] mb-3 opacity-60"
            style={{ color: textColor }}
          >
            Museu Virtual das Mini Pichações
          </p>
          <h1
            className="text-5xl sm:text-7xl md:text-8xl uppercase leading-none"
            style={{
              fontFamily: "'Anton', sans-serif",
              color: textColor,
              lineHeight: 0.95,
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className="mt-4 text-base md:text-lg max-w-xl opacity-70"
              style={{ color: textColor }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </header>

      {/* Content */}
      <main className="max-w-screen-xl mx-auto px-6 md:px-12 py-14 md:py-20">
        {children}
      </main>
    </div>
  );
}
