import { useState } from 'react'
import { GetStaticProps } from 'next'
import Link from 'next/link'

import { User } from '../../interfaces'
import { sampleUserData } from '../../utils/sample-data'
import { filterUsersByName } from '../../utils/filter-users'
import { usersToCsv } from '../../utils/users-csv'
import Layout from '../../components/Layout'
import List from '../../components/List'

type Props = {
  items: User[]
}

const WithStaticProps = ({ items }: Props) => {
  const [filter, setFilter] = useState('')
  const [showCsv, setShowCsv] = useState(false)
  const filteredItems = filterUsersByName(items, filter)

  return (
    <Layout title="Users List | Next.js + TypeScript Example">
      <h1>Users List</h1>
      <p>
        Example fetching data from inside <code>getStaticProps()</code>.
      </p>
      <p>You are currently on: /users</p>
      <div>
        <label htmlFor="filter-by-name">Filter by name</label>
        <input
          id="filter-by-name"
          type="text"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          style={{ border: '2px solid blue', padding: '0.25rem 0.5rem' }}
        />
        <button
          type="button"
          onClick={() => setFilter('')}
          style={{ border: '2px solid blue', padding: '0.25rem 0.5rem' }}
        >
          Clear filter
        </button>
      </div>
      <p>
        Showing {filteredItems.length} of {items.length} users
      </p>
      <div>
        <button type="button" onClick={() => setShowCsv(true)}>
          Show as CSV
        </button>
        {showCsv && (
          <textarea
            readOnly
            aria-label="Users CSV"
            value={usersToCsv(filteredItems)}
            rows={Math.max(2, filteredItems.length + 1)}
          />
        )}
      </div>
      {filteredItems.length > 0 ? (
        <List items={filteredItems} />
      ) : (
        <p>No users match</p>
      )}
      <p>
        <Link href="/">
          <a>Go home</a>
        </Link>
      </p>
    </Layout>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  // Example for including static props in a Next.js function component page.
  // Don't forget to include the respective types for any props passed into
  // the component.
  const items: User[] = sampleUserData
  return { props: { items } }
}

export default WithStaticProps
