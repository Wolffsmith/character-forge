import type { Dispatch } from 'react'
import { rollAttrs } from '../rules/attrs'
import { attrsOf, type Action, type State, type Swap } from '../rules/wizard'
import { Button, ChoiceGrid, Field } from '@forge/ui'

type Props = { state: State; dispatch: Dispatch<Action> }

const swapOptions = [
  { id: 'none', label: 'No swap' },
  { id: 'str-dex', label: 'STR and DEX' },
  { id: 'str-wil', label: 'STR and WIL' },
  { id: 'dex-wil', label: 'DEX and WIL' },
]

export function AttributesStep({ state, dispatch }: Props) {
  const attrs = attrsOf(state)
  const selected = state.swap ? state.swap.join('-') : 'none'

  function chooseSwap([id]: string[]) {
    const pair = id === 'none' ? null : (id.split('-') as Swap)
    dispatch({ type: 'swap', swap: pair })
  }

  return (
    <div>
      <Button onClick={() => dispatch({ type: 'attrs', attrs: rollAttrs() })}>
        {attrs ? 'Roll again' : 'Roll attributes'}
      </Button>
      {attrs && (
        <>
          <dl className="mm-attrs">
            {(['str', 'dex', 'wil'] as const).map((key) => (
              <div className="mm-attr" key={key}>
                <dt>{key.toUpperCase()}</dt>
                <dd>{attrs[key]}</dd>
              </div>
            ))}
          </dl>
          <Field label="Swap two attributes" hint="Optional. Rolling again clears the swap.">
            <ChoiceGrid options={swapOptions} selected={[selected]} max={1} onChange={chooseSwap} />
          </Field>
        </>
      )}
    </div>
  )
}
