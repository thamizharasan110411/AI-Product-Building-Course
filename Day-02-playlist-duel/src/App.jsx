import { useState } from 'react'

const initialTracks = [
  {
    id: 1,
    title: 'Neon Nights',
    artist: 'Luna Drift',
    mood: 'Synth pop',
    duration: '3:42',
    color: 'from-cyan-400 to-blue-600',
    votes: 12,
  },
  {
    id: 2,
    title: 'City Rain',
    artist: 'The Midnight Walk',
    mood: 'Lo-fi',
    duration: '2:58',
    color: 'from-emerald-400 to-teal-700',
    votes: 9,
  },
  {
    id: 3,
    title: 'Afterglow',
    artist: 'Maya Vale',
    mood: 'Indie',
    duration: '4:05',
    color: 'from-rose-400 to-orange-500',
    votes: 15,
  },
]

function TrackCard({ track, isSelected, onVote }) {
  return (
    <article
      className={`rounded-lg border bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl ${
        isSelected ? 'border-slate-950 ring-4 ring-amber-200' : 'border-slate-200'
      }`}
    >
      <div
        className={`mb-5 flex h-36 items-end rounded-lg bg-gradient-to-br ${track.color} p-4 text-white`}
      >
        <div>
          <p className="text-sm font-medium uppercase tracking-wide opacity-80">
            {track.mood}
          </p>
          <h2 className="text-2xl font-bold">{track.title}</h2>
        </div>
      </div>

      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-semibold text-slate-950">{track.artist}</p>
          <p className="text-sm text-slate-500">{track.duration}</p>
        </div>
        <p className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-800">
          {track.votes} votes
        </p>
      </div>

      <button
        className={`mt-5 w-full rounded-lg px-4 py-3 font-semibold transition ${
          isSelected
            ? 'bg-slate-950 text-white'
            : 'bg-amber-300 text-slate-950 hover:bg-amber-400'
        }`}
        onClick={() => onVote(track.id)}
      >
        {isSelected ? 'Selected track' : 'Vote for this track'}
      </button>
    </article>
  )
}

function App() {
  const [tracks, setTracks] = useState(initialTracks)
  const [selectedTrackId, setSelectedTrackId] = useState(3)

  const leadingTrack = tracks.reduce((topTrack, currentTrack) => {
    if (currentTrack.votes > topTrack.votes) {
      return currentTrack
    }

    return topTrack
  })

  function handleVote(trackId) {
    setSelectedTrackId(trackId)
    setTracks(
      tracks.map((track) => {
        if (track.id === trackId) {
          return { ...track, votes: track.votes + 1 }
        }

        return track
      }),
    )
  }

  return (
    <main className="min-h-screen px-5 py-8 text-slate-950">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8 rounded-lg bg-slate-950 p-6 text-white shadow-xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">
            Playlist Duel
          </p>
          <div className="mt-4 grid gap-5 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <h1 className="text-4xl font-black sm:text-5xl">
                Vote for the track that wins the room.
              </h1>
              <p className="mt-3 max-w-2xl text-slate-300">
                Pick one song from the playlist cards. React state remembers the
                selected track and updates the highlight.
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/10 p-4">
              <p className="text-sm text-slate-300">Current leader</p>
              <p className="mt-1 text-2xl font-bold">{leadingTrack.title}</p>
              <p className="text-slate-300">
                {leadingTrack.artist} - {leadingTrack.votes} votes
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {tracks.map((track) => (
            <TrackCard
              key={track.id}
              track={track}
              isSelected={track.id === selectedTrackId}
              onVote={handleVote}
            />
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
