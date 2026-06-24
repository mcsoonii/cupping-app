import { ChatBubble } from '../components/ChatBubble.jsx';

export function ChatScreen({ chatRoom, sampleThreads, users, currentUser, sendError = '', onClearSendError, onOpenThread, onSendMessage }) {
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
        {chatRoom.messages.map((message, index) => <ChatBubble key={message.id || `${message.time}-${index}`} message={message} index={index} users={users} currentUser={currentUser} />)}
        {threads.map((thread) => (
          <button key={thread.id} className="thread-link" type="button" onClick={() => onOpenThread(thread.id)}>
            <strong>{thread.sampleId}</strong>
            <span><b>{thread.title}</b><em>{thread.participants} participants · inside this class</em></span>
            <i>&gt;</i>
          </button>
        ))}
      </div>
      <MessageBar placeholder={`Message as ${currentUser.displayName}...`} error={sendError} onClearError={onClearSendError} onSend={onSendMessage} />
    </div>
  );
}

export function MessageBar({ placeholder, error = '', onClearError, onSend }) {
  async function handleSubmit(event) {
    event.preventDefault();
    onClearError?.();

    const form = event.currentTarget;
    const input = form.elements.message;
    const text = input.value.trim();
    if (!text || !onSend) return;

    try {
      await onSend(text);
      input.value = '';
    } catch {
      // Keep the typed message; the parent handler owns the visible error state.
    }
  }

  return (
    <form className="message-bar" onSubmit={handleSubmit}>
      <input name="message" placeholder={placeholder} disabled={!onSend} autoComplete="off" onChange={onClearError} aria-invalid={Boolean(error)} aria-describedby={error ? 'message-bar-error' : undefined} />
      <button type="submit" aria-label="Send" disabled={!onSend}>-&gt;</button>
      {error && <em id="message-bar-error" className="message-bar-error">{error}</em>}
    </form>
  );
}
