export const users = {
  u1: { id: 'u1', emailOrPhone: 'james@example.com', displayName: 'James T.', country: 'United Kingdom', experienceLevel: 'Q Grader', profileImage: null, initials: 'JT' },
  u2: { id: 'u2', emailOrPhone: 'mei@example.com', displayName: 'Mei L.', country: 'South Korea', experienceLevel: 'Advanced', profileImage: null, initials: 'ML' },
  u3: { id: 'u3', emailOrPhone: 'arjun@example.com', displayName: 'Arjun P.', country: 'India', experienceLevel: 'Intermediate', profileImage: null, initials: 'AP' },
  u4: { id: 'u4', emailOrPhone: 'sofia@example.com', displayName: 'Sofia C.', country: 'Colombia', experienceLevel: 'Advanced', profileImage: null, initials: 'SC' },
  u5: { id: 'u5', emailOrPhone: 'you@example.com', displayName: 'You', country: 'United States', experienceLevel: 'Intermediate', profileImage: null, initials: 'Y' },
};

export const classes = [
  { id: 'c1', sessionId: 's1', chatRoomId: 'chat-c1', inviteCode: 'LOT12A', name: 'Ethiopia Natural · Lot 12A', hostUserId: 'u1', date: 'Today · 14:00', status: 'active', samples: 6, done: 3, participants: ['u1', 'u2', 'u3', 'u4', 'u5'], role: 'participant' },
  { id: 'c2', sessionId: 's2', chatRoomId: 'chat-c2', inviteCode: 'BRZ624', name: 'Brazil Washed vs Natural', hostUserId: 'u5', date: 'Jun 18 · 10:00', status: 'upcoming', samples: 4, done: 0, participants: ['u5'], role: 'host' },
  { id: 'c3', sessionId: 's3', chatRoomId: 'chat-c3', inviteCode: 'KENYAA', name: 'Kenya AA Cooperative', hostUserId: 'u2', date: 'Jun 5', status: 'past', samples: 8, done: 8, participants: ['u2', 'u5', 'u4', 'u3'], role: 'participant', avg: 87.2 },
];

export const samples = [
  { id: 'A', threadId: 'thread-c1-A', status: 'complete', score: 84.25, flavors: ['Blueberry', 'Caramel'] },
  { id: 'B', threadId: 'thread-c1-B', status: 'complete', score: 86.5, flavors: ['Black Cherry', 'Dark Chocolate'] },
  { id: 'C', threadId: 'thread-c1-C', status: 'active', score: null, flavors: [] },
  { id: 'D', threadId: 'thread-c1-D', status: 'pending', score: null },
  { id: 'E', threadId: 'thread-c1-E', status: 'pending', score: null },
  { id: 'F', threadId: 'thread-c1-F', status: 'pending', score: null },
];

export const attrs = [
  { id: 'fragrance', label: 'Fragrance / Aroma' },
  { id: 'flavor', label: 'Flavor' },
  { id: 'aftertaste', label: 'Aftertaste' },
  { id: 'acidity', label: 'Acidity', qualities: ['Crisp', 'Bright', 'Tart', 'Winey', 'Soft'] },
  { id: 'body', label: 'Body', qualities: ['Thin', 'Silky', 'Round', 'Full', 'Heavy'] },
  { id: 'balance', label: 'Balance' },
  { id: 'overall', label: 'Overall' },
];

export const timerPresets = [
  { id: 'prep', label: 'Setup', detail: 'Prepare cups and rinse', duration: 180 },
  { id: 'pour', label: 'Pour Start', detail: 'Water on grounds', duration: 240 },
  { id: 'break', label: 'Break', detail: 'Crust break window', duration: 60 },
  { id: 'first', label: 'First Taste', detail: 'Hot evaluation pass', duration: 480 },
  { id: 'later', label: 'Later Check', detail: 'Warm and cooling passes', duration: 600 },
];

