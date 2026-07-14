import { Check, Minus } from 'lucide-react';

interface CompareRow {
  label?: string;
  values?: string[];
}

interface ComparePlan {
  name?: string;
  featured?: boolean;
}

interface CompareTableProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  plans?: ComparePlan[];
  items?: CompareRow[];
  /** Builder edit mode: wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// Compare table: a feature-by-plan comparison grid; 'yes'/'no' render as check/dash, else text.
export function CompareTable({ eyebrow, heading, subheading, plans = [], items = [], _editable }: CompareTableProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  const cell = (v?: string) => {
    if (v === 'yes') return <Check aria-hidden="true" className="mx-auto size-5 text-foreground" />;
    if (v === 'no') return <Minus aria-hidden="true" className="mx-auto size-5 text-foreground/30" />;
    return <span className="text-sm text-foreground/80">{v}</span>;
  };
  return (
    <section className="bg-background py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal-stagger mx-auto max-w-2xl text-center">
          {eyebrow && <span className="eyebrow" {...editable('props.eyebrow')}>{eyebrow}</span>}
          <h2 className="text-h2 text-gradient mt-5 text-balance" {...editable('props.heading')}>{heading ?? 'Heading'}</h2>
          {subheading && <p className="text-lead mt-4 text-foreground/70" {...editable('props.subheading')}>{subheading}</p>}
        </div>

        <div className="reveal mt-12 overflow-x-auto rounded-2xl border border-border shadow-soft">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted" {...(_editable ? { 'data-edit-list': 'props.plans' } : {})}>
                <th className="p-5 text-sm font-semibold text-foreground">Features</th>
                {plans.map((p, i) => (
                  <th key={i} {...(_editable ? { 'data-edit-item': '' } : {})} className={`p-5 text-center text-sm font-semibold ${p.featured ? 'text-primary' : 'text-foreground'}`}>{p.name}</th>
                ))}
              </tr>
            </thead>
            <tbody {...(_editable ? { 'data-edit-list': 'props.items' } : {})}>
              {items.map((row, i) => (
                <tr key={i} {...(_editable ? { 'data-edit-item': '' } : {})} className="border-b border-border last:border-0">
                  <td className="p-5 text-sm font-medium text-foreground" {...editable(`props.items.${i}.label`)}>{row.label}</td>
                  {(row.values ?? []).map((v, vi) => (
                    <td key={vi} className="p-5 text-center">{cell(v)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
