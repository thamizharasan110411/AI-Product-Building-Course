function FilterBar({
  searchText,
  categoryFilter,
  onSearchChange,
  onCategoryChange,
}) {
  return (
    <section className="rounded-lg border border-emerald-100 bg-white p-4 shadow-sm">
      <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
        <label className="text-sm font-medium text-slate-700">
          Search recipe
          <input
            type="text"
            value={searchText}
            onChange={(event) => onSearchChange(event.target.value)}
            className="mt-1 w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 outline-none focus:border-emerald-600 focus:bg-white"
            placeholder="Search by name"
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Category
          <select
            value={categoryFilter}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="mt-1 w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 outline-none focus:border-emerald-600 focus:bg-white"
          >
            <option>All</option>
            <option>Breakfast</option>
            <option>Lunch</option>
            <option>Dinner</option>
            <option>Snack</option>
          </select>
        </label>
      </div>
    </section>
  )
}

export default FilterBar
