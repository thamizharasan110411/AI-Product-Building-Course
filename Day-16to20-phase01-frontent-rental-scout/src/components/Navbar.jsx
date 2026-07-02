import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="navbar">
      <NavLink className="brand" to="/">
        Rental Scout
      </NavLink>

      <nav className="nav-links" aria-label="Main navigation">
        <NavLink className="nav-link" to="/">
          Home
        </NavLink>
        <NavLink className="nav-link" to="/listings">
          Browse
        </NavLink>
        <NavLink className="nav-link" to="/saved">
          Saved
        </NavLink>
      </nav>
    </header>
  )
}

export default Navbar
