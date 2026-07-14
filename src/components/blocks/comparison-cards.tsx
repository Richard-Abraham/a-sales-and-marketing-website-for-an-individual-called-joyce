import { Check, X } from 'lucide-react';

interface ComparisonColumn {
  name?: string;
  highlighted?: boolean;
}

interface ComparisonRow {
  feature?: string;
  values?: string[];
}

interface ComparisonCardsProps {
  heading?: string;
  columns?: ComparisonColumn[];
  rows?: ComparisonRow[];
  /** Builder edit mode (Plan 009): wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// Card-based plan comparison (one elevated card per column instead of a table) — reads better on
// mobile. Bold, Lovable-style — gradient heading, the highlighted plan glows. Plan-113 classes only.
function CellValue({ value }: { value?: string }) {
  if (value === undefined || value === '') return <span className="text-foreground/30">&mdash;</span>;
  const v = value.trim().toLowerCase();
  if (v === 'true' || v === 'yes' || v === '✓') return <Check aria-hidden="true" className="size-4 text-primary" />;
  if (v === 'false' || v === 'no' || v === '-') return <X aria-hidden="true" className="size-4 text-foreground/30" />;
  return <span className="text-sm font-medium text-foreground/80">{value}</span>;
}

export function ComparisonCards({ heading, columns = [], rows = [], _editable }: ComparisonCardsProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  // Empty fragment (not `null`) keeps this a real JSX.Element: the emitted CUSTOM_MAP is typed
  // `Record<string, (props: any) => JSX.Element>`, which a nullable return breaks under `next build`'s
  // type check.
  if (columns.length === 0 || rows.length === 0) return <></>;
  return (
    <section className="bg-background py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {heading && <h2 className="reveal text-h2 text-gradient mb-12 text-balance text-center" {...editable('props.heading')}>{heading}</h2>}
        <div className="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-3" {...(_editable ? { 'data-edit-list': 'props.columns' } : {})}>
          {columns.map((col, ci) => (
            <div
              key={ci}
              className={`hover-lift flex flex-col rounded-2xl border bg-background p-7 ${
                col.highlighted ? 'border-primary shadow-glow' : 'border-border shadow-soft'
              }`}
              {...(_editable ? { 'data-edit-item': '' } : {})}
            >
              <h3 className={`text-lg font-semibold ${col.highlighted ? 'text-primary' : 'text-foreground'}`}>{col.name}</h3>
              <ul className="mt-5 flex flex-col gap-3 text-sm text-foreground/70" {...(_editable ? { 'data-edit-list': 'props.rows' } : {})}>
                {rows.map((row, ri) => (
                  <li key={ri} className="flex items-center justify-between gap-3 border-b border-border pb-3 last:border-0 last:pb-0" {...(_editable ? { 'data-edit-item': '' } : {})}>
                    <span>{row.feature}</span>
                    <span className="shrink-0"><CellValue value={row.values?.[ci]} /></span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
