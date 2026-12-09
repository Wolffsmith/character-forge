import { useReducer } from 'react'
import type { BuilderProps } from '@forge/contract'
import { Stepper, type Step } from '@forge/ui'
import { attrsError, backgroundError, detailsError, gearError } from './rules/validate'
import { initialState, reduce } from './rules/wizard'
import { AttributesStep } from './steps/AttributesStep'
import { BackgroundStep } from './steps/BackgroundStep'
import { DetailsStep } from './steps/DetailsStep'
import { GearStep } from './steps/GearStep'
import { toCharacter } from './toCharacter'
import './mausritter.css'

export default function Builder({ onComplete, onCancel }: BuilderProps) {
  const [state, dispatch] = useReducer(reduce, initialState)

  const steps: Step[] = [
    {
      id: 'attributes',
      title: 'Attributes',
      error: attrsError(state),
      content: <AttributesStep state={state} dispatch={dispatch} />,
    },
    {
      id: 'background',
      title: 'Background',
      error: backgroundError(state),
      content: <BackgroundStep state={state} dispatch={dispatch} />,
    },
    {
      id: 'gear',
      title: 'Gear',
      error: gearError(state),
      content: <GearStep state={state} dispatch={dispatch} />,
    },
    {
      id: 'details',
      title: 'Details and name',
      error: detailsError(state),
      content: <DetailsStep state={state} dispatch={dispatch} />,
    },
  ]

  return <Stepper steps={steps} onCancel={onCancel} onFinish={() => onComplete(toCharacter(state))} />
}
