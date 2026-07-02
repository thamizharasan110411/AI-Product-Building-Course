import { useEffect, useMemo, useState } from 'react'
import './App.css'

const activities = [
  {
    id: 1,
    title: 'Museum Morning',
    area: 'Downtown',
    category: 'Culture',
    time: 'Morning',
    cost: 300,
    duration: 2,
    rating: 4.7,
  },
  {
    id: 2,
    title: 'Street Food Walk',
    area: 'Old Town',
    category: 'Food',
    time: 'Evening',
    cost: 450,
    duration: 2,
    rating: 4.8,
  },
  {
    id: 3,
    title: 'Lake Cycling Loop',
    area: 'Green Park',
    category: 'Outdoor',
    time: 'Morning',
    cost: 200,
    duration: 1.5,
    rating: 4.5,
  },
  {
    id: 4,
    title: 'Indie Film Night',
    area: 'Arts District',
    category: 'Entertainment',
    time: 'Night',
    cost: 350,
    duration: 2.5,
    rating: 4.4,
  },
  {
    id: 5,
    title: 'Rooftop Dinner',
    area: 'Central',
    category: 'Food',
    time: 'Night',
    cost: 900,
    duration: 2,
    rating: 4.6,
  },
  {
    id: 6,
    title: 'Book Cafe Break',
    area: 'College Road',
    category: 'Relax',
    time: 'Afternoon',
    cost: 250,
    duration: 1,
    rating: 4.3,
  },
  {
    id: 7,
    title: 'Tree top cafe',
    area: 'Mount Road',
    category: 'Food',
    time: 'Afternoon',
    cost: 300,
    duration: 1,
    rating: 4.7,
  },
  {
    id: 8,
    title: 'Ganesh bakery',
    area: 'Auroville Road',
    category: 'Food',
    time: 'Morning',
    cost: 70,
    duration: 2,
    rating: 4.4,
  },
]

const categories = ['All', 'Culture', 'Food', 'Outdoor', 'Entertainment', 'Relax']
const times = ['All', 'Morning', 'Afternoon', 'Evening', 'Night']
const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'cost-low', label: 'Cost: low first' },
  { value: 'rating-high', label: 'Rating: high first' },
]

function sortActivities(activityList, sortBy) {
  const sortedList = [...activityList]

  if (sortBy === 'cost-low') {
    return sortedList.sort((first, second) => first.cost - second.cost)
  }

  if (sortBy === 'rating-high') {
    return sortedList.sort((first, second) => second.rating - first.rating)
  }

  return sortedList
}

function getPlanSummary(savedActivities) {
  return savedActivities.reduce(
    (summary, activity) => ({
      totalCost: summary.totalCost + activity.cost,
      totalHours: summary.totalHours + activity.duration,
    }),
    { totalCost: 0, totalHours: 0 },
  )
}

