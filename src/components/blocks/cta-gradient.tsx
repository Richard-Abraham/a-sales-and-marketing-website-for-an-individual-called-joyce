import { ArrowRight } from 'lucide-react';

interface CtaGradientProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Builder edit mode: wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// CTA banner: a bold full-bleed gradient panel with headline and dual actions on white text.
export function CtaGradient({ eyebrow, heading, subheading, primaryLabel, primaryHref, secondaryLabel, secondaryHref, _editable }: CtaGradientProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-light px-8 py-16 text-center shadow-glow sm:px-16 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{ backgroundImage: 'radial-gradient(60% 60% at 80% 10%, rgba(255,255,255,0.5), transparent 60%)' }}
          />
          <div className="relative mx-auto max-w-2xl">
            {eyebrow && (
              <span className="inline-flex items-center rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground" {...editable('props.eyebrow')}>{eyebrow}</span>
            )}
            <h2 className="mt-5 text-balance font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-5xl" {...editable('props.heading')}>{heading ?? 'Heading'}</h2>
            {subheading && (
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/85" {...editable('props.subheading')}>{subheading}</p>
            )}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              {primaryLabel && (
                <a
                  href={primaryHref ?? '#'}
                  {...(_editable ? { 'data-edit-link': 'props.primaryHref' } : {})}
                  className="hover-lift inline-flex items-center gap-2 rounded-xl bg-primary-foreground px-7 py-3.5 text-sm font-semibold text-primary shadow-soft"
                >
                  <span {...editable('props.primaryLabel')}>{primaryLabel}</span>
                  <ArrowRight aria-hidden="true" className="size-4" />
                </a>
              )}
              {secondaryLabel && (
                <a
                  href={secondaryHref ?? '#'}
                  {...(_editable ? { 'data-edit-link': 'props.secondaryHref' } : {})}
                  className="hover-lift inline-flex items-center gap-2 rounded-xl border border-primary-foreground/40 px-6 py-3.5 text-sm font-semibold text-primary-foreground"
                >
                  <span {...editable('props.secondaryLabel')}>{secondaryLabel}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
