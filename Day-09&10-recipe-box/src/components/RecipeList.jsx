import RecipeCard from './RecipeCard.jsx'

function RecipeList({ recipes, onToggleFavorite, hasRecipes }) {
  if (recipes.length === 0) {
    return (
      <section className="rounded-lg border border-dashed border-emerald-200 bg-white p-8 text-center text-slate-600 shadow-sm">
        {hasRecipes
          ? 'No recipe found. Try a different search or category.'
          : 'No recipes yet. Add your first recipe from the form.'}
      </section>
    )
  }

  return (
    <section className="grid gap-4">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  )
}

export default RecipeList
