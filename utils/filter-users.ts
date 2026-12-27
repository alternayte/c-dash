import type { User } from '../interfaces'

export const filterUsersByName = (users: User[], filter: string): User[] => {
  const needle = filter.trim().toLowerCase()
  if (needle === '') {
    return users
  }
  return users.filter((user) => user.name.toLowerCase().includes(needle))
}
