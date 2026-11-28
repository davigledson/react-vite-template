import type { ButtonHTMLAttributes } from 'react'

import { buttonStyles } from '@/components/ui/button-styles'
import type { ButtonStyleOptions } from '@/components/ui/button-styles'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyleOptions

export function Button({ variant, size, className, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...rest} />
}
