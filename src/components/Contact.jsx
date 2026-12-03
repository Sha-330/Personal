import { useState } from 'react'
import { profile } from '../data/portfolio'

export default function Contact() {
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    const data = new FormData(form)
    if (!profile.formEndpoint) {
      const subject = encodeURIComponent('Portfolio message from ' + data.get('name'))
      const body = encodeURIComponent(data.get('message') + '\n\n' + data.get('name') + '\n' + data.get('email'))
      window.location.href = 'mailto:' + profile.email + '?subject=' + subject + '&body=' + body
      setStatus('Send the draft in your email app. You can also email me directly at ' + profile.email + '.')
      return
    }
    setBusy(true)
    setStatus('')
    try {
      const response = await fetch(profile.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!response.ok) throw new Error()
      form.reset()
      setStatus('Thanks! Your message was submitted.')
    } catch {
      setStatus('Your message could not be submitted. Try again or email ' + profile.email + '.')
    } finally {
      setBusy(false)
    }
  }
  return <section id="contact" className="section"><h2>Get in touch</h2>
    <div className="grid gap-9 md:grid-cols-2">
      <div><a className="email" href={'mailto:'+profile.email}>{profile.email}</a>
        <div className="socials">{Object.entries(profile.socials).map(([name,url]) => <a key={name} href={url} rel="noreferrer" target="_blank">{name}</a>)}</div>
      </div>
      <form onSubmit={submit} className="grid gap-4">
        <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Email<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
        <label>Message<textarea name="message" rows="4" required maxLength={4000} /></label>
        <button className="btn primary justify-self-start" disabled={busy}>{busy ? 'Sending…' : profile.formEndpoint ? 'Send message' : 'Compose email'}</button>
        <p role="status">{status}</p>
      </form>
    </div>
  </section>
}
