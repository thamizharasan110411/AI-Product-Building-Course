import { useEffect, useState } from 'react'
import FilterBar from './components/FilterBar.jsx'
import RecipeForm from './components/RecipeForm.jsx'
import RecipeList from './components/RecipeList.jsx'

const STORAGE_KEY = 'recipe-box-recipes'

const starterRecipes = [
  {
    id: 1,
    name: 'Tomato Rice',
    category: 'Lunch',
    ingredients: 'Rice, tomato, onion, spices',
    cookingTime: 25,
    isFavorite: true,
  },
  {
    id: 2,
    name: 'Banana Smoothie',
    category: 'Breakfast',
    ingredients: 'Banana, milk, honey',
    cookingTime: 5,
    isFavorite: false,
  },
]

function App() {
  const [recipes, setRecipes] = useState(() => {
    const savedRecipes = localStorage.getItem(STORAGE_KEY)

    if (savedRecipes) {
      return JSON.parse(savedRecipes)
    }

    return starterRecipes
  })
  const [searchText, setSearchText] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.name
      .toLowerCase()
      .includes(searchText.toLowerCase())
    const matchesCategory =
      categoryFilter === 'All' || recipe.category === categoryFilter

    return matchesSearch && matchesCategory
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes))
  }, [recipes])

  function addRecipe(newRecipe) {
    setRecipes((currentRecipes) => [newRecipe, ...currentRecipes])
  }

  function toggleFavorite(recipeId) {
    const updatedRecipes = recipes.map((recipe) => {
      if (recipe.id === recipeId) {
        return { ...recipe, isFavorite: !recipe.isFavorite }
      }

      return recipe
    })

    setRecipes(updatedRecipes)
  }

  function resetRecipes() {
    setRecipes([])
  }

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-6 flex flex-col gap-4 rounded-lg border border-emerald-100 bg-white p-5 shadow-sm sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
              Recipe Box
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Save your simple home recipes
            </h1>
            <p className="mt-2 max-w-2xl text-slate-600">
              Add a recipe, show it as a card, and mark your favorites.
            </p>
          </div>

          <button
            type="button"
            onClick={resetRecipes}
            className="rounded-md border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100"
          >
            Reset recipes
          </button>
        </header>

        <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <RecipeForm onAddRecipe={addRecipe} />
          <div className="space-y-4">
            <FilterBar
              searchText={searchText}
              categoryFilter={categoryFilter}
              onSearchChange={setSearchText}
              onCategoryChange={setCategoryFilter}
            />
            <RecipeList
              recipes={filteredRecipes}
              onToggleFavorite={toggleFavorite}
              hasRecipes={recipes.length > 0}
            />
          </div>
        </div>
      </div>
    </main>
  )
}

export default App
