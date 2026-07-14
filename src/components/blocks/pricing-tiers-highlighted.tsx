import { Check } from 'lucide-react';

interface PricingTier {
  name?: string;
  price?: string;
  period?: string;
  description?: string;
  features?: string[];
  featured?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
}

interface PricingTiersProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  items?: PricingTier[];
  /** Builder edit mode: wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// Pricing tiers: three plans with a highlighted featured plan, feature checklists and a CTA each.
export function PricingTiersHighlighted({ eyebrow, heading, subheading, items = [], _editable }: PricingTiersProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  return (
    <section className="bg-background py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal-stagger mx-auto max-w-2xl text-center">
          {eyebrow && <span className="eyebrow" {...editable('props.eyebrow')}>{eyebrow}</span>}
          <h2 className="text-h2 text-gradient mt-5 text-balance" {...editable('props.heading')}>{heading ?? 'Heading'}</h2>
          {subheading && <p className="text-lead mt-4 text-foreground/70" {...editable('props.subheading')}>{subheading}</p>}
        </div>

        <div className="reveal-stagger mt-14 grid items-start gap-6 lg:grid-cols-3" {...(_editable ? { 'data-edit-list': 'props.items' } : {})}>
          {items.map((item, i) => (
            <div
              key={i}
              {...(_editable ? { 'data-edit-item': '' } : {})}
              className={`relative flex flex-col rounded-2xl border p-8 shadow-soft ${item.featured ? 'border-foreground bg-foreground text-background' : 'border-border bg-muted'}`}
            >
              {item.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-primary-light px-3 py-1 text-xs font-semibold text-primary-foreground">Most popular</span>
              )}
              <h3 className={`text-sm font-semibold uppercase tracking-wider ${item.featured ? 'text-background/70' : 'text-foreground/60'}`} {...editable(`props.items.${i}.name`)}>{item.name}</h3>
              <div className="mt-4 flex items-end gap-1">
                <span className="font-display text-4xl font-semibold tracking-tight" {...editable(`props.items.${i}.price`)}>{item.price}</span>
                {item.period && <span className={`pb-1 text-sm ${item.featured ? 'text-background/60' : 'text-foreground/55'}`} {...editable(`props.items.${i}.period`)}>{item.period}</span>}
              </div>
              {item.description && <p className={`mt-3 text-sm ${item.featured ? 'text-background/70' : 'text-foreground/65'}`} {...editable(`props.items.${i}.description`)}>{item.description}</p>}
              <ul className="mt-6 flex-1 space-y-3" {...(_editable ? { 'data-edit-list': `props.items.${i}.features` } : {})}>
                {(item.features ?? []).map((f, fi) => (
                  <li key={fi} {...(_editable ? { 'data-edit-item': '' } : {})} className="flex items-start gap-2.5 text-sm">
                    <Check aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${item.featured ? 'text-background' : 'text-foreground'}`} />
                    <span className={item.featured ? 'text-background/85' : 'text-foreground/80'} {...editable(`props.items.${i}.features.${fi}`)}>{f}</span>
                  </li>
                ))}
              </ul>
              {item.ctaLabel && (
                <a
                  href={item.ctaHref ?? '#'}
                  {...(_editable ? { 'data-edit-link': `props.items.${i}.ctaHref` } : {})}
                  className={`hover-lift mt-8 inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold ${item.featured ? 'bg-background text-foreground' : 'bg-gradient-to-r from-primary to-primary-light text-primary-foreground shadow-glow'}`}
                >
                  <span {...editable(`props.items.${i}.ctaLabel`)}>{item.ctaLabel}</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
