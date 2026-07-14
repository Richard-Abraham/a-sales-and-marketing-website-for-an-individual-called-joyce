'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface Item { title?: string; body?: string; }
interface FeatureAccordionProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  items?: Item[];
  _editable?: boolean;
}

// Interactive feature accordion: expandable rows revealing detail one at a time.
export function FeatureAccordion({ eyebrow, heading, subheading, items = [], _editable }: FeatureAccordionProps) {
  const [open, setOpen] = useState(0);
  const e = (f: string) => (_editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': f }) : {});
  return (
    <section className="bg-background py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <div className="reveal text-center">
          {eyebrow && <span className="eyebrow"><span {...e('props.eyebrow')}>{eyebrow}</span></span>}
          <h2 className="text-h2 mt-4 text-balance text-foreground" {...e('props.heading')}>{heading ?? 'Heading'}</h2>
          {subheading && <p className="text-lead mt-4 text-foreground/70" {...e('props.subheading')}>{subheading}</p>}
        </div>
        <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-muted" {...(_editable ? { 'data-edit-list': 'props.items' } : {})}>
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={i} {...(_editable ? { 'data-edit-item': String(i) } : {})}>
                <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 p-5 text-left">
                  <span className="font-semibold text-foreground">{it.title}</span>
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">{isOpen ? <Minus aria-hidden="true" className="size-4" /> : <Plus aria-hidden="true" className="size-4" />}</span>
                </button>
                {isOpen && it.body && <p className="px-5 pb-5 text-sm leading-relaxed text-foreground/70">{it.body}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
