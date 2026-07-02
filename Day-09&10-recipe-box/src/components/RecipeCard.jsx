function RecipeCard({ recipe, onToggleFavorite }) {
  return (
    <article
      className={`rounded-lg border p-5 shadow-sm transition ${
        recipe.isFavorite
          ? 'border-amber-300 bg-amber-50 shadow-amber-100'
          : 'border-emerald-100 bg-white hover:border-emerald-200'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-emerald-700">
            {recipe.category}
          </p>
          <h2 className="mt-1 text-xl font-semibold text-slate-900">
            {recipe.name}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onToggleFavorite(recipe.id)}
          className={`rounded-md border px-3 py-1 text-sm font-semibold ${
            recipe.isFavorite
              ? 'border-amber-300 bg-amber-100 text-amber-800'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          {recipe.isFavorite ? 'Favorite' : 'Add favorite'}
        </button>
      </div>

      <p className="mt-4 text-slate-700">{recipe.ingredients}</p>
      <p className="mt-3 text-sm font-medium text-slate-500">
        {recipe.cookingTime} minutes
      </p>
    </article>
  )
}

export default RecipeCard
