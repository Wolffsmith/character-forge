import { Field, NumberStepper } from '@forge/ui'
import { attributeShort } from '../data/attributes'
import { EXPERTISE_IDEAS } from '../data/origins'
import { pathById } from '../data/paths'
import { SKILL_GROUPS } from '../data/skills'
import { expertiseSlots } from '../rules/attributes'
import { RANK_MAX, SKILL_RANKS, rankTotal, skillModifier } from '../rules/skills'
import type { StepProps } from './props'

const IDEAS_ID = 'cosmere-expertise-ideas'

export function SkillsStep({ state, dispatch }: StepProps) {
  const pathSkill = state.path ? pathById(state.path).skill : null
  const total = rankTotal(state.ranks)
  const slots = expertiseSlots(state.attrs)

  return (
    <>
      <p className="cosmere-points" aria-live="polite">
        {SKILL_RANKS - total} of {SKILL_RANKS} ranks left. No skill above {RANK_MAX} ranks.
      </p>
      {SKILL_GROUPS.map((group) => (
        <section key={group.title}>
          <h3 className="cosmere-subhead">{group.title}</h3>
          {group.skills.map((skill) => {
            const ranks = state.ranks[skill.id] ?? 0
            const modifier = skillModifier(ranks, state.attrs[skill.attr])
            return (
              <div className="cosmere-skill" key={skill.id}>
                <NumberStepper
                  label={`${skill.name} (${attributeShort(skill.attr)})`}
                  value={ranks}
                  min={skill.id === pathSkill ? 1 : 0}
                  max={total >= SKILL_RANKS ? ranks : RANK_MAX}
                  onChange={(value) => dispatch({ type: 'rank', skill: skill.id, value })}
                />
                <span className="cosmere-modifier">
                  {modifier >= 0 ? `+${modifier}` : modifier}
                </span>
              </div>
            )
          })}
        </section>
      ))}

      <h3 className="cosmere-subhead">Expertises</h3>
      <p className="cosmere-note">From your cultures: {state.cultures.join(', ') || 'none yet'}.</p>
      {slots === 0 ? (
        <p className="cosmere-note">With Intellect 0 you have no extra expertises.</p>
      ) : (
        Array.from({ length: slots }, (_, i) => (
          <Field
            key={i}
            label={`Expertise ${i + 1}`}
            hint={i === 0 ? `Intellect ${slots} gives you ${slots} more. A weapon, armour, culture or trade.` : undefined}
          >
            <input
              list={IDEAS_ID}
              value={state.expertises[i] ?? ''}
              onChange={(e) => dispatch({ type: 'expertise', index: i, value: e.target.value })}
            />
          </Field>
        ))
      )}
      <datalist id={IDEAS_ID}>
        {EXPERTISE_IDEAS.map((idea) => (
          <option key={idea} value={idea} />
        ))}
      </datalist>
    </>
  )
}
