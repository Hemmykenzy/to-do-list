import React, { useState, useEffect } from 'react'

const CardModal = ({ card, onSave, onDelete, onClose }) => {
  const [title, setTitle] = useState(card.title)
  const [description, setDescription] = useState(card.description || '')
  const [label, setLabel] = useState(card.label || '')
  const [dueDate, setDueDate] = useState(card.dueDate || '')

  useEffect(() => {
    setTitle(card.title)
    setDescription(card.description || '')
    setLabel(card.label || '')
    setDueDate(card.dueDate || '')
  }, [card])

  const handleSave = () => {
    if (!title.trim()) {
      alert("Card title cannot be empty")
      return
    }
    onSave({ title, description, label, dueDate })
    onClose()
  }

  const handleDelete = () => {
    onDelete()
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Card</h2>
          <button className="close-modal" onClick={onClose}>&times;</button>
        </div>
        
        <div className="modal-body">
          <input
            type="text"
            placeholder="Card title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="modal-input"
          />
          
          <textarea
            placeholder="Add a more detailed description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="modal-textarea"
          />
          
          <div className="modal-field">
            <label>Label:</label>
            <select 
              value={label} 
              onChange={(e) => setLabel(e.target.value)}
              className="modal-select"
            >
              <option value="">None</option>
              <option value="design">Design</option>
              <option value="development">Development</option>
              <option value="review">Review</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
          
          <div className="modal-field">
            <label>Due Date:</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="modal-input"
            />
          </div>
        </div>
        
        <div className="modal-actions">
          <button className="btn btn-danger" onClick={handleDelete}>
            Delete Card
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}

export default CardModal
