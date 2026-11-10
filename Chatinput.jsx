
import { useState } from 'react'

function Chatinput(props) {
  const [message, setMessage] = useState('')

  function addMessage() {
    if (message.trim() === '') {
      return
    }

    props.onSend(message)
    setMessage('')
  }

  return (
    <>
      <input placeholder="Write a comment..." size={30} value={message} onChange={(e) => setMessage(e.target.value)}/>
      <button onClick={addMessage}>Post</button>
    </>
  )
}

export default Chatinput
