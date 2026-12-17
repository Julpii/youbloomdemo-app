// One button component so every button in the app looks and behaves the same.
// Variants use currentColor for borders and hover tints, so they work on both dark and paper surfaces.

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-control font-semibold ' +
  'transition-colors duration-150 ease-out-soft ' +
  'disabled:cursor-not-allowed disabled:opacity-50'

const variantStyles = {
  primary: 'bg-red text-paper hover:bg-red-hover active:bg-red-hover',
  secondary: 'border border-current/25 hover:border-current/50 hover:bg-current/10 active:bg-current/15',
  ghost: 'hover:bg-current/10 active:bg-current/15',
}

const sizeStyles = {
  md: 'min-h-11 px-4',
  lg: 'min-h-12 px-6',
}

export default function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  // Only real <button> elements need an explicit type (so they never submit a form by accident).
  const typeProps = Component === 'button' ? { type: props.type ?? 'button' } : {}

  return (
    <Component
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...typeProps}
      {...props}
    />
  )
}
