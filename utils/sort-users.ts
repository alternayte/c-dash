import type { User } from '../interfaces'

export const sortUsersByName = (users: User[]): User[] =>
  users
    .map((user, index) => ({ user, index }))
    .sort((a, b) => {
      const aName = a.user.name.toLowerCase()
      const bName = b.user.name.toLowerCase()
      if (aName < bName) return -1
      if (aName > bName) return 1
      return a.index - b.index
    })
    .map(({ user }) => user)
