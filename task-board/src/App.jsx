import { useState, useEffect } from 'react'
import Header from './components/Header'
import Board from './components/Board'
import './App.css'

function App() {
  const [boards, setBoards] = useState([
    {
      id: 1,
      title: "To Do",
      cards: [
        { 
          id: 101, 
          title: "Design homepage layout", 
          description: "Create wireframes and mockups for the homepage",
          label: "design",
          dueDate: "2023-11-15",
          comments: 3
        },
        { 
          id: 102, 
          title: "Create responsive navbar", 
          description: "Implement a mobile-friendly navigation bar",
          label: "development",
          dueDate: "2023-11-10",
          attachments: 2
        }
      ]
    },
    {
      id: 2,
      title: "In Progress",
      cards: [
        { 
          id: 201, 
          title: "Implement user authentication", 
          description: "Set up login and registration functionality",
          label: "development",
          dueDate: "2023-11-20",
          progress: "2/5"
        }
      ]
    },
    {
      id: 3,
      title: "Done",
      cards: [
        { 
          id: 301, 
          title: "Set up development environment", 
          description: "Install and configure all necessary tools",
          completed: true,
          dueDate: "2023-11-05"
        }
      ]
    }
  ])

  // ✅ Load saved boards from localStorage (if any)
  useEffect(() => {
    const savedBoards = localStorage.getItem('taskBoard')
    if (savedBoards) {
      setBoards(JSON.parse(savedBoards))
    }
  }, [])

  // ✅ Auto-save to localStorage whenever boards change
  useEffect(() => {
    localStorage.setItem('taskBoard', JSON.stringify(boards))
  }, [boards])

  // Manual save button
  const saveToLocalStorage = () => {
    localStorage.setItem('taskBoard', JSON.stringify(boards))
    alert('Board saved successfully!')
  }

  // Reset board to defaults
  const resetBoard = () => {
    if (confirm('Are you sure you want to reset the board? All data will be lost.')) {
      localStorage.removeItem('taskBoard')
      window.location.reload()
    }
  }

  return (
    <div className="app">
      <Header onSave={saveToLocalStorage} onReset={resetBoard} />
      <Board boards={boards} setBoards={setBoards} />
    </div>
  )
}

export default App
