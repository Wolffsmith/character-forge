import type { SheetSection as SheetSectionData } from '@forge/contract'

export function SheetSection({ section }: { section: SheetSectionData }) {
  return (
    <section className="sheet-section">
      <h3 className="sheet-section-title">{section.title}</h3>
      <dl className="sheet-rows">
        {section.rows.map((row, index) => (
          <div className="sheet-row" key={`${row.label}-${index}`}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
