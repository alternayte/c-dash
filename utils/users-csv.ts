import type { User } from '../interfaces'

const escapeCsvValue = (value: string | number): string => {
  const text = String(value)
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`
  }
  return text
}

export const usersToCsv = (users: User[]): string => {
  const rows = users.map(
    (user) => `${escapeCsvValue(user.id)},${escapeCsvValue(user.name)}`
  )
  return ['id,name', ...rows].join('\n')
}
