import { Link, useParams } from 'react-router-dom';
import { STORE_CONFIG } from '../config/store';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function PolicyPage() {
  const { slug } = useParams<{ slug: string }>();
  const policies = STORE_CONFIG.policies as Record<
    string,
    (typeof STORE_CONFIG.policies)[keyof typeof STORE_CONFIG.policies]
  >;
  const doc = slug ? policies[slug] : undefined;

  useDocumentTitle(
    doc ? doc.title : 'Documento institucional',
    doc?.summary
  );

  if (!doc) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-2xl font-semibold text-brand-ink">
          Documento institucional não encontrado
        </h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center bg-brand-ink px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-white"
        >
          Voltar ao início
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-brand-muted">
        {doc.updatedAt}
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-brand-ink">
        {doc.title}
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-brand-muted">{doc.summary}</p>

      <div className="mt-10 space-y-8 border-t border-black/10 pt-8">
        {doc.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-base font-semibold text-brand-ink">
              {section.heading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
