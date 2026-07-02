import { useState } from 'react'

const starterBooks = [
  {
    id: 1,
    title: 'Atomic Habits',
    author: 'James Clear',
    completed: false,
  },
  {
    id: 2,
    title: 'Deep Work',
    author: 'Cal Newport',
    completed: true,
  },
]

function App() {
  const [books, setBooks] = useState(starterBooks)
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [filter, setFilter] = useState('all')
  const [editingId, setEditingId] = useState(null)

  const totalBooks = books.length
  const completedBooks = books.filter((book) => book.completed).length
  const pendingBooks = totalBooks - completedBooks
  const filteredBooks = books.filter((book) => {
    if (filter === 'completed') {
      return book.completed
    }

    if (filter === 'pending') {
      return !book.completed
    }

    return true
  })

  function handleSubmit(event) {
    event.preventDefault()

    if (title.trim() === '' || author.trim() === '') {
      return
    }

    if (editingId !== null) {
      const updatedBooks = books.map((book) => {
        if (book.id === editingId) {
          return {
            ...book,
            title: title.trim(),
            author: author.trim(),
          }
        }

        return book
      })

      setBooks(updatedBooks)
      setEditingId(null)
      setTitle('')
      setAuthor('')
      return
    }

    const newBook = {
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      completed: false,
    }

    setBooks([...books, newBook])
    setTitle('')
    setAuthor('')
  }

  function toggleCompleted(id) {
    const updatedBooks = books.map((book) => {
      if (book.id === id) {
        return { ...book, completed: !book.completed }
      }

      return book
    })

    setBooks(updatedBooks)
  }

  function deleteBook(id) {
    const remainingBooks = books.filter((book) => book.id !== id)

    setBooks(remainingBooks)
  }

  function startEdit(book) {
    setEditingId(book.id)
    setTitle(book.title)
    setAuthor(book.author)
  }

  function cancelEdit() {
    setEditingId(null)
    setTitle('')
    setAuthor('')
  }

  return (
    <main className="min-h-screen px-4 py-8">
      <section className="mx-auto max-w-3xl">
        <div className="mb-6">
          <h1 className="mt-2 text-3xl font-bold text-slate-950">
            Reading Queue
          </h1>
          <p className="mt-2 text-slate-600">
            Add books, track progress, and practice array updates in React.
          </p>
        </div>

        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-500">Total</p>
            <p className="text-2xl font-bold text-slate-950">{totalBooks}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-500">Completed</p>
            <p className="text-2xl font-bold text-emerald-700">
              {completedBooks}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-500">Pending</p>
            <p className="text-2xl font-bold text-amber-700">
              {pendingBooks}
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mb-6 rounded-lg border border-slate-200 bg-white p-4"
        >
          <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-teal-600"
              placeholder="Book title"
            />
            <input
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-teal-600"
              placeholder="Author"
            />
            <button className="rounded-md bg-teal-700 px-4 py-2 font-semibold text-white hover:bg-teal-800">
              {editingId === null ? 'Add' : 'Update'}
            </button>
          </div>

          {editingId !== null && (
            <button
              type="button"
              onClick={cancelEdit}
              className="mt-3 text-sm font-semibold text-slate-600 hover:text-slate-950"
            >
              Cancel edit
            </button>
          )}
        </form>

        <div className="mb-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`rounded-md px-3 py-2 text-sm font-semibold ${
              filter === 'all'
                ? 'bg-slate-950 text-white'
                : 'bg-white text-slate-700'
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => setFilter('completed')}
            className={`rounded-md px-3 py-2 text-sm font-semibold ${
              filter === 'completed'
                ? 'bg-slate-950 text-white'
                : 'bg-white text-slate-700'
            }`}
          >
            Completed
          </button>
          <button
            type="button"
            onClick={() => setFilter('pending')}
            className={`rounded-md px-3 py-2 text-sm font-semibold ${
              filter === 'pending'
                ? 'bg-slate-950 text-white'
                : 'bg-white text-slate-700'
            }`}
          >
            Pending
          </button>
        </div>

        <div className="space-y-3">
          {filteredBooks.length === 0 && (
            <p className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-slate-500">
              No books found
            </p>
          )}

          {filteredBooks.map((book) => (
            <article
              key={book.id}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2
                    className={`text-lg font-semibold ${
                      book.completed
                        ? 'text-slate-400 line-through'
                        : 'text-slate-950'
                    }`}
                  >
                    {book.title}
                  </h2>
                  <p className="text-sm text-slate-500">by {book.author}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => toggleCompleted(book.id)}
                    className={`rounded-md px-3 py-2 text-sm font-semibold ${
                      book.completed
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {book.completed ? 'Completed' : 'Pending'}
                  </button>

                  <button
                    type="button"
                    onClick={() => startEdit(book)}
                    className="rounded-md bg-sky-100 px-3 py-2 text-sm font-semibold text-sky-800 hover:bg-sky-200"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteBook(book.id)}
                    className="rounded-md bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-800 hover:bg-rose-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
