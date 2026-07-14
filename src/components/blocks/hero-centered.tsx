import { ArrowRight } from 'lucide-react';

interface HeroCenteredProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  primaryLabel?: string;
  primaryHref?: string;
  align?: 'left' | 'center' | 'right';
  /** Builder edit mode (Plan 009): wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// Centered hero. Bold, Lovable-style — gradient headline, vibrant gradient CTA with a glow, a
// surface glow behind, staggered scroll reveal. Tokens + plan-113 foundation classes only
// (emit-safe; no ui primitives, no motion lib).
export function HeroCentered({ eyebrow, heading, subheading, primaryLabel, primaryHref, align = 'center', _editable }: HeroCenteredProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  const alignClass = align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left';
  return (
    <section className="surface-glow bg-background py-20 sm:py-28 lg:py-36">
      <div className={`reveal-stagger mx-auto max-w-3xl px-6 ${alignClass}`}>
        {eyebrow && <span className="eyebrow" {...editable('props.eyebrow')}>{eyebrow}</span>}
        <h1 className="text-display text-balance">
          <span className="text-gradient" {...editable('props.heading')}>{heading ?? 'Heading'}</span>
        </h1>
        {subheading && <p className="text-lead mx-auto mt-6 max-w-2xl text-foreground/70" {...editable('props.subheading')}>{subheading}</p>}
        {primaryLabel && (
          <div className="mt-9 flex justify-center">
            <a
              href={primaryHref ?? '#'}
              {...(_editable ? { 'data-edit-link': 'props.primaryHref' } : {})}
              className="hover-lift inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary-light px-7 py-3.5 text-sm font-semibold text-white shadow-glow"
            >
              <span {...editable('props.primaryLabel')}>{primaryLabel}</span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
