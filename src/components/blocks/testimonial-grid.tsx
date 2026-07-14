import { Star, Quote } from 'lucide-react';

interface TestimonialItem {
  quote?: string;
  name?: string;
  role?: string;
  avatarSrc?: string;
}

interface TestimonialGridProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  items?: TestimonialItem[];
  /** Builder edit mode: wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// Testimonial grid: quote cards with a rating, avatar, name and role in a responsive layout.
export function TestimonialGrid({ eyebrow, heading, subheading, items = [], _editable }: TestimonialGridProps) {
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

        <div className="reveal-stagger mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" {...(_editable ? { 'data-edit-list': 'props.items' } : {})}>
          {items.map((item, i) => (
            <figure key={i} {...(_editable ? { 'data-edit-item': '' } : {})} className="hover-lift flex flex-col rounded-2xl border border-border bg-muted p-7 shadow-soft">
              <Quote aria-hidden="true" className="size-7 text-foreground/25" />
              <div className="mt-3 flex items-center gap-0.5 text-foreground">
                {[0, 1, 2, 3, 4].map((n) => <Star key={n} aria-hidden="true" className="size-4 fill-current" />)}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80" {...editable(`props.items.${i}.quote`)}>{item.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {item.avatarSrc ? (
                  <img src={item.avatarSrc} alt={item.name ?? ''} {...(_editable ? { 'data-edit-img': `props.items.${i}.avatarSrc` } : {})} className="size-11 rounded-full border border-border object-cover" />
                ) : (
                  <span className="size-11 rounded-full bg-gradient-to-br from-primary to-primary-light" />
                )}
                <div>
                  <p className="text-sm font-semibold text-foreground" {...editable(`props.items.${i}.name`)}>{item.name}</p>
                  {item.role && <p className="text-xs text-foreground/55" {...editable(`props.items.${i}.role`)}>{item.role}</p>}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
