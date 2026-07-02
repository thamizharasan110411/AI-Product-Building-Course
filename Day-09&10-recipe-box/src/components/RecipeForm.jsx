import { useState } from 'react'

const emptyForm = {
  name: '',
  category: 'Breakfast',
  ingredients: '',
  cookingTime: '',
}

function RecipeForm({ onAddRecipe }) {
  const [formData, setFormData] = useState(emptyForm)

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!formData.name || !formData.ingredients || !formData.cookingTime) {
      return
    }

    const recipe = {
      id: Date.now(),
      name: formData.name,
      category: formData.category,
      ingredients: formData.ingredients,
      cookingTime: Number(formData.cookingTime),
      isFavorite: false,
    }

    onAddRecipe(recipe)
    setFormData(emptyForm)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-emerald-100 bg-white p-5 shadow-sm"
    >
      <h2 className="text-xl font-semibold text-slate-950">Add recipe</h2>
      <p className="mt-1 text-sm text-slate-500">
        Save the basic details for one dish.
      </p>

      <label className="mt-4 block text-sm font-medium text-slate-700">
        Recipe name
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="mt-1 w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 outline-none focus:border-emerald-600 focus:bg-white"
          placeholder="Lemon rice"
        />
      </label>

      <label className="mt-4 block text-sm font-medium text-slate-700">
        Category
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="mt-1 w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 outline-none focus:border-emerald-600 focus:bg-white"
        >
          <option>Breakfast</option>
          <option>Lunch</option>
          <option>Dinner</option>
          <option>Snack</option>
        </select>
      </label>

      <label className="mt-4 block text-sm font-medium text-slate-700">
        Ingredients
        <textarea
          name="ingredients"
          value={formData.ingredients}
          onChange={handleChange}
          className="mt-1 min-h-24 w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 outline-none focus:border-emerald-600 focus:bg-white"
          placeholder="Rice, lemon, peanuts"
        />
      </label>

      <label className="mt-4 block text-sm font-medium text-slate-700">
        Cooking time
        <input
          type="number"
          name="cookingTime"
          value={formData.cookingTime}
          onChange={handleChange}
          className="mt-1 w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 outline-none focus:border-emerald-600 focus:bg-white"
          placeholder="20"
          min="1"
        />
      </label>

      <button
        type="submit"
        className="mt-5 w-full rounded-md bg-emerald-700 px-4 py-2 font-semibold text-white shadow-sm hover:bg-emerald-800"
      >
        Add recipe
      </button>
    </form>
  )
}

export default RecipeForm
