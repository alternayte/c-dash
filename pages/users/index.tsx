import { useState } from 'react'
import { GetStaticProps } from 'next'
import Link from 'next/link'

import { User } from '../../interfaces'
import { sampleUserData } from '../../utils/sample-data'
import { filterUsersByName } from '../../utils/filter-users'
import { sortUsersByName } from '../../utils/sort-users'
import { usersToCsv } from '../../utils/users-csv'
import { formatUserCount } from '../../utils/format-user-count'
import Fact from '../../components/Fact'
import Layout from '../../components/Layout'
import List from '../../components/List'

type Props = {
  items: User[]
}

const WithStaticProps = ({ items }: Props) => {
  const [filter, setFilter] = useState('')
  const [sortByName, setSortByName] = useState(false)
  const [showCsv, setShowCsv] = useState(false)
  const sortedItems = sortByName ? sortUsersByName(items) : items
  const filteredItems = filterUsersByName(sortedItems, filter)

  return (
    <Layout title="Users List | Next.js + TypeScript Example">
      <h1>Users List</h1>
      <p>
        Example fetching data from inside <code>getStaticProps()</code>.
      </p>
      <p>You are currently on: /users</p>
      <div>
        <span>Filter by name</span>
        <input
          id="filter-by-name"
          name="filter-by-name"
          type="text"
          aria-label="Filter by name"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        />
        <button type="button" onClick={() => setFilter('')}>
          Clear filter
        </button>
        <button
          type="button"
          onClick={() => setSortByName(!sortByName)}
        >
          Sort by name
        </button>
      </div>
      <div>
        <button type="button" onClick={() => setShowCsv(!showCsv)}>
          {showCsv ? 'Hide the CSV' : 'Show as CSV'}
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
      <p>
        {formatUserCount(filteredItems.length, filter ? items.length : undefined)}
      </p>
      <p>Ask The platform team for access.</p>
      <p>Use Sort by name to order the list.</p>
      <Fact label="Show the source of the list" route="/api/import" />
      <Fact label="Show who owns the list" route="/api/contact" />
      {filteredItems.length > 0 ? (
        <List items={filteredItems} />
      ) : (
        <p>No user matches the filter.</p>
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
