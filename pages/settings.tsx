import { useEffect, useState } from 'react'
import Link from 'next/link'

import Fact from '../components/Fact'
import Layout from '../components/Layout'

const SettingsPage = () => {
  const [name, setName] = useState('')
  const [savedName, setSavedName] = useState('')
  const [rows, setRows] = useState('10')
  const [message, setMessage] = useState('')
  const [tip, setTip] = useState('')

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const response = await fetch('/api/settings')
        if (!response.ok) {
          return
        }
        const settings = await response.json()
        if (!active) {
          return
        }
        setName(settings.name)
        setSavedName(settings.name)
        setRows(String(settings.rows))
      } catch {
        if (active) {
          setMessage('The settings could not be loaded')
        }
      }
    }
    load()
    return () => {
      active = false
    }
  }, [])

  const save = async () => {
    if (!name.trim()) {
      setMessage('A name is needed')
      if (savedName) {
        setName(savedName)
        return
      }
      const response = await fetch('/api/settings')
      if (response.ok) {
        const settings = await response.json()
        setName(settings.name)
        setSavedName(settings.name)
      }
      return
    }
    const response = await fetch('/api/settings', {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name, rows: Number(rows) }),
    })
    if (response.ok) {
      const settings = await response.json()
      setName(settings.name)
      setSavedName(settings.name)
    }
    setMessage(response.ok ? 'Done' : 'The settings were not saved')
  }

  const useDefaults = () => {
    setRows('10')
    setMessage('')
    document.getElementById('settings-rows')?.focus()
  }

  const loadTip = async () => {
    const response = await fetch('/api/tip')
    setTip(response.ok ? (await response.json()).tip : 'No tip')
  }

  return (
    <Layout title="Settings | c-dash">
      <h1>Settings</h1>
      <p>The values go back to the defaults when the server restarts.</p>
      <p role="status">{message}</p>
      <div>
        <label htmlFor="settings-name">Name</label>
        <input id="settings-name" type="text" value={name} onChange={(event) => setName(event.target.value)} />
      </div>
      <div>
        <label htmlFor="settings-rows">Rows per page</label>
        <input id="settings-rows" type="number" value={rows} onChange={(event) => setRows(event.target.value)} />
      </div>
      <button type="button" onClick={save}>
        Save settings
      </button>
      <button type="button" onClick={useDefaults}>
        Use the default rows
      </button>
      <Fact label="Show the next backup" route="/api/backup" />
      <h2>Tip</h2>
      <button type="button" onClick={loadTip}>
        Show a tip
      </button>
      <p>{tip}</p>
      <p>
        <Link href="/">
          <a>Go home</a>
        </Link>
      </p>
    </Layout>
  )
}

export default SettingsPage
