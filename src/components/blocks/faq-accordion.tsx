import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question?: string;
  answer?: string;
}

interface FaqAccordionProps {
  heading?: string;
  items?: FaqItem[];
  /** Builder edit mode (Plan 009): wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// FAQ accordion using native <details> (no JS dependency). Bold, Lovable-style — gradient heading,
// carded rows with a rotating chevron, staggered reveal. Tokens + plan-113 foundation classes only.
export function FaqAccordion({ heading, items = [], _editable }: FaqAccordionProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  return (
    <section className="bg-background py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-6">
        {heading && <h2 className="reveal text-h2 text-gradient mb-10 text-balance text-center" {...editable('props.heading')}>{heading}</h2>}
        <div className="reveal-stagger space-y-3" {...(_editable ? { 'data-edit-list': 'props.items' } : {})}>
          {items.map((item, i) => (
            <details key={i} {...(_editable ? { 'data-edit-item': '' } : {})} className="group rounded-2xl border border-border bg-background px-6 py-4 shadow-soft">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-foreground">
                <span {...editable(`props.items.${i}.question`)}>{item.question}</span>
                <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-primary transition-transform group-open:rotate-180" />
              </summary>
              {item.answer && <p className="mt-3 text-sm leading-relaxed text-foreground/70" {...editable(`props.items.${i}.answer`)}>{item.answer}</p>}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
