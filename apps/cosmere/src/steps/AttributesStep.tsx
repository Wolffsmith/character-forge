import { NumberStepper } from '@forge/ui'
import { ATTRIBUTES } from '../data/attributes'
import { ATTRIBUTE_MAX, ATTRIBUTE_POINTS, attributePointsLeft, derive } from '../rules/attributes'
import { liftingKg, movementM, recoveryDie, sensesM } from '../rules/tables'
import type { StepProps } from './props'

function Readout({ items }: { items: [string, string | number][] }) {
  return (
    <dl className="cosmere-readout">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function AttributesStep({ state, dispatch }: StepProps) {
  const a = state.attrs
  const left = attributePointsLeft(a)
  const d = derive(a)

  return (
    <>
      <p className="cosmere-points" aria-live="polite">
        {left} of {ATTRIBUTE_POINTS} points left. No attribute above {ATTRIBUTE_MAX}.
      </p>
      {ATTRIBUTES.map((attr) => (
        <NumberStepper
          key={attr.id}
          label={attr.name}
          value={a[attr.id]}
          min={0}
          max={Math.min(ATTRIBUTE_MAX, a[attr.id] + Math.max(left, 0))}
          onChange={(value) => dispatch({ type: 'attribute', id: attr.id, value })}
        />
      ))}

      <h3 className="cosmere-subhead">From your attributes</h3>
      <Readout
        items={[
          ['Lifting capacity', `${liftingKg(a.str)} kg`],
          ['Movement rate', `${movementM(a.spd)} m`],
          ['Recovery die', recoveryDie(a.wil)],
          ['Senses range', `${sensesM(a.awa)} m`],
        ]}
      />
      <Readout
        items={[
          ['Health', d.health],
          ['Focus', d.focus],
          ['Physical defense', d.physical],
          ['Cognitive defense', d.cognitive],
          ['Spiritual defense', d.spiritual],
        ]}
      />
    </>
  )
}
