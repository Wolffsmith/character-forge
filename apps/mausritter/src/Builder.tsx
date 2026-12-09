import { useReducer } from 'react'
import type { BuilderProps } from '@forge/contract'
import { Stepper, type Step } from '@forge/ui'
import './mausritter.css'
import { attrsError, backgroundError, detailsError, gearError } from './rules/checks'
import { initialState, reducer } from './state'
import { AttributesStep } from './steps/AttributesStep'
import { BackgroundStep } from './steps/BackgroundStep'
import { DetailsStep } from './steps/DetailsStep'
import { GearStep } from './steps/GearStep'
import { toCharacter } from './toCharacter'

export default function Builder({ onComplete, onCancel }: BuilderProps) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const props = { state, dispatch }

  const steps: Step[] = [
    { id: 'attributes', title: 'Attributes', error: attrsError(state), content: <AttributesStep {...props} /> },
    { id: 'background', title: 'Background', error: backgroundError(state), content: <BackgroundStep {...props} /> },
    { id: 'gear', title: 'Gear', error: gearError(state), content: <GearStep {...props} /> },
    { id: 'details', title: 'Details and name', error: detailsError(state), content: <DetailsStep {...props} /> },
  ]

  return (
    <Stepper
      steps={steps}
      onFinish={() => onComplete(toCharacter(state))}
      onCancel={onCancel}
      finishLabel="Create character"
    />
  )
}
