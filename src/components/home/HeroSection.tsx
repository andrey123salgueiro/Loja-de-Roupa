import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../../config/store';
import { SafeImage } from '../SafeImage';

export function HeroSection() {
  const { hero } = STORE_CONFIG;

  return (
    <section className="relative w-full overflow-hidden bg-brand-ink">
      <div className="relative h-[78vh] max-h-[840px] min-h-[540px] w-full">
        <SafeImage
          src={hero.image.src}
          alt={hero.image.alt}
          loading="eager"
          objectPosition="50% 28%"
          className="h-full w-full object-cover"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20"
        />

        <div className="absolute inset-0 mx-auto flex max-w-[1440px] flex-col justify-end px-4 pb-12 sm:px-6 sm:pb-16 lg:px-10 lg:pb-20">
          <div className="max-w-2xl text-white">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-white/85">
              {hero.eyebrow}
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-balance text-white">
              {hero.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
              {hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to={hero.primaryCta.to}
                className="inline-flex items-center gap-2.5 bg-white px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-brand-ink whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-brand-beige focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>

              <Link
                to={hero.secondaryCta.to}
                className="inline-flex items-center justify-center border border-white/60 bg-black/25 px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white whitespace-nowrap shrink-0 backdrop-blur-[2px] transition-colors duration-200 hover:border-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
