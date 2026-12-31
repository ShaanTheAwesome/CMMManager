import type { ButtonHTMLAttributes } from 'react'
import { BUTTON_CLASSES } from './buttonStyles'

// The primary button (for actions that do something on this page).
export function Button({
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={`${BUTTON_CLASSES} ${className}`} {...props} />
}
