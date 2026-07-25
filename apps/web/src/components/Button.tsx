import type { ButtonHTMLAttributes } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'danger'
}

export function Button({
  className = '',
  variant = 'primary',
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'bg-zinc-950 text-white hover:bg-zinc-800',
    secondary: 'border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  }

  return (
    <button
      className={`rounded-md px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
