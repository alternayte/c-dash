import { useState } from 'react'

type Props = { label: string; route: string }

/** A button that loads one fact of the server and shows it. */
const Fact = ({ label, route }: Props) => {
  const [text, setText] = useState('')

  const load = async () => {
    try {
      const response = await fetch(route)
      setText(response.ok ? (await response.json()).text : 'Not known')
    } catch {
      setText('Not known')
    }
  }

  return (
    <div>
      <button type="button" onClick={load}>
        {label}
      </button>
      <span role="status"> {text}</span>
    </div>
  )
}

export default Fact