export const classChatRooms = {
  'chat-c1': {
    id: 'chat-c1',
    classId: 'c1',
    title: 'Ethiopia Natural · Lot 12A',
    pinned: {
      userId: 'u1',
      text: 'Host note: stay blind through Sample F. Use sample threads for cup-specific defects and calibration notes.',
      time: '14:05',
    },
    messages: [
      { userId: 'u2', text: 'Strong floral notes on B. Jasmine forward with bergamot.', time: '14:12' },
      { userId: 'u3', text: 'Agree - also getting blackcurrant.', time: '14:13' },
      { userId: 'u5', text: 'Dark chocolate in the aftertaste. Nice depth.', time: '14:15' },
      { userId: 'u4', text: 'B feels unbalanced - high acidity for a natural.', time: '14:16' },
      { userId: 'u1', text: 'High-altitude natural - acidity is characteristic. Calibrate.', time: '14:18' },
      { userId: 'u2', text: 'Fair. Moving to C now.', time: '14:20' },
    ],
  },
  'chat-c2': {
    id: 'chat-c2',
    classId: 'c2',
    title: 'Brazil Washed vs Natural',
    pinned: {
      userId: 'u5',
      text: 'Host note: setup details will stay attached to this class before the live session starts.',
      time: '09:42',
    },
    messages: [
      { userId: 'u5', text: 'Invite code is BRZ624. We will compare washed and natural side by side.', time: '09:45' },
    ],
  },
  'chat-c3': {
    id: 'chat-c3',
    classId: 'c3',
    title: 'Kenya AA Cooperative',
    pinned: {
      userId: 'u2',
      text: 'Archived class room. Notes remain tied to the original participants.',
      time: 'Jun 5',
    },
    messages: [
      { userId: 'u2', text: 'Final consensus: high clarity, blackcurrant, sparkling acidity.', time: 'Jun 5' },
    ],
  },
};

export const sampleThreads = {
  'thread-c1-A': {
    id: 'thread-c1-A',
    classId: 'c1',
    sampleId: 'A',
    title: 'Sample A discussion',
    participants: 2,
    unread: false,
    messages: [
      { userId: 'u4', text: 'A is softer than expected. Blueberry is there but low intensity.', time: '14:08' },
    ],
  },
  'thread-c1-B': {
    id: 'thread-c1-B',
    classId: 'c1',
    sampleId: 'B',
    title: 'Sample B discussion',
    participants: 4,
    unread: true,
    avg: 86.3,
    scores: [['JT', 87.0], ['ML', 88.0], ['Y', 86.5], ['SC', 83.5]],
    messages: [
      { userId: 'u1', text: 'B is the Yirgacheffe Kochere. Natural process, 2200m.', time: '14:10' },
      { userId: 'u2', text: 'That explains the intensity - jasmine and bergamot layering.', time: '14:14' },
      { userId: 'u5', text: 'Scored 86.5 - best of the session.', time: '14:16' },
    ],
  },
  'thread-c1-C': {
    id: 'thread-c1-C',
    classId: 'c1',
    sampleId: 'C',
    title: 'Sample C discussion',
    participants: 3,
    unread: false,
    messages: [
      { userId: 'u3', text: 'C has a tea-like body so far. Waiting for the cooler pass.', time: '14:24' },
    ],
  },
};

export const history = [
  { name: 'Kenya AA Cooperative', date: 'Jun 5', samples: 8, avg: 87.2, role: 'participant' },
  { name: 'Colombia Honey Process', date: 'May 28', samples: 6, avg: 83.8, role: 'participant' },
  { name: 'Washed vs Natural Study', date: 'May 15', samples: 10, avg: 85.1, role: 'host' },
  { name: 'Ethiopian Heirloom Review', date: 'Apr 30', samples: 7, avg: 88.4, role: 'participant' },
  { name: 'Costa Rica Micro-Lots', date: 'Apr 18', samples: 5, avg: 82.6, role: 'participant' },
];

export const avatarBackgrounds = ['#3a4828', '#482e1a', '#1f3848', '#3a2848', '#482e1a'];
