import React from 'react'
import Card from './Card'

const Column = ({ board, boards, setBoards }) => {
  const addNewCard = () => {
    const title = prompt('Enter card title:')
    if (title) {
      const newCard = {
        id: Date.now(),
        title,
        description: "",
        label: "",
        dueDate: "",
        createdAt: new Date().toISOString()
      }
      const updatedBoards = boards.map(b => 
        b.id === board.id 
          ? { ...b, cards: [...b.cards, newCard] }
          : b
      )
      setBoards(updatedBoards)
    }
  }

  return (
    <div className="board">
      <div className="board-header">
        <span>{board.title}</span>
        <div className="board-header-actions">
          <i className="fas fa-plus" onClick={addNewCard}></i>
          <i className="fas fa-ellipsis-h"></i>
        </div>
      </div>
      <div className="cards-container">
        {board.cards.map(card => (
          <Card 
            key={card.id} 
            card={card} 
            boardId={board.id}
            boards={boards}
            setBoards={setBoards}
          />
        ))}
      </div>
      <div className="add-card" onClick={addNewCard}>
        <i className="fas fa-plus"></i> Add another card
      </div>
    </div>
  )
}

export default Column
