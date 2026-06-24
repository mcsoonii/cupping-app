import { ChatBubble } from '../components/ChatBubble.jsx';
import { MessageBar } from './ChatScreen.jsx';

export function ThreadScreen({ thread, users, currentUser, blindLocked = false, sendError = '', onClearSendError, onSendMessage }) {
  if (!thread) {
    return (
      <div className="chat-screen">
        <section className="panel thread-summary">
          <div>
            <h2>Sample discussion</h2>
            <p>This class thread is being prepared.</p>
          </div>
        </section>
        <div className="chat-list">
          <section className="panel analytics-panel">
            <div className="section-label in-panel">Access pending</div>
            <p>Only invited class participants will be able to read and write messages here.</p>
          </section>
        </div>
        <MessageBar placeholder={`Reply as ${currentUser.displayName}...`} />
      </div>
    );
  }

  return (
    <div className="chat-screen">
      <section className="panel thread-summary">
        <div>
          <h2>Sample {thread.sampleId}</h2>
          <p>{blindLocked ? 'Blind-safe discussion locked until reveal' : 'Sample-specific discussion'}</p>
        </div>
        {!blindLocked && thread.avg && <strong>{thread.avg.toFixed(1)}<span>class avg</span></strong>}
        {!blindLocked && thread.scores && (
          <div className="score-strip">
            {thread.scores.map(([name, score]) => <span key={name}><b>{score.toFixed(1)}</b>{name}</span>)}
          </div>
        )}
      </section>
      <div className="chat-list">
        {blindLocked
          ? (
            <section className="panel analytics-panel">
              <div className="section-label in-panel">Blind mode active</div>
              <p>Sample scores and identifying discussion are hidden until reveal.</p>
            </section>
          )
          : thread.messages.map((message, index) => <ChatBubble key={message.id || `${message.time}-${index}`} message={message} index={index} users={users} currentUser={currentUser} />)}
      </div>
      {blindLocked
        ? (
          <div className="message-bar locked">
            <p>Sample discussion opens after reveal.</p>
          </div>
        )
        : <MessageBar placeholder={`Reply as ${currentUser.displayName}...`} error={sendError} onClearError={onClearSendError} onSend={onSendMessage} />}
    </div>
  );
}
