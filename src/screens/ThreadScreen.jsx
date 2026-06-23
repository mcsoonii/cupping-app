import { ChatBubble } from '../components/ChatBubble.jsx';
import { MessageBar } from './ChatScreen.jsx';

export function ThreadScreen({ thread, users, currentUser, blindLocked = false }) {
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
          : thread.messages.map((message, index) => <ChatBubble key={`${message.time}-${index}`} message={message} index={index} users={users} currentUser={currentUser} />)}
      </div>
      <MessageBar placeholder={`Reply as ${currentUser.displayName}...`} />
    </div>
  );
}
