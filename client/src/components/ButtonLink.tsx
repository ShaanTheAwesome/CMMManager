import type { ComponentProps } from 'react'
import { Link } from 'react-router'
import { BUTTON_CLASSES } from './buttonStyles'

// A link (to another page) styled like the primary button.
export function ButtonLink({ className = '', ...props }: ComponentProps<typeof Link>) {
  return <Link className={`${BUTTON_CLASSES} inline-block text-center ${className}`} {...props} />
}
