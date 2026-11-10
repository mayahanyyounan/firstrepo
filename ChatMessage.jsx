
function ChatMessage(props) {
  const chatMessage = props.chatMessage

  return (
    <div className="comment">
      <div className="avatar">
        {chatMessage.sender[0].toUpperCase()}
      </div>

      <div className="comment-content">
        <h4>{chatMessage.sender}</h4>
        <p>{chatMessage.message}</p>
        <p>❤️ {chatMessage.likes}</p>
      </div>
    </div>
  )
}

export default ChatMessage
