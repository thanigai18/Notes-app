function Header({ notesCount, pinnedCount, darkMode, onToggleDarkMode }) {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">React Notes</p>
        <h1>My Notes</h1>
        <p className="summary">
          {notesCount} {notesCount === 1 ? 'note' : 'notes'} saved
          {pinnedCount > 0 && ` | ${pinnedCount} pinned`}
        </p>
      </div>

      <button className="mode-toggle" type="button" onClick={onToggleDarkMode}>
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
    </header>
  )
}

export default Header
