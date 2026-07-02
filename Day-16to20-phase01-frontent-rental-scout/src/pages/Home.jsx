import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="hero">
      <div>
        <p className="eyebrow">Rental Scout</p>
        <h1>Find rental homes that match your budget and lifestyle.</h1>
      </div>

      <p className="lead">
        Rental Scout is a frontend-only React app for browsing local rental listings,
        saving favorites, viewing details, and sending an inquiry.
      </p>

      <div className="actions">
        <Link className="button" to="/listings">
          Browse listings
        </Link>
        <Link className="button secondary" to="/saved">
          View saved homes
        </Link>
      </div>
    </section>
  )
}

export default Home
