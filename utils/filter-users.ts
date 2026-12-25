import type { User } from '../interfaces'

export const filterUsersByName = (users: User[], filter: string): User[] => {
  if (filter === '') {
    return users
  }
  const needle = filter.toLowerCase()
  return users.filter((user) => user.name.toLowerCase().includes(needle))
}
