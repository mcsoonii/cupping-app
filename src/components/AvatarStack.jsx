import { avatarBackgrounds } from '../data/mockData.js';

export function Avatar({ initials, index = 0, overlap = false }) {
  return (
    <div className="avatar" style={{ background: avatarBackgrounds[index % avatarBackgrounds.length], marginLeft: overlap && index > 0 ? -7 : 0 }}>
      {initials}
    </div>
  );
}

export function AvatarStack({ people }) {
  return (
    <div className="avatar-stack">
      {people.slice(0, 4).map((initials, index) => (
        <Avatar key={`${initials}-${index}`} initials={initials} index={index} overlap />
      ))}
    </div>
  );
}
