import clsx from 'clsx'
import type { ClassValue } from 'clsx'

export const classNames = (...inputs: ClassValue[]): string => clsx(...inputs)
