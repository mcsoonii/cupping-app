import { Avatar } from './AvatarStack.jsx';

export function ChatBubble({ message, index, users = {}, currentUser }) {
  const author = users[message.userId] || message;
  const self = message.userId ? message.userId === currentUser?.id : message.self;

  return (
    <div className={`chat-bubble-row ${self ? 'self' : ''}`}>
      {!self && <Avatar initials={author.initials} index={index} />}
      <div className="chat-bubble-wrap">
        {!self && <div className="chat-user">{author.displayName || author.user}</div>}
        <div className="chat-bubble">{message.text}</div>
        <div className="chat-time">{message.time}</div>
      </div>
    </div>
  );
}
