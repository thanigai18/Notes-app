import { useState } from 'react'

const colorOptions = [
  { label: 'Yellow', value: '#fff4b8' },
  { label: 'Mint', value: '#c9f7df' },
  { label: 'Blue', value: '#d8e8ff' },
  { label: 'Pink', value: '#ffd8e8' },
]

function AddNote({ onAddNote }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [category, setCategory] = useState('Study')
  const [color, setColor] = useState(colorOptions[0].value)

  const characterCount = body.length

  function handleSubmit(event) {
    event.preventDefault()

    if (!title.trim() || !body.trim()) {
      return
    }

    onAddNote({
      title: title.trim(),
      body: body.trim(),
      category,
      color,
    })

    setTitle('')
    setBody('')
    setCategory('Study')
    setColor(colorOptions[0].value)
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          <span>Title</span>
          <input
            type="text"
            placeholder="Note title..."
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength="60"
          />
        </label>

        <label>
          <span>Category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="Study">Study</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
          </select>
        </label>
      </div>

      <label>
        <span>Note</span>
        <textarea
          placeholder="Enter your note..."
          value={body}
          onChange={(event) => setBody(event.target.value)}
          maxLength="280"
        />
      </label>

      <div className="form-footer">
        <div className="color-picker" aria-label="Choose note color">
          {colorOptions.map((option) => (
            <button
              aria-label={option.label}
              className={color === option.value ? 'swatch active' : 'swatch'}
              key={option.value}
              onClick={() => setColor(option.value)}
              style={{ backgroundColor: option.value }}
              type="button"
            />
          ))}
        </div>

        <p>{characterCount}/280 characters</p>
        <button className="primary-button" type="submit">
          Add Note
        </button>
      </div>
    </form>
  )
}

export default AddNote
