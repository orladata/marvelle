import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'outline' | 'subtle' | 'inverse' | 'ghost'
type ButtonSize = 'default' | 'sm' | 'icon'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-foreground text-background hover:bg-primary-hover',
  outline:
    'border border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background',
  subtle:
    'border border-muted-foreground bg-transparent text-foreground hover:border-foreground',
  inverse:
    'border border-background bg-transparent text-background hover:bg-background hover:text-foreground',
  ghost: 'bg-transparent text-foreground hover:text-muted-foreground',
}

const sizeClasses: Record<ButtonSize, string> = {
  default: 'h-12 px-6 text-xs',
  sm: 'h-11 px-4 text-[11px]',
  icon: 'size-11',
}

export function buttonClasses({
  variant = 'primary',
  size = 'default',
  className,
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
} = {}): string {
  return cn(
    'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-none font-medium uppercase tracking-[0.08em] transition-colors duration-150 ease-editorial disabled:cursor-not-allowed disabled:opacity-40',
    variantClasses[variant],
    sizeClasses[size],
    className,
  )
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({
  variant = 'primary',
  size = 'default',
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...props}
    />
  )
}
