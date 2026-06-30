import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import AddNote from './components/AddNote.jsx'
import NotesList from './components/NotesList.jsx'
import './App.css'

const storageKey = 'react-notes-app-notes'
const themeKey = 'react-notes-app-theme'

const starterNotes = [
  {
    id: crypto.randomUUID(),
    title: 'Learn React Hooks',
    body: 'Study useState and useEffect.',
    category: 'Study',
    color: '#fff4b8',
    pinned: true,
    favorite: false,
    createdAt: new Date().toLocaleString(),
    createdAtValue: Date.now(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Placement Preparation',
    body: 'Complete React Router.',
    category: 'Study',
    color: '#d8e8ff',
    pinned: false,
    favorite: true,
    createdAt: new Date().toLocaleString(),
    createdAtValue: Date.now() - 60000,
  },
]

function getSavedNotes() {
  const savedNotes = localStorage.getItem(storageKey)
  return savedNotes ? JSON.parse(savedNotes) : starterNotes
}

function App() {
  const [notes, setNotes] = useState(getSavedNotes)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortOrder, setSortOrder] = useState('newest')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem(themeKey) === 'dark',
  )

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(notes))
  }, [notes])

  useEffect(() => {
    localStorage.setItem(themeKey, darkMode ? 'dark' : 'light')
  }, [darkMode])

  function handleAddNote(noteData) {
    const now = new Date()
    const newNote = {
      id: crypto.randomUUID(),
      ...noteData,
      pinned: false,
      favorite: false,
      createdAt: now.toLocaleString(),
      createdAtValue: now.getTime(),
    }

    setNotes((currentNotes) => [newNote, ...currentNotes])
  }

  function handleDeleteNote(noteId) {
    setNotes((currentNotes) => currentNotes.filter((note) => note.id !== noteId))
  }

  function handleEditNote(noteId, updatedFields) {
    setNotes((currentNotes) =>
      currentNotes.map((note) =>
        note.id === noteId ? { ...note, ...updatedFields } : note,
      ),
    )
  }

  function handleTogglePin(noteId) {
    setNotes((currentNotes) =>
      currentNotes.map((note) =>
        note.id === noteId ? { ...note, pinned: !note.pinned } : note,
      ),
    )
  }

  function handleToggleFavorite(noteId) {
    setNotes((currentNotes) =>
      currentNotes.map((note) =>
        note.id === noteId ? { ...note, favorite: !note.favorite } : note,
      ),
    )
  }

  const filteredNotes = useMemo(() => {
    const normalizedSearch = searchTerm.toLowerCase()

    return notes
      .filter((note) => {
        const matchesSearch =
          note.title.toLowerCase().includes(normalizedSearch) ||
          note.body.toLowerCase().includes(normalizedSearch) ||
          note.category.toLowerCase().includes(normalizedSearch)

        const matchesCategory =
          categoryFilter === 'All' || note.category === categoryFilter

        return matchesSearch && matchesCategory
      })
      .sort((firstNote, secondNote) => {
        if (firstNote.pinned !== secondNote.pinned) {
          return firstNote.pinned ? -1 : 1
        }

        return sortOrder === 'newest'
          ? secondNote.createdAtValue - firstNote.createdAtValue
          : firstNote.createdAtValue - secondNote.createdAtValue
      })
  }, [notes, searchTerm, sortOrder, categoryFilter])

  const pinnedCount = notes.filter((note) => note.pinned).length

  return (
    <main className={darkMode ? 'app dark' : 'app'}>
      <div className="app-shell">
        <Header
          notesCount={notes.length}
          pinnedCount={pinnedCount}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((currentMode) => !currentMode)}
        />

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          categoryFilter={categoryFilter}
          onCategoryFilterChange={setCategoryFilter}
        />

        <AddNote onAddNote={handleAddNote} />

        <NotesList
          notes={filteredNotes}
          onDeleteNote={handleDeleteNote}
          onEditNote={handleEditNote}
          onTogglePin={handleTogglePin}
          onToggleFavorite={handleToggleFavorite}
        />
      </div>
    </main>
  )
}

export default App
