import React from 'react'

const Header = ({ onSave, onReset }) => {
  return (
    <header className="header">
      <div className="logo">
        <i className="fab fa-trello"></i>
        <h1>Task Board</h1>
      </div>
      <div className="user-actions">
        <button onClick={onSave}>
          <i className="fas fa-save"></i> Save Board
        </button>
        <button onClick={onReset}>
          <i className="fas fa-trash"></i> Reset Board
        </button>
      </div>
    </header>
  )
}

export default Header
