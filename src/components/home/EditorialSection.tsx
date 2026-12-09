import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../../config/store';
import { SafeImage } from '../SafeImage';

export function EditorialSection() {
  const { editorial } = STORE_CONFIG;

  return (
    <section className="bg-brand-beige">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="grid grid-cols-12 gap-4 lg:col-span-7">
            <div className="col-span-8 aspect-[3/4] overflow-hidden bg-brand-surface">
              <SafeImage
                src={editorial.primaryImage.src}
                alt={editorial.primaryImage.alt}
                objectPosition="50% 20%"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="col-span-4 flex flex-col justify-end">
              <div className="aspect-[3/4] w-full overflow-hidden bg-brand-surface">
                <SafeImage
                  src={editorial.secondaryImage.src}
                  alt={editorial.secondaryImage.alt}
                  objectPosition="50% 25%"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 text-[11px] leading-relaxed tracking-[0.08em] uppercase text-brand-ink/70">
                {editorial.caption}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5 lg:pl-4">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-brand-muted">
              {editorial.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-balance text-brand-ink sm:text-4xl">
              {editorial.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-brand-ink sm:text-lg">
              {editorial.body}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-brand-muted">
              {editorial.supportingBody}
            </p>
            <div className="mt-8">
              <Link
                to={editorial.ctaTo}
                className="inline-flex items-center gap-2.5 bg-brand-ink px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white whitespace-nowrap shrink-0 transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
              >
                <span>{editorial.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
