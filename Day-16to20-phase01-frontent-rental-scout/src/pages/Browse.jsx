import { useState } from 'react'
import ListingCard from '../components/ListingCard'
import { listings } from '../data/listings'

function Browse({ savedIds, onToggleSave }) {
  const [searchText, setSearchText] = useState('')
  const [selectedCity, setSelectedCity] = useState('all')
  const [selectedBedrooms, setSelectedBedrooms] = useState('all')

  const cityOptions = [...new Set(listings.map((listing) => listing.location))]
  const bedroomOptions = [...new Set(listings.map((listing) => listing.bedrooms))]

  const filteredListings = listings.filter((listing) => {
    const searchValue = searchText.toLowerCase()
    const matchesSearch =
      listing.title.toLowerCase().includes(searchValue) ||
      listing.location.toLowerCase().includes(searchValue) ||
      listing.type.toLowerCase().includes(searchValue)

    const matchesCity =
      selectedCity === 'all' || listing.location === selectedCity

    const matchesBedrooms =
      selectedBedrooms === 'all' ||
      listing.bedrooms === Number(selectedBedrooms)

    return matchesSearch && matchesCity && matchesBedrooms
  })

  function handleResetFilters() {
    setSearchText('')
    setSelectedCity('all')
    setSelectedBedrooms('all')
  }

  return (
    <section>
      <div className="page-heading">
        <p className="eyebrow">Browse</p>
        <h1>Available rentals</h1>
        <p className="lead">
          Search by title, city, or type. Then narrow the list by city and
          bedrooms.
        </p>
      </div>

      <div className="filter-panel">
        <label className="filter-field">
          <span>Search</span>
          <input
            type="search"
            placeholder="Try Chennai, studio, balcony..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </label>

        <label className="filter-field">
          <span>City</span>
          <select
            value={selectedCity}
            onChange={(event) => setSelectedCity(event.target.value)}
          >
            <option value="all">All cities</option>
            {cityOptions.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>Bedrooms</span>
          <select
            value={selectedBedrooms}
            onChange={(event) => setSelectedBedrooms(event.target.value)}
          >
            <option value="all">Any bedrooms</option>
            {bedroomOptions.map((bedroom) => (
              <option key={bedroom} value={bedroom}>
                {bedroom} bedroom
              </option>
            ))}
          </select>
        </label>

        <button className="button secondary" type="button" onClick={handleResetFilters}>
          Reset
        </button>
      </div>

      <p className="result-count">
        Showing {filteredListings.length} of {listings.length} rentals
      </p>

      {filteredListings.length === 0 ? (
        <div className="placeholder">
          <h2>No rentals found.</h2>
          <p>Try changing the search text, city, or bedroom filter.</p>
        </div>
      ) : (
        <div className="listing-grid">
          {filteredListings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              isSaved={savedIds.includes(listing.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Browse
