import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { createInquiry, getListingById } from '../api/listingsApi'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  moveInDate: '',
  message: '',
}

function Inquiry() {
  const { id } = useParams()
  const [listing, setListing] = useState(null)
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isSending, setIsSending] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    async function loadListing() {
      try {
        const apiListing = await getListingById(id)
        setListing(apiListing)
      } catch (err) {
        setLoadError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    loadListing()
  }, [id])

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  function validateForm() {
    const nextErrors = {}

    if (!formData.name.trim()) {
      nextErrors.name = 'Name is required.'
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!formData.email.includes('@')) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone number is required.'
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Please write a short message.'
    }

    return nextErrors
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitError('')

    const nextErrors = validateForm()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setIsSubmitted(false)
      return
    }

    setIsSending(true)

    try {
      await createInquiry({
        listingId: Number(id),
        ...formData,
      })
      setIsSubmitted(true)
      setFormData(initialForm)
    } catch (err) {
      setIsSubmitted(false)
      setSubmitError(err.message)
    } finally {
      setIsSending(false)
    }
  }

  if (isLoading) {
    return (
      <section className="placeholder">
        <p className="eyebrow">Loading</p>
        <h1>Loading inquiry form...</h1>
        <p>Please wait while the backend sends this listing.</p>
      </section>
    )
  }

  if (loadError || !listing) {
    return (
      <section className="placeholder">
        <p className="eyebrow">Not found</p>
        <h1>Rental not found.</h1>
        <p>{loadError || 'Go back to Browse and choose a valid rental before sending an inquiry.'}</p>
        <Link className="button secondary" to="/listings">
          Back to listings
        </Link>
      </section>
    )
  }

  return (
    <section className="inquiry-layout">
      <div className="inquiry-summary">
        <p className="eyebrow">Inquiry</p>
        <h1>Ask about {listing.title}</h1>
        <p className="lead">
          This form sends your inquiry to the Express backend as JSON.
        </p>

        <div className="mini-listing">
          <img src={listing.image} alt={listing.title} />
          <div>
            <h2>{listing.title}</h2>
            <p>{listing.location}</p>
            <p className="price">Rs. {listing.price.toLocaleString()} / month</p>
          </div>
        </div>
      </div>

      <form className="inquiry-form" onSubmit={handleSubmit}>
        {isSubmitted && (
          <div className="success-message" role="status">
            Inquiry sent to the backend successfully.
          </div>
        )}

        {submitError && (
          <div className="error-message" role="alert">
            {submitError}
          </div>
        )}

        <label className="form-field">
          <span>Name</span>
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
          />
          {errors.name && <small>{errors.name}</small>}
        </label>

        <label className="form-field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
          {errors.email && <small>{errors.email}</small>}
        </label>

        <label className="form-field">
          <span>Phone</span>
          <input
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Mobile number"
          />
          {errors.phone && <small>{errors.phone}</small>}
        </label>

        <label className="form-field">
          <span>Preferred move-in date</span>
          <input
            name="moveInDate"
            type="date"
            value={formData.moveInDate}
            onChange={handleChange}
          />
        </label>

        <label className="form-field full">
          <span>Message</span>
          <textarea
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell the owner when you want to visit or move in."
          />
          {errors.message && <small>{errors.message}</small>}
        </label>

        <div className="actions">
          <button className="button" type="submit" disabled={isSending}>
            {isSending ? 'Sending...' : 'Send inquiry'}
          </button>
          <Link className="button secondary" to={`/listings/${listing.id}`}>
            Back to details
          </Link>
        </div>
      </form>
    </section>
  )
}

export default Inquiry
