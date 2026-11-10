
import ChatMessage from './ChatMessage.jsx'

function ChatMessages(props) {
  const chatMessages = props.chatMessages

  const chatMessageComponents = chatMessages.map((chatMessage, index) => {
    return (
      <ChatMessage
        key={index}
        chatMessage={chatMessage}
      />
    )
  })

  return (
    <>
      {chatMessageComponents}
    </>
  )
}

export default ChatMessages
