import { useId } from 'react'
import type {
  FormFieldProps,
  FormLabelProps,
  FormSelectProps,
  FormTextareaProps,
} from '#/types/form.type'
import { cn } from '#/utils/cn'

const fieldFrame =
  'w-full flex border border-border bg-surface rounded-control transition-colors duration-(--duration-fast) focus-within:border-primary'

export function FormField({
  name,
  label,
  type = 'text',
  value,
  classname,
  placeholder,
  inputClassName,
  onChange,
  extra,
  required,
}: FormFieldProps) {
  const id = useId()

  return (
    <div className={cn('w-full flex flex-col gap-1.5', classname)}>
      {label && <FormLabel htmlFor={id} required={required} label={label} />}
      <div className={cn(fieldFrame, 'h-10 items-center', inputClassName)}>
        <input
          id={id}
          name={name}
          value={value}
          className="h-full min-w-0 flex-1 bg-transparent px-4 outline-none"
          onChange={onChange}
          placeholder={placeholder}
          aria-required={required}
          type={type}
        />
        {extra && (
          <div className="shrink-0 flex items-center pr-3">{extra}</div>
        )}
      </div>
    </div>
  )
}

export function FormTextarea({
  label,
  name,
  value,
  classname,
  inputClassName,
  placeholder,
  onChange,
  extra,
  required,
}: FormTextareaProps) {
  const id = useId()

  return (
    <div className={cn('w-full flex flex-col gap-1.5', classname)}>
      {label && <FormLabel htmlFor={id} required={required} label={label} />}
      <div className={cn(fieldFrame, 'h-full py-2 noscroll', inputClassName)}>
        <textarea
          id={id}
          name={name}
          value={value}
          className="min-h-16 field-sizing-content min-w-0 flex-1 bg-transparent px-4 outline-none noscroll resize-none"
          onChange={onChange}
          placeholder={placeholder}
          rows={1}
          aria-required={required}
        />
        {extra && (
          <div className="shrink-0 self-start pr-3 pt-0.5">{extra}</div>
        )}
      </div>
    </div>
  )
}

export function FormSelect({
  label,
  name,
  options,
  value,
  classname,
  onChange,
}: FormSelectProps) {
  const id = useId()

  return (
    <div className={cn('flex flex-col gap-1.5', classname)}>
      <FormLabel htmlFor={id} label={label} />
      <select
        id={id}
        name={name}
        value={value}
        className={cn(
          fieldFrame,
          'h-10 px-4 outline-none focus:border-primary',
        )}
        onChange={onChange}
      >
        <option value="">Select...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}

function FormLabel({ label, required = true, htmlFor }: FormLabelProps) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-medium flex items-center">
      {label}
      {required && <span className="text-danger">*</span>}
    </label>
  )
}
