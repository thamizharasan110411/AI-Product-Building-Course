import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Browse from './pages/Browse'
import Home from './pages/Home'
import Inquiry from './pages/Inquiry'
import ListingDetail from './pages/ListingDetail'
import Saved from './pages/Saved'

function App() {
  const [savedIds, setSavedIds] = useState([])

  function handleToggleSave(listingId) {
    setSavedIds((currentSavedIds) => {
      if (currentSavedIds.includes(listingId)) {
        return currentSavedIds.filter((id) => id !== listingId)
      }

      return [...currentSavedIds, listingId]
    })
  }

  return (
    <div className="app">
      <Navbar />

      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/listings"
            element={
              <Browse savedIds={savedIds} onToggleSave={handleToggleSave} />
            }
          />
          <Route
            path="/listings/:id"
            element={
              <ListingDetail
                savedIds={savedIds}
                onToggleSave={handleToggleSave}
              />
            }
          />
          <Route
            path="/saved"
            element={<Saved savedIds={savedIds} onToggleSave={handleToggleSave} />}
          />
          <Route path="/inquiry/:id" element={<Inquiry />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
