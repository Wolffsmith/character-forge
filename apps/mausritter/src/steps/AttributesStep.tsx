import { Button, ChoiceGrid, Field } from '@forge/ui'
import { rollAttrs } from '../rules/attrs'
import { attrsOf } from '../rules/extras'
import type { Swap } from '../state'
import type { StepProps } from './props'

const swapOptions = [
  { id: 'none', label: 'No swap' },
  { id: 'str-dex', label: 'STR and DEX' },
  { id: 'str-wil', label: 'STR and WIL' },
  { id: 'dex-wil', label: 'DEX and WIL' },
]

export function AttributesStep({ state, dispatch }: StepProps) {
  const attrs = attrsOf(state)
  const selected = state.swap ? state.swap.join('-') : 'none'

  function chooseSwap([id]: string[]) {
    const pair = id === 'none' ? null : (id.split('-') as Swap)
    dispatch({ type: 'swap', swap: pair })
  }

  return (
    <>
      <Button onClick={() => dispatch({ type: 'attrs', attrs: rollAttrs() })}>
        {attrs ? 'Roll again' : 'Roll attributes'}
      </Button>
      {attrs && (
        <>
          <dl className="mausritter-attrs">
            {(['str', 'dex', 'wil'] as const).map((key) => (
              <div className="mausritter-attr" key={key}>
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
    </>
  )
}
