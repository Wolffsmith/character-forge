import { useReducer } from 'react'
import { nameError, type BuilderProps } from '@forge/contract'
import { Stepper, type Step } from '@forge/ui'
import './dnd.css'
import { backgroundError, classError, scoresError, skillsError, speciesError } from './rules/validate'
import { initialState, reduce } from './state'
import { BackgroundStep } from './steps/BackgroundStep'
import { ClassStep } from './steps/ClassStep'
import { NameStep } from './steps/NameStep'
import { ScoresStep } from './steps/ScoresStep'
import { SkillsStep } from './steps/SkillsStep'
import { SpeciesStep } from './steps/SpeciesStep'
import { toCharacter } from './toCharacter'

export default function Builder({ onComplete, onCancel }: BuilderProps) {
  const [state, dispatch] = useReducer(reduce, undefined, initialState)
  const props = { state, dispatch }

  const steps: Step[] = [
    { id: 'class', title: 'Class', error: classError(state), content: <ClassStep {...props} /> },
    { id: 'background', title: 'Background', error: backgroundError(state), content: <BackgroundStep {...props} /> },
    { id: 'species', title: 'Species', error: speciesError(state), content: <SpeciesStep {...props} /> },
    { id: 'scores', title: 'Ability scores', error: scoresError(state), content: <ScoresStep {...props} /> },
    { id: 'skills', title: 'Skills', error: skillsError(state), content: <SkillsStep {...props} /> },
    { id: 'name', title: 'Name and summary', error: nameError(state.name), content: <NameStep {...props} /> },
  ]

  return (
    <div className="dnd-builder">
      <Stepper
        steps={steps}
        onFinish={() => onComplete(toCharacter(state))}
        onCancel={onCancel}
        finishLabel="Create character"
      />
    </div>
  )
}
