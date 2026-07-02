import { useState } from 'react'
import './App.css'

const initialForm = {
  name: '',
  email: '',
  seatType: 'Standard',
}

function App() {
  const [formData, setFormData] = useState(initialForm)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })

    setError('')
    setSuccess('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please enter your name and email.')
      setSuccess('')
      return
    }

    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address.')
      setSuccess('')
      return
    }

    setSuccess(`RSVP confirmed for ${formData.name}!`)
    setError('')
    setFormData(initialForm)
  }

  return (
    <main className="app">
      <section className="form-panel">
        <h1>Workshop RSVP</h1>

        <form onSubmit={handleSubmit} noValidate>
          <label>
            Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
          </label>

          <label>
            Seat type
            <select
              name="seatType"
              value={formData.seatType}
              onChange={handleChange}
            >
              <option>Standard</option>
              <option>Front Row</option>
              <option>VIP</option>
            </select>
          </label>

          {error && <p className="message error">{error}</p>}
          {success && <p className="message success">{success}</p>}

          <button type="submit">Submit RSVP</button>
        </form>
      </section>

      <section className="ticket-preview">
        <p className="eyebrow">Live Preview</p>
        <h2>Workshop Ticket</h2>
        <div className="ticket-row">
          <span>Name</span>
          <strong>{formData.name || 'Guest name'}</strong>
        </div>
        <div className="ticket-row">
          <span>Email</span>
          <strong>{formData.email || 'guest@example.com'}</strong>
        </div>
        <div className="ticket-row">
          <span>Seat</span>
          <strong>{formData.seatType}</strong>
        </div>
      </section>
    </main>
  )
}

export default App