function App() {
  const [searchText, setSearchText] = useState('')
  const [category, setCategory] = useState('All')
  const [time, setTime] = useState('All')
  const [maxCost, setMaxCost] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [savedIds, setSavedIds] = useState(() => {
    const saved = localStorage.getItem('city-weekend-saved')
    return saved ? JSON.parse(saved) : []
  })
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('city-weekend-notes')
    return saved ? JSON.parse(saved) : {}
  })

  useEffect(() => {
    localStorage.setItem('city-weekend-saved', JSON.stringify(savedIds))
  }, [savedIds])

  useEffect(() => {
    localStorage.setItem('city-weekend-notes', JSON.stringify(notes))
  }, [notes])

  const filteredActivities = useMemo(() => {
    const filteredList = activities.filter((activity) => {
      const matchesSearch =
        activity.title.toLowerCase().includes(searchText.toLowerCase()) ||
        activity.area.toLowerCase().includes(searchText.toLowerCase())
      const matchesCategory = category === 'All' || activity.category === category
      const matchesTime = time === 'All' || activity.time === time
      const matchesCost = maxCost === '' || activity.cost <= Number(maxCost)

      return matchesSearch && matchesCategory && matchesTime && matchesCost
    })

    return sortActivities(filteredList, sortBy)
  }, [searchText, category, time, maxCost, sortBy])

  const savedActivities = activities.filter((activity) =>
    savedIds.includes(activity.id),
  )

  const { totalCost, totalHours } = getPlanSummary(savedActivities)

  function toggleSaved(id) {
    setSavedIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((savedId) => savedId !== id)
        : [...currentIds, id],
    )
  }

  function updateNote(id, value) {
    setNotes((currentNotes) => ({
      ...currentNotes,
      [id]: value,
    }))
  }

  function resetFilters() {
    setSearchText('')
    setCategory('All')
    setTime('All')
    setMaxCost('')
    setSortBy('default')
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="eyebrow">Week 3 planner</p>
        <h1>City Weekend Planner</h1>
        <p>
          Search city options, filter by mood and time, then save a small
          weekend plan.
        </p>
      </header>

      <section className="toolbar" aria-label="Activity filters">
        <label>
          Search
          <input
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Try food, lake, downtown..."
          />
        </label>

        <label>
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label>
          Time
          <select value={time} onChange={(event) => setTime(event.target.value)}>
            {times.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label>
          Max cost
          <input
            type="number"
            min="0"
            value={maxCost}
            onChange={(event) => setMaxCost(event.target.value)}
            placeholder="Example: 500"
          />
        </label>

        <label>
          Sort
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <button type="button" className="secondary-button" onClick={resetFilters}>
          Reset
        </button>
      </section>

      <section className="content-grid">
        <div>
          <div className="section-heading">
            <h2>Explore options</h2>
            <span aria-live="polite">{filteredActivities.length} found</span>
          </div>

          {filteredActivities.length === 0 ? (
            <p className="empty-message result-empty">
              No activities match these filters. Try clearing one filter.
            </p>
          ) : (
            <div className="activity-grid">
              {filteredActivities.map((activity) => {
                const isSaved = savedIds.includes(activity.id)

                return (
                  <article
                    className={`activity-card ${isSaved ? 'is-saved' : ''}`}
                    key={activity.id}
                  >
                    <div className="card-top">
                      <div>
                        <p className="tag">{activity.category}</p>
                        <h3>{activity.title}</h3>
                        <p>{activity.area}</p>
                      </div>

                      {isSaved && <span className="saved-badge">Saved</span>}
                    </div>

                    <dl className="facts">
                      <div>
                        <dt>Time</dt>
                        <dd>{activity.time}</dd>
                      </div>
                      <div>
                        <dt>Cost</dt>
                        <dd>Rs {activity.cost}</dd>
                      </div>
                      <div>
                        <dt>Rating</dt>
                        <dd>{activity.rating}</dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      aria-pressed={isSaved}
                      onClick={() => toggleSaved(activity.id)}
                    >
                      {isSaved ? 'Remove from plan' : 'Add to plan'}
                    </button>
                  </article>
                )
              })}
            </div>
          )}
        </div>

        <aside className="plan-panel" aria-label="Saved weekend plan">
          <div className="section-heading">
            <h2>Saved plan</h2>
            <span aria-live="polite">{savedActivities.length} items</span>
          </div>

          <div className="summary">
            <p>Total cost: Rs {totalCost}</p>
            <p>Total time: {totalHours} hours</p>
          </div>

          {savedActivities.length === 0 ? (
            <p className="empty-message">Save one activity to start your plan.</p>
          ) : (
            <div className="saved-list">
              {savedActivities.map((activity) => (
                <article className="saved-item" key={activity.id}>
                  <div>
                    <h3>{activity.title}</h3>
                    <p>
                      {activity.time} - {activity.area}
                    </p>
                  </div>

                  <label>
                    Notes
                    <textarea
                      value={notes[activity.id] || ''}
                      onChange={(event) =>
                        updateNote(activity.id, event.target.value)
                      }
                      placeholder="Why did you choose this?"
                    />
                  </label>
                </article>
              ))}
            </div>
          )}
        </aside>
      </section>
    </main>
  )
}

export default App
