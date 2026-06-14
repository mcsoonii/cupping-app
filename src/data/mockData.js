export const classes = [
  { id: 'c1', name: 'Ethiopia Natural · Lot 12A', host: 'James T.', date: 'Today · 14:00', status: 'active', samples: 6, done: 3, parts: ['JT', 'ML', 'AP', 'SC'], role: 'participant' },
  { id: 'c2', name: 'Brazil Washed vs Natural', host: 'You', date: 'Jun 18 · 10:00', status: 'upcoming', samples: 4, done: 0, parts: ['Y', 'MR', 'EV'], role: 'host' },
  { id: 'c3', name: 'Kenya AA Cooperative', host: 'Mei L.', date: 'Jun 5', status: 'past', samples: 8, done: 8, parts: ['ML', 'Y', 'CS', 'AK', 'TB'], role: 'participant', avg: 87.2 },
];

export const samples = [
  { id: 'A', status: 'complete', score: 84.25, flavors: ['Blueberry', 'Caramel'] },
  { id: 'B', status: 'complete', score: 86.5, flavors: ['Black Cherry', 'Dark Chocolate'] },
  { id: 'C', status: 'active', score: null, flavors: [] },
  { id: 'D', status: 'pending', score: null },
  { id: 'E', status: 'pending', score: null },
  { id: 'F', status: 'pending', score: null },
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

export const messages = [
  { user: 'Mei L.', initials: 'ML', text: 'Strong floral notes on B. Jasmine forward with bergamot.', time: '14:12', self: false },
  { user: 'Arjun P.', initials: 'AP', text: 'Agree - also getting blackcurrant.', time: '14:13', self: false },
  { user: 'You', initials: 'Y', text: 'Dark chocolate in the aftertaste. Nice depth.', time: '14:15', self: true },
  { user: 'Sofia C.', initials: 'SC', text: 'B feels unbalanced - high acidity for a natural.', time: '14:16', self: false },
  { user: 'James T.', initials: 'JT', text: 'High-altitude natural - acidity is characteristic. Calibrate.', time: '14:18', self: false },
  { user: 'Mei L.', initials: 'ML', text: 'Fair. Moving to C now.', time: '14:20', self: false },
];

export const history = [
  { name: 'Kenya AA Cooperative', date: 'Jun 5', samples: 8, avg: 87.2, role: 'participant' },
  { name: 'Colombia Honey Process', date: 'May 28', samples: 6, avg: 83.8, role: 'participant' },
  { name: 'Washed vs Natural Study', date: 'May 15', samples: 10, avg: 85.1, role: 'host' },
  { name: 'Ethiopian Heirloom Review', date: 'Apr 30', samples: 7, avg: 88.4, role: 'participant' },
  { name: 'Costa Rica Micro-Lots', date: 'Apr 18', samples: 5, avg: 82.6, role: 'participant' },
];

export const avatarBackgrounds = ['#3a4828', '#482e1a', '#1f3848', '#3a2848', '#482e1a'];
