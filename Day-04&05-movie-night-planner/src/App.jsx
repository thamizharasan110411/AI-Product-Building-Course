import { useState } from 'react'

const movies = [
  {
    id: 1,
    title: 'LEO',
    genre: 'Animation',
    year: 2018,
    mood: 'Colorful and fun',
  },
  {
    id: 2,
    title: 'The Martian',
    genre: 'Sci-Fi',
    year: 2015,
    mood: 'Smart and hopeful',
  },
  {
    id: 3,
    title: 'Paddington 2',
    genre: 'Comedy',
    year: 2017,
    mood: 'Warm and funny',
  },
  {
    id: 4,
    title: 'Black Panther',
    genre: 'Action',
    year: 2018,
    mood: 'Bold and exciting',
  },
  {
    id: 5,
    title: 'Coco',
    genre: 'Animation',
    year: 2017,
    mood: 'Emotional and musical',
  },
  {
    id: 6,
    title: 'Knives Out',
    genre: 'Mystery',
    year: 2019,
    mood: 'Clever and twisty',
  },
]

const genres = ['All', 'Action', 'Animation', 'Comedy', 'Mystery', 'Sci-Fi']

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <input
      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      type="text"
      placeholder="Search movies by name"
      value={searchTerm}
      onChange={(event) => onSearchChange(event.target.value)}
    />
  )
}

function GenreFilter({ selectedGenre, onGenreChange }) {
  return (
    <select
      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-52"
      value={selectedGenre}
      onChange={(event) => onGenreChange(event.target.value)}
    >
      {genres.map((genre) => (
        <option key={genre} value={genre}>
          {genre}
        </option>
      ))}
    </select>
  )
}

function MovieCard({ movie, isFavorite, onToggleFavorite }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">{movie.title}</h2>
          <p className="mt-1 text-sm text-slate-500">{movie.year}</p>
        </div>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
          {movie.genre}
        </span>
      </div>

      <p className="text-sm text-slate-600">{movie.mood}</p>

      <button
        className={`mt-5 w-full rounded-lg px-4 py-2 text-sm font-medium transition ${
          isFavorite
            ? 'bg-slate-900 text-white hover:bg-slate-800'
            : 'bg-indigo-600 text-white hover:bg-indigo-700'
        }`}
        type="button"
        onClick={() => onToggleFavorite(movie)}
      >
        {isFavorite ? 'Remove from shortlist' : 'Add to shortlist'}
      </button>
    </article>
  )
}

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [favorites, setFavorites] = useState([])

  const visibleMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
    const matchesGenre = selectedGenre === 'All' || movie.genre === selectedGenre

    return matchesSearch && matchesGenre
  })

  function handleToggleFavorite(movie) {
    const alreadyFavorite = favorites.some((favorite) => favorite.id === movie.id)

    if (alreadyFavorite) {
      setFavorites(favorites.filter((favorite) => favorite.id !== movie.id))
    } else {
      setFavorites([...favorites, movie])
    }
  }

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-5 py-8 sm:px-8">
      <header className="mb-8">
        <p className="text-sm font-medium text-indigo-700">Movie Night Planner</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
          Pick a movie for tonight
        </h1>
      </header>

      <section className="mb-8 flex flex-col gap-3 sm:flex-row">
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <GenreFilter
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
        />
      </section>

      {visibleMovies.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="font-medium text-slate-800">No movies found.</p>
          <p className="mt-1 text-sm text-slate-500">
            Try another search or choose a different genre.
          </p>
        </div>
      ) : (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={favorites.some((favorite) => favorite.id === movie.id)}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </section>
      )}

      <section className="mt-10 rounded-lg border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-slate-950">
            Your shortlist
          </h2>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
            {favorites.length} saved
          </span>
        </div>

        {favorites.length === 0 ? (
          <p className="text-sm text-slate-500">
            No favorites yet. Add movies from the list above.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {favorites.map((movie) => (
              <div
                className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                key={movie.id}
              >
                <p className="font-medium text-slate-900">{movie.title}</p>
                <p className="mt-1 text-sm text-slate-500">{movie.genre}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default App
