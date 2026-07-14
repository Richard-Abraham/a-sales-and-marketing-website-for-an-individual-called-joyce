import { Zap, Shield, Rocket, Layers, Globe, Sparkles, type LucideIcon } from 'lucide-react';

const ICONS: Record<string, LucideIcon> = { zap: Zap, shield: Shield, rocket: Rocket, layers: Layers, globe: Globe, sparkles: Sparkles };
interface Item { icon?: string; title?: string; body?: string; }
interface FeatureCards3Props {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  items?: Item[];
  _editable?: boolean;
}

// Three bordered feature cards, each led by a gradient icon tile — clean and scannable.
export function FeatureCards3({ eyebrow, heading, subheading, items = [], _editable }: FeatureCards3Props) {
  const e = (f: string) => (_editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': f }) : {});
  return (
    <section className="bg-background py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal mx-auto max-w-2xl text-center">
          {eyebrow && <span className="eyebrow"><span {...e('props.eyebrow')}>{eyebrow}</span></span>}
          <h2 className="text-h2 mt-4 text-balance text-foreground" {...e('props.heading')}>{heading ?? 'Heading'}</h2>
          {subheading && <p className="text-lead mt-4 text-foreground/70" {...e('props.subheading')}>{subheading}</p>}
        </div>
        <div className="reveal-stagger mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" {...(_editable ? { 'data-edit-list': 'props.items' } : {})}>
          {items.map((it, i) => {
            const Icon = ICONS[it.icon ?? 'sparkles'] ?? Sparkles;
            return (
              <div key={i} className="hover-lift rounded-2xl border border-border bg-muted p-7" {...(_editable ? { 'data-edit-item': String(i) } : {})}>
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-primary to-primary-light text-primary-foreground shadow-glow"><Icon aria-hidden="true" className="size-6" /></span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">{it.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
