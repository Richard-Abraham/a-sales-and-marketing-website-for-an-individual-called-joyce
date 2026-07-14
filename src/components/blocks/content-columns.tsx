interface ContentColumn {
  heading?: string;
  body?: string;
}

interface ContentColumnsProps {
  heading?: string;
  columns?: ContentColumn[];
  /** Builder edit mode (Plan 009): wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// Multi-column prose section. Bold, Lovable-style — gradient heading, carded columns, staggered
// reveal. A single column (Contact/legal pages) centers as readable prose instead of one lonely
// narrow card. Tokens + plan-113 foundation classes only (emit-safe).
export function ContentColumns({ heading, columns = [], _editable }: ContentColumnsProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  const single = columns.length === 1;
  return (
    <section className="bg-background py-14 sm:py-20 lg:py-28">
      <div className={`mx-auto px-6 ${single ? 'max-w-3xl' : 'max-w-7xl'}`}>
        {heading && <h2 className="reveal text-h2 text-gradient mb-12 text-balance text-center" {...editable('props.heading')}>{heading}</h2>}
        <div className={`reveal-stagger grid gap-6 ${single ? '' : 'sm:grid-cols-2 lg:grid-cols-3'}`} {...(_editable ? { 'data-edit-list': 'props.columns' } : {})}>
          {columns.map((col, i) => (
            <div key={i} {...(_editable ? { 'data-edit-item': '' } : {})} className="rounded-2xl border border-border bg-background p-6 shadow-soft">
              {col.heading && <h3 className="text-lg font-semibold text-foreground" {...editable(`props.columns.${i}.heading`)}>{col.heading}</h3>}
              {col.body && <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-foreground/70" {...editable(`props.columns.${i}.body`)}>{col.body}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
