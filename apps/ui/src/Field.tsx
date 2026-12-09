import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from 'react'

type FieldProps = {
  label: string
  hint?: string
  children: ReactNode
}

const NATIVE_CONTROLS = ['input', 'select', 'textarea']

type ControlProps = { id?: string; 'aria-describedby'?: string }

function isNativeControl(node: ReactNode): node is ReactElement<ControlProps> {
  return isValidElement(node) && typeof node.type === 'string' && NATIVE_CONTROLS.includes(node.type)
}

// A single native control gets a real label; anything else (button groups and the like) is
// labelled as a group, so clicking the label text never activates the first button.
export function Field({ label, hint, children }: FieldProps) {
  const uid = useId()
  const hintId = `${uid}-hint`
  const hintText = hint ? (
    <p className="field-hint" id={hintId}>
      {hint}
    </p>
  ) : null

  if (isNativeControl(children)) {
    const controlId = children.props.id ?? uid
    return (
      <div className="field">
        <label className="field-label" htmlFor={controlId}>
          {label}
        </label>
        {hintText}
        {cloneElement(children, { id: controlId, ...(hint && { 'aria-describedby': hintId }) })}
      </div>
    )
  }

  return (
    <div className="field" role="group" aria-labelledby={`${uid}-label`} aria-describedby={hint ? hintId : undefined}>
      <span className="field-label" id={`${uid}-label`}>
        {label}
      </span>
      {hintText}
      {children}
    </div>
  )
}
