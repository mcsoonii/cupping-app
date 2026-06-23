import { ChatBubble } from '../components/ChatBubble.jsx';

export function ChatScreen({ chatRoom, sampleThreads, users, currentUser, onOpenThread }) {
  if (!chatRoom) {
    return (
      <div className="chat-screen">
        <section className="chat-context">
          <span>Main class room</span>
          <h2>Class room unavailable</h2>
          <p>This class chat room is being prepared.</p>
        </section>
        <div className="chat-list">
          <div className="pinned-message">
            <span>Access pending</span>
            <p>Only invited class participants will be able to read and write messages here.</p>
          </div>
        </div>
        <MessageBar placeholder={`Message as ${currentUser.displayName}...`} />
      </div>
    );
  }

  const threads = Object.values(sampleThreads).filter((thread) => thread.classId === chatRoom.classId);
  const pinnedAuthor = users[chatRoom.pinned?.userId];

  return (
    <div className="chat-screen">
      <section className="chat-context">
        <span>Main class room</span>
        <h2>{chatRoom.title}</h2>
        <p>Session discussion, host calibration notes, and class-wide timing context.</p>
      </section>
      <div className="chat-list">
        {chatRoom.pinned && (
          <div className="pinned-message">
            <span>Host notice</span>
            <p>{chatRoom.pinned.text}</p>
            <em>{pinnedAuthor?.displayName || 'Host'} · {chatRoom.pinned.time}</em>
          </div>
        )}
        {chatRoom.messages.map((message, index) => <ChatBubble key={`${message.time}-${index}`} message={message} index={index} users={users} currentUser={currentUser} />)}
        {threads.map((thread) => (
          <button key={thread.id} className="thread-link" type="button" onClick={() => onOpenThread(thread.id)}>
            <strong>{thread.sampleId}</strong>
            <span><b>{thread.title}</b><em>{thread.participants} participants · inside this class</em></span>
            <i>&gt;</i>
          </button>
        ))}
      </div>
      <MessageBar placeholder={`Message as ${currentUser.displayName}...`} />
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
