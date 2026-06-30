import Note from './Note.jsx'

function NotesList({
  notes,
  onDeleteNote,
  onEditNote,
  onTogglePin,
  onToggleFavorite,
}) {
  if (notes.length === 0) {
    return (
      <section className="empty-state">
        <h2>No notes found</h2>
        <p>Add a new note or change your search filters.</p>
      </section>
    )
  }

  return (
    <section className="notes-grid" aria-label="Notes list">
      {notes.map((note) => (
        <Note
          key={note.id}
          note={note}
          onDeleteNote={onDeleteNote}
          onEditNote={onEditNote}
          onTogglePin={onTogglePin}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  )
}

export default NotesList
