import React, { useState } from 'react'
import Link from 'next/link'
import Layout from '../components/Layout'

const AboutPage = () => {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <Layout title="About | Next.js + TypeScript Example">
      <h1>About</h1>
      <p>This is the about page</p>
      <button
        type="button"
        onClick={() => setShowDetails((show) => !show)}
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
    </Layout>
  )
}

export default AboutPage
