import { useState } from 'react'
import './App.css'

const moods = [
  {
    name: 'Happy',
    message: "You're full of energy today!",
    className: 'happy',
  },
  {
    name: 'Tired',
    message: 'Take small breaks and stay hydrated.',
    className: 'tired',
  },
  {
    name: 'Focused',
    message: 'Great time to work deeply.',
    className: 'focused',
  },
]

function MoodButton({ mood, selectedMood, onSelectMood }) {
  const isSelected = selectedMood?.name === mood.name

  return (
    <button
      className={isSelected ? 'mood-button selected' : 'mood-button'}
      type="button"
      onClick={() => onSelectMood(mood)}
    >
      {mood.name}
    </button>
  )
}

function StatusCard({ selectedMood }) {
  // If no mood is selected, show the default message.
  const message = selectedMood
    ? selectedMood.message
    : 'Select your current mood'

  const cardClass = selectedMood
    ? `status-card ${selectedMood.className}`
    : 'status-card'

  return (
    <section className={cardClass}>
      <p className="status-label">Today&apos;s pulse</p>
      <h2>{message}</h2>
    </section>
  )
}

function App() {
  // useState remembers which mood the user clicked.
  const [selectedMood, setSelectedMood] = useState(null)

  return (
    <main className="app-shell">
      <section className="board">
        <div className="board-heading">
          <p className="eyebrow">Daily Pulse Board</p>
          <h1>How are you feeling right now?</h1>
        </div>

        <div className="mood-actions">
          {moods.map((mood) => (
            <MoodButton
              key={mood.name}
              mood={mood}
              selectedMood={selectedMood}
              onSelectMood={setSelectedMood}
            />
          ))}
        </div>

        <StatusCard selectedMood={selectedMood} />
      </section>
    </main>
  )
}

export default App
