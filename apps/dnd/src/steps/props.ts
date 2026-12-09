import type { Dispatch } from 'react'
import type { Action, State } from '../state'

export type StepProps = {
  state: State
  dispatch: Dispatch<Action>
}
