import * as React from 'react'

import { User } from '../interfaces'

type ListDetailProps = {
  item: User
}

const ListDetail = ({ item: user }: ListDetailProps) => {
  const [showId, setShowId] = React.useState(true)

  return (
    <div>
      <h1>Detail for {user.name}</h1>
      {showId && <p>ID: {user.id}</p>}
      <button
        type="button"
        onClick={() => setShowId(!showId)}
        style={{ border: '1px solid currentColor', padding: '0.25rem 0.5rem' }}
      >
        {showId ? 'Hide ID' : 'Show ID'}
      </button>
    </div>
  )
}

export default ListDetail
