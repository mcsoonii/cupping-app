import { Avatar } from './AvatarStack.jsx';

export function ChatBubble({ message, index }) {
  return (
    <div className={`chat-bubble-row ${message.self ? 'self' : ''}`}>
      {!message.self && <Avatar initials={message.initials} index={index} />}
      <div className="chat-bubble-wrap">
        {!message.self && <div className="chat-user">{message.user}</div>}
        <div className="chat-bubble">{message.text}</div>
        <div className="chat-time">{message.time}</div>
      </div>
    </div>
  );
}
