import { ChatBubble } from '../components/ChatBubble.jsx';

export function ChatScreen({ messages, onNavigate }) {
  return (
    <div className="chat-screen">
      <div className="chat-list">
        {messages.map((message, index) => <ChatBubble key={`${message.time}-${index}`} message={message} index={index} />)}
        <button className="thread-link" type="button" onClick={() => onNavigate('thread')}>
          <strong>B</strong>
          <span><b>Sample B discussion</b><em>4 participants · tap to view</em></span>
          <i>&gt;</i>
        </button>
      </div>
      <MessageBar placeholder="Message the class..." />
    </div>
  );
}

export function MessageBar({ placeholder }) {
  return (
    <div className="message-bar">
      <div>{placeholder}</div>
      <button type="button" aria-label="Send">-&gt;</button>
    </div>
  );
}
