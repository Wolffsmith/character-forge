import { ChoiceGrid, Field, type Choice } from '@forge/ui'
import { SPECIES, speciesById, speciesSpeed } from '../data/species'
import type { StepProps } from './props'

const options: Choice[] = SPECIES.map((s) => ({
  id: s.id,
  label: s.name,
  hint: `${s.sizes.join(' or ')} · ${s.speed} ft.`,
}))

export function SpeciesStep({ state, dispatch }: StepProps) {
  const species = state.speciesId ? speciesById(state.speciesId) : null

  return (
    <>
      <ChoiceGrid
        label="Species"
        options={options}
        selected={state.speciesId ? [state.speciesId] : []}
        max={1}
        onChange={([id]) => dispatch({ type: 'species', id })}
      />
      {species?.lineage && (
        <div className="dnd-subchoice">
          <Field label={species.lineage.label}>
            <ChoiceGrid
              options={species.lineage.options.map((name) => ({
                id: name,
                label: name,
                hint: speciesSpeed(species, name) !== species.speed ? `Speed ${speciesSpeed(species, name)} ft.` : undefined,
              }))}
              selected={state.lineage ? [state.lineage] : []}
              max={1}
              onChange={([value]) => dispatch({ type: 'lineage', value })}
            />
          </Field>
        </div>
      )}
      {species && species.sizes.length > 1 && (
        <div className="dnd-subchoice">
          <Field label="Size">
            <ChoiceGrid
              options={species.sizes.map((name) => ({ id: name, label: name }))}
              selected={state.size ? [state.size] : []}
              max={1}
              onChange={([value]) => dispatch({ type: 'size', value })}
            />
          </Field>
        </div>
      )}
    </>
  )
}
