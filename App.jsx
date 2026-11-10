
import { useState } from 'react'
import Chatinput from './Chatinput.jsx'
import ChatMessages from './ChatMessages.jsx'
import './App.css'

function App() {
  const [chatMessages, setChatMessages] = useState([
    { message: "Great explanation of components", sender: "Sara", likes: 5 },
    { message: "Props finally make sense to me", sender: "Omar", likes: 2 },
    { message: "Can we do a lab on useState next week?", sender: "Ali", likes: 7 },
    { message: "Thanks for the lab", sender: "You", likes: 0 }
  ])

  function addMessage(message) {
    setChatMessages([
      ...chatMessages,
      { message: message, sender: "You", likes: 0 }
    ])
  }

  return (
    <>
      <h2>Comments ({chatMessages.length})</h2>
      <Chatinput onSend={addMessage} />
      <ChatMessages chatMessages={chatMessages} />
    </>
  )
}

export default App
