import { useState } from 'react'
import './App.css'

const formatCurrency = (amount) => {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  })
}

const getExpenseTotal = (expenses) => {
  return expenses.reduce((total, expense) => total + expense.amount, 0)
}

function App() {
  const [appState, setAppState] = useState({
    expenseName: '',
    amount: '',
    people: '5',
    expenses: [],
    error: '',
  })

  const { expenseName, amount, people, expenses, error } = appState

  const totalAmount = getExpenseTotal(expenses)
  const peopleCount = Number(people)
  const splitAmount = peopleCount > 0 ? totalAmount / peopleCount : 0

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedName = expenseName.trim()
    const numericAmount = Number(amount)

    if (!trimmedName) {
      setAppState({
        ...appState,
        error: 'Please enter an expense name.',
      })
      return
    }

    if (!amount || numericAmount <= 0) {
      setAppState({
        ...appState,
        error: 'Please enter an amount greater than 0.',
      })
      return
    }
    if (numericAmount > 1000000) {
      setAppState({
        ...appState,
        error: 'The amount is too large.',
      })
      return
    }
    if (numericAmount > 100000) {
      setAppState({
        ...appState,
        error: 'please enter valid amount.',
      })
      return
    }

    if (!people || peopleCount <= 0) {
      setAppState({
        ...appState,
        error: 'Please enter at least 1 person.',
      })
      return
    }

    const newExpense = {
      id: Date.now(),
      name: trimmedName,
      amount: numericAmount,
    }

    setAppState({
      ...appState,
      expenses: [...expenses, newExpense],
      expenseName: '',
      amount: '',
      error: '',
    })
  }

  return (
    <main className="app-shell">
      <section className="intro">
        <h1>Weekend Budget Splitter</h1>
        <p>
          Add each weekend cost and split the total evenly across your group.
        </p>
      </section>

      <section className="budget-grid">
        <form className="expense-form" onSubmit={handleSubmit}>
          <h2>Add expense</h2>

          <label>
            Expense name
            <input
              type="text"
              value={expenseName}
              onChange={(event) =>
                setAppState({
                  ...appState,
                  expenseName: event.target.value,
                })
              }
              placeholder="Snacks"
            />
          </label>

          <label>
            Amount
            <input
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(event) =>
                setAppState({
                  ...appState,
                  amount: event.target.value,
                })
              }
              placeholder="500"
            />
          </label>

          <label>
            Number of people
            <input
              type="number"
              min="1"
              value={people}
              onChange={(event) =>
                setAppState({
                  ...appState,
                  people: event.target.value,
                })
              }
            />
          </label>

          {error && <p className="error">{error}</p>}

          <button type="submit">Add expense</button>
        </form>

        <section className="summary-panel">
          <h2>Trip summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <strong>{formatCurrency(totalAmount)}</strong>
          </div>

          <div className="summary-row">
            <span>Total amount</span>
            <strong>{formatCurrency(totalAmount)}</strong>
          </div>

          <div className="summary-row highlight">
            <span>Per person</span>
            <strong>{formatCurrency(splitAmount)}</strong>
          </div>
        </section>
      </section>

      <section className="expense-list">
        <h2>Expenses</h2>

        {expenses.length === 0 ? (
          <p className="empty-state">No expenses added yet.</p>
        ) : (
          <ul>
            {expenses.map((expense) => (
              <li key={expense.id}>
                <span>{expense.name}</span>
                <strong>{formatCurrency(expense.amount)}</strong>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App
