import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  const { about, editorial } = STORE_CONFIG;
  useDocumentTitle('Sobre a marca', about.lead);

  return (
    <div className="bg-brand-bg">
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-brand-muted">
              {about.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-balance text-brand-ink sm:text-5xl">
              {about.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-brand-ink">
              {about.lead}
            </p>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-brand-muted sm:text-base">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/produtos"
                className="inline-flex items-center gap-2 bg-brand-ink px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-black"
              >
                <span>Explorar coleção</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/contato"
                className="inline-flex items-center justify-center border border-black/20 px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-brand-ink transition-colors hover:border-brand-ink"
              >
                Falar com atendimento
              </Link>
            </div>
          </div>

          <div className="aspect-[4/5] w-full overflow-hidden bg-brand-surface lg:col-span-6">
            <SafeImage
              src={editorial.primaryImage.src}
              alt={editorial.primaryImage.alt}
              objectPosition="50% 20%"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 bg-brand-beige">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-brand-muted">
            PRINCÍPIOS
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-brand-ink sm:text-3xl">
            Construção e curadoria
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {about.pillars.map((pillar) => (
              <div key={pillar.title} className="border-t border-black/15 pt-5">
                <h3 className="font-display text-base font-semibold text-brand-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
