export const formatUserCount = (shown: number, total?: number): string => {
  if (total === undefined) {
    return `${shown} ${shown === 1 ? 'user' : 'users'}`
  }
  return `${shown} of ${total} ${total === 1 ? 'user' : 'users'}`
}
