import { useRef, useState } from 'react'
import { content } from '../content.js'

const KEY = 'doc-agent:waitlist:v1'
const EMAIL = /^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@.]+(?:\.[^\s@.]+)+$/

function readList() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    if (!Array.isArray(data)) return []
    const emails = data
      .filter(item => typeof item === 'string')
      .map(item => item.trim().toLowerCase())
      .filter(item => EMAIL.test(item))
    return [...new Set(emails)]
  } catch (error) {
    // Recover from a malformed demo entry, but never report a blocked read as empty.
    return error instanceof SyntaxError ? [] : null
  }
}

export default function Waitlist({ children }) {
  const t = content.waitlist
  const input = useRef(null)
  const [email, setEmail] = useState('')
  const [count, setCount] = useState(() => readList()?.length ?? null)
  const [status, setStatus] = useState('')
  const message = status || (count === null ? 'unavailable' : '')
  const invalid = message === 'error' || message === 'duplicate'
  const failed = invalid || message === 'unavailable'

  function register(event) {
    event.preventDefault()
    const value = email.trim().toLowerCase()
    if (!EMAIL.test(value) || !input.current.validity.valid) {
      setStatus('error')
      input.current.focus()
      return
    }

    const list = readList()
    if (!list) return setStatus('unavailable')
    if (list.includes(value)) {
      setCount(list.length)
      setStatus('duplicate')
      input.current.focus()
      return
    }
    try {
      localStorage.setItem(KEY, JSON.stringify([...list, value]))
      setCount(list.length + 1)
      setEmail('')
      setStatus('done')
    } catch {
      setStatus('unavailable')
    }
  }

  function reset() {
    try {
      localStorage.removeItem(KEY)
      setCount(0)
      setEmail('')
      setStatus('cleared')
      input.current.focus()
    } catch {
      setStatus('unavailable')
    }
  }

  return (
    <section className="slide waitlist" id="waitlist" tabIndex={-1} aria-labelledby="waitlist-title">
      <div className="inner waitlist-content">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 id="waitlist-title">{t.title}</h2>
        <p id="waitlist-desc" className="waitlist-desc">{t.desc}</p>
        <form className="waitlist-form" onSubmit={register} noValidate>
          <label htmlFor="waitlist-email">{t.label}</label>
          <div className="waitlist-row">
            <input
              ref={input}
              id="waitlist-email"
              type="email"
              required
              autoComplete="off"
              maxLength={254}
              placeholder={t.placeholder}
              aria-invalid={invalid}
              aria-describedby="waitlist-desc waitlist-message"
              value={email}
              onChange={event => {
                setEmail(event.target.value)
                setStatus('')
              }}
            />
            <button type="submit">{t.button}</button>
          </div>
          <p
            id="waitlist-message"
            className={`waitlist-message ${failed ? 'error' : 'ok'}`}
            role={failed ? 'alert' : 'status'}
          >{t[message]}</p>
        </form>
        <div className="waitlist-meta">
          {count !== null && <span className="waitlist-count">{t.count.replace('{count}', count)}</span>}
          {count > 0 && <button className="waitlist-reset" type="button" onClick={reset}>{t.reset}</button>}
        </div>
      </div>
      {children}
    </section>
  )
}
