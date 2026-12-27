export const formatUserCount = (count: number): string =>
  `${count} ${count === 1 ? 'user' : 'users'}`
