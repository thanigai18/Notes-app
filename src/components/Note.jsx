import { useState } from 'react'

function Note({
  note,
  onDeleteNote,
  onEditNote,
  onTogglePin,
  onToggleFavorite,
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(note.title)
  const [draftBody, setDraftBody] = useState(note.body)

  function handleSave() {
    if (!draftTitle.trim() || !draftBody.trim()) {
      return
    }

    onEditNote(note.id, {
      title: draftTitle.trim(),
      body: draftBody.trim(),
    })
    setIsEditing(false)
  }

  function handleCancel() {
    setDraftTitle(note.title)
    setDraftBody(note.body)
    setIsEditing(false)
  }

  return (
    <article className="note-card" style={{ backgroundColor: note.color }}>
      <div className="note-card-top">
        <span className="category">{note.category}</span>
        <div className="icon-actions">
          <button
            aria-label={note.favorite ? 'Remove favorite' : 'Mark favorite'}
            className={note.favorite ? 'icon-button active' : 'icon-button'}
            type="button"
            onClick={() => onToggleFavorite(note.id)}
          >
            {note.favorite ? 'Favorite' : 'Star'}
          </button>
          <button
            aria-label={note.pinned ? 'Unpin note' : 'Pin note'}
            className={note.pinned ? 'icon-button active' : 'icon-button'}
            type="button"
            onClick={() => onTogglePin(note.id)}
          >
            {note.pinned ? 'Pinned' : 'Pin'}
          </button>
        </div>
      </div>

      {isEditing ? (
        <div className="edit-area">
          <input
            value={draftTitle}
            onChange={(event) => setDraftTitle(event.target.value)}
            maxLength="60"
          />
          <textarea
            value={draftBody}
            onChange={(event) => setDraftBody(event.target.value)}
            maxLength="280"
          />
          <p>{draftBody.length}/280 characters</p>
        </div>
      ) : (
        <>
          <h2>{note.title}</h2>
          <p className="note-body">{note.body}</p>
        </>
      )}

      <p className="date-line">Created: {note.createdAt}</p>

      <div className="note-actions">
        {isEditing ? (
          <>
            <button type="button" onClick={handleSave}>
              Save
            </button>
            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          </>
        ) : (
          <button type="button" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        )}
        <button className="danger-button" type="button" onClick={() => onDeleteNote(note.id)}>
          Delete
        </button>
      </div>
    </article>
  )
}

export default Note
