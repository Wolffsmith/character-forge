import { useReducer } from 'react'
import type { BuilderProps } from '@forge/contract'
import { Stepper, type Step } from '@forge/ui'
import './cosmere.css'
import {
  attributesError,
  kitError,
  originsError,
  pathError,
  skillsError,
  storyError,
  talentError,
} from './rules/checks'
import { initialState, reducer } from './state'
import { AttributesStep } from './steps/AttributesStep'
import { KitStep } from './steps/KitStep'
import { OriginsStep } from './steps/OriginsStep'
import { PathStep } from './steps/PathStep'
import { SkillsStep } from './steps/SkillsStep'
import { StoryStep } from './steps/StoryStep'
import { TalentStep } from './steps/TalentStep'
import { toCharacter } from './toCharacter'

export default function Builder({ onComplete, onCancel }: BuilderProps) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const props = { state, dispatch }

  const steps: Step[] = [
    { id: 'origins', title: 'Origins', error: originsError(state), content: <OriginsStep {...props} /> },
    { id: 'path', title: 'Path', error: pathError(state), content: <PathStep {...props} /> },
    {
      id: 'attributes',
      title: 'Attributes',
      error: attributesError(state),
      content: <AttributesStep {...props} />,
    },
    {
      id: 'skills',
      title: 'Skills and expertises',
      error: skillsError(state),
      content: <SkillsStep {...props} />,
    },
    { id: 'talent', title: 'Talent', error: talentError(state), content: <TalentStep {...props} /> },
    { id: 'kit', title: 'Kit', error: kitError(state), content: <KitStep {...props} /> },
    {
      id: 'story',
      title: 'Story and name',
      error: storyError(state),
      content: <StoryStep {...props} />,
    },
  ]

  return (
    <div className="cosmere">
      <Stepper
        steps={steps}
        onFinish={() => onComplete(toCharacter(state))}
        onCancel={onCancel}
        finishLabel="Create character"
      />
    </div>
  )
}
