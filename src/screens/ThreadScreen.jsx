import { ChatBubble } from '../components/ChatBubble.jsx';
import { MessageBar } from './ChatScreen.jsx';

export function ThreadScreen({ thread, users, currentUser }) {
  return (
    <div className="chat-screen">
      <section className="panel thread-summary">
        <div>
          <h2>Sample {thread.sampleId}</h2>
          <p>Sample-specific discussion</p>
        </div>
        {thread.avg && <strong>{thread.avg.toFixed(1)}<span>class avg</span></strong>}
        {thread.scores && (
          <div className="score-strip">
            {thread.scores.map(([name, score]) => <span key={name}><b>{score.toFixed(1)}</b>{name}</span>)}
          </div>
        )}
      </section>
      <div className="chat-list">
        {thread.messages.map((message, index) => <ChatBubble key={`${message.time}-${index}`} message={message} index={index} users={users} currentUser={currentUser} />)}
      </div>
      <MessageBar placeholder={`Reply as ${currentUser.displayName}...`} />
    </div>
  );
}
