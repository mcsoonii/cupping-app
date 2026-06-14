import { ChatBubble } from '../components/ChatBubble.jsx';
import { MessageBar } from './ChatScreen.jsx';

const threadMessages = [
  { user: 'James T.', initials: 'JT', text: 'B is the Yirgacheffe Kochere. Natural process, 2200m.', time: '14:10', self: false },
  { user: 'Mei L.', initials: 'ML', text: 'That explains the intensity - jasmine and bergamot layering.', time: '14:14', self: false },
  { user: 'You', initials: 'Y', text: 'Scored 86.5 - best of the session.', time: '14:16', self: true },
];

export function ThreadScreen() {
  return (
    <div className="chat-screen">
      <section className="panel thread-summary">
        <div>
          <h2>Sample B</h2>
          <p>All participant scores</p>
        </div>
        <strong>86.3<span>class avg</span></strong>
        <div className="score-strip">
          {[['JT', 87.0], ['ML', 88.0], ['Y', 86.5], ['SC', 83.5]].map(([name, score]) => <span key={name}><b>{score.toFixed(1)}</b>{name}</span>)}
        </div>
      </section>
      <div className="chat-list">
        {threadMessages.map((message, index) => <ChatBubble key={`${message.time}-${index}`} message={message} index={index} />)}
      </div>
      <MessageBar placeholder="Reply about Sample B..." />
    </div>
  );
}
