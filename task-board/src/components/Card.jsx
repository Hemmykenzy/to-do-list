import React, { useState } from 'react'
import CardModal from './CardModal'

const Card = ({ card, boardId, boards, setBoards }) => {
  const [showModal, setShowModal] = useState(false)

  const handleCardClick = () => setShowModal(true)

  const handleSave = (updatedCard) => {
    const updatedBoards = boards.map(board => {
      if (board.id === boardId) {
        return {
          ...board,
          cards: board.cards.map(c => 
            c.id === card.id ? { ...c, ...updatedCard } : c
          )
        }
      }
      return board
    })
    setBoards(updatedBoards)
  }

  const handleDelete = () => {
    const updatedBoards = boards.map(board => {
      if (board.id === boardId) {
        return {
          ...board,
          cards: board.cards.filter(c => c.id !== card.id)
        }
      }
      return board
    })
    setBoards(updatedBoards)
  }

  return (
    <>
      <div className="card" onClick={handleCardClick}>
        <div className="card-title">{card.title}</div>
        <div className="card-details">
          {card.label && (
            <span className={`card-label label-${card.label}`}>
              {card.label}
            </span>
          )}
          {card.dueDate && (
            <span className="due-date">
              <i className="far fa-clock"></i> {new Date(card.dueDate).toLocaleDateString()}
            </span>
          )}
          {card.comments > 0 && (
            <span><i className="far fa-comment"></i> {card.comments}</span>
          )}
          {card.attachments > 0 && (
            <span><i className="fas fa-paperclip"></i> {card.attachments}</span>
          )}
          {card.progress && (
            <span><i className="far fa-check-circle"></i> {card.progress}</span>
          )}
          {card.completed && (
            <span><i className="far fa-check-circle"></i> Done</span>
          )}
        </div>
      </div>
      
      {showModal && (
        <CardModal
          card={card}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  )
}

export default Card
