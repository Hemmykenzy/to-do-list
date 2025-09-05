import React from 'react'
import Column from './Column'

const Board = ({ boards, setBoards }) => {
  const addBoard = () => {
    const title = prompt("Enter list title:")
    if (title) {
      const newBoard = {
        id: Date.now(),
        title,
        cards: []
      }
      setBoards([...boards, newBoard])
    }
  }

  return (
    <div className="boards-container">
      {boards.map(board => (
        <Column 
          key={board.id} 
          board={board} 
          boards={boards}
          setBoards={setBoards}
        />
      ))}
      <div className="add-list" onClick={addBoard}>
        <i className="fas fa-plus"></i> Add another list
      </div>
    </div>
  )
}

export default Board
