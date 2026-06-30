function SearchBar({
  searchTerm,
  onSearchChange,
  sortOrder,
  onSortChange,
  categoryFilter,
  onCategoryFilterChange,
}) {
  return (
    <section className="toolbar" aria-label="Search and filter notes">
      <label className="search-field">
        <span>Search</span>
        <input
          type="search"
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      <label>
        <span>Category</span>
        <select
          value={categoryFilter}
          onChange={(event) => onCategoryFilterChange(event.target.value)}
        >
          <option value="All">All</option>
          <option value="Study">Study</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
        </select>
      </label>

      <label>
        <span>Sort</span>
        <select
          value={sortOrder}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </label>
    </section>
  )
}

export default SearchBar
