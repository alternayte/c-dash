import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Fact from '../components/Fact'
import Layout from '../components/Layout'
import { httpGraphqlUrl } from '../lib/apollo-client'

// The time zone of the office. A browser that does not know the first name uses the second one.
const OFFICE_TIME_ZONES = ['Europe/Greater_London', 'Europe/London']

const officeTime = () => {
  for (const timeZone of OFFICE_TIME_ZONES) {
    try {
      return new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }).format(new Date())
    } catch (error) {
      console.error(error)
    }
  }
  return ''
}

const AboutPage = () => {
  const [showDetails, setShowDetails] = useState(false)
  const [team, setTeam] = useState('')
  const [time, setTime] = useState('')

  useEffect(() => setTime(officeTime()), [])

  const loadTeam = async () => {
    try {
      const response = await fetch('/api/office')
      setTeam(response.ok ? (await response.json()).team : 'Not known')
    } catch {
      // The support team answers when the page cannot reach the server.
      setTeam('Support')
    }
  }

  return (
    <Layout title="About | Next.js + TypeScript Example">
      <h1>About</h1>
      <p>This is the about page</p>
      <p>This app stores no personal data.</p>
      <p>This app sets no cookies.</p>
      <p>The symbols come from the Atmos API.</p>
      <p>The prices are examples.</p>
      <button type="button" onClick={loadTeam}>
        Show who answers the phone
      </button>
      <p>{team}</p>
      <Fact label="Show where to park" route="/api/parking" />
      <p>Time at the office: {time}</p>
      <p>GraphQL address: {httpGraphqlUrl}</p>
      <button
        type="button"
        onClick={() => setShowDetails((show) => !show)}
        style={{ border: '1px solid currentColor', padding: '0.25rem 0.5rem', background: 'transparent', cursor: 'pointer' }}
      >
        {showDetails ? 'Hide details' : 'Show details'}
      </button>
      {showDetails && (
        <p>c-dash shows crypto symbols, configs and strategies.</p>
      )}
      <p>
        <Link href="/">
          <a>Go home</a>
        </Link>
      </p>
      <p>Sales: +44 20 7946 0000</p>
      <p>Support: +44 20 7946 0000</p>
      <p>The Factoree retro reads the ended runs.</p>
      <p>The users on the users page are sample data.</p>
      <p>The office is open from 09:00 to 17:00.</p>
    </Layout>
  )
}

export default AboutPage
