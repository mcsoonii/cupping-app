export const profileOptions = {
  genderIdentities: ['Prefer not to say', 'Woman', 'Man', 'Non-binary', 'Self-described'],
  ageBands: ['Prefer not to say', '18-24', '25-34', '35-44', '45-54', '55+'],
  languages: ['English', 'Korean', 'Spanish', 'Portuguese', 'Japanese'],
  roles: ['Roaster', 'Barista', 'QC', 'Trainer', 'Cafe owner', 'Enthusiast'],
  experienceLevels: ['Less than 1 year', '1-3 years', '3-5 years', '5+ years'],
  certifications: ['Q Grader', 'SCA training', 'Internal calibration experience', 'None'],
  countries: ['United States', 'South Korea', 'United Kingdom', 'Colombia', 'Japan', 'Brazil', 'Ethiopia', 'Kenya'],
  regionsByCountry: {
    'United States': ['Los Angeles', 'New York', 'Portland', 'Seattle', 'San Francisco'],
    'South Korea': ['Seoul', 'Busan', 'Jeju', 'Daegu'],
    'United Kingdom': ['London', 'Manchester', 'Bristol', 'Edinburgh'],
    Colombia: ['Bogota', 'Huila', 'Nariño', 'Antioquia'],
    Japan: ['Tokyo', 'Osaka', 'Kyoto', 'Fukuoka'],
    Brazil: ['Minas Gerais', 'Sao Paulo', 'Bahia', 'Parana'],
    Ethiopia: ['Addis Ababa', 'Guji', 'Sidama', 'Yirgacheffe'],
    Kenya: ['Nairobi', 'Nyeri', 'Kirinyaga', 'Kiambu'],
  },
};

export const setupOptions = {
  setupProfiles: [
    {
      id: 'home-c40',
      label: 'Home C40',
      grinderBrand: 'Comandante',
      grinderModel: 'C40',
      burrType: 'Conical',
      grindSetting: '25 clicks',
      waterType: 'Bottled',
      waterBrandRecipe: 'Evian',
      waterChemistry: { tds: 290, hardness: 170, alkalinity: 120 },
      coffeeDose: 10.5,
      waterAmount: 150,
      cupCount: 5,
      waterTemperature: 93,
      cupMaterial: 'Ceramic',
      cupVolume: 200,
    },
    {
      id: 'lab-ek43',
      label: 'Lab EK43',
      grinderBrand: 'Mahlkonig',
      grinderModel: 'EK43',
      burrType: 'Flat',
      grindSetting: '8.5',
      waterType: 'Filtered',
      waterBrandRecipe: 'Cafe filtered',
      waterChemistry: { tds: 95, hardness: 60, alkalinity: 35 },
      coffeeDose: 10,
      waterAmount: 150,
      cupCount: 5,
      waterTemperature: 93,
      cupMaterial: 'Porcelain',
      cupVolume: 200,
    },
  ],
  grinderBrands: ['Comandante', 'Mahlkonig', 'Baratza', 'Fellow', 'Timemore', '1Zpresso'],
  grinderModelsByBrand: {
    Comandante: ['C40', 'X25 Trailmaster'],
    Mahlkonig: ['EK43', 'EK43S', 'E80S'],
    Baratza: ['Vario W+', 'Forte BG', 'Encore ESP'],
    Fellow: ['Ode Gen 2', 'Ode Brew Grinder'],
    Timemore: ['Sculptor 078', 'Chestnut C3'],
    '1Zpresso': ['K-Ultra', 'JX-Pro', 'ZP6 Special'],
  },
  waterTypes: ['Bottled', 'Filtered', 'Custom recipe', 'Other'],
  waterRecipes: ['Evian', 'Volvic', 'Third Wave Water', 'Aquacode', 'Cafe filtered', 'Custom 70/40 recipe'],
  favoriteWaterRecipes: ['Cafe filtered', 'Third Wave Water'],
  recentGrindSettings: ['25 clicks', '8.5', 'Medium-fine'],
  recentWaterRecipes: ['Evian', 'Cafe filtered'],
  burrTypes: ['Conical', 'Flat', 'Hybrid', 'Unknown'],
  cupMaterials: ['Ceramic', 'Glass', 'Porcelain', 'Other'],
  cupVolumes: [150, 180, 200, 220, 240],
  dosePresets: [8.25, 10, 10.5, 11, 12],
  waterAmountPresets: [125, 150, 180, 200],
  waterTemperaturePresets: [90, 92, 93, 94, 96],
  cupCountOptions: [3, 4, 5, 6],
  roomTemperaturePresets: [20, 21, 22, 23, 24],
  humidityPresets: [40, 45, 50, 55, 60],
  timingPresets: {
    breakTime: ['+4:00', '+5:00'],
    firstTastingTime: ['+8:00', '+10:00', '+12:00'],
    laterTastingCheckpoints: ['+15:00', '+20:00', '+30:00'],
  },
};

export const sampleMetadataOptions = {
  countries: ['Brazil', 'Colombia', 'Costa Rica', 'Ethiopia', 'Guatemala', 'Honduras', 'Kenya', 'Panama', 'Peru', 'Rwanda'],
  regionsByCountry: {
    Brazil: ['Minas Gerais', 'Cerrado Mineiro', 'Sul de Minas', 'Bahia'],
    Colombia: ['Huila', 'Nariño', 'Tolima', 'Antioquia'],
    Ethiopia: ['Guji', 'Sidama', 'Yirgacheffe', 'Jimma'],
    Kenya: ['Nyeri', 'Kirinyaga', 'Kiambu', 'Embu'],
    Panama: ['Boquete', 'Volcan', 'Renacimiento'],
  },
  varieties: ['Bourbon', 'Caturra', 'Catuaí', 'Gesha', 'Heirloom', 'SL28', 'SL34', 'Typica'],
  processes: ['Washed', 'Natural', 'Honey', 'Pulped natural', 'Anaerobic', 'Carbonic maceration'],
  roastLevels: ['Light', 'Light-medium', 'Medium', 'Medium-dark', 'Dark'],
  storageConditions: ['Sealed valve bag', 'Vacuum sealed', 'Frozen', 'Opened bag', 'Sample jar'],
};

export const users = {
  u1: { id: 'u1', emailOrPhone: 'james@example.com', displayName: 'James T.', country: 'United Kingdom', regionCity: 'London', language: 'English', genderIdentity: 'Prefer not to say', ageBand: '35-44', role: 'Trainer', experienceLevel: '5+ years', certification: 'Q Grader', profileImage: null, initials: 'JT' },
  u2: { id: 'u2', emailOrPhone: 'mei@example.com', displayName: 'Mei L.', country: 'South Korea', regionCity: 'Seoul', language: 'Korean', genderIdentity: 'Woman', ageBand: '25-34', role: 'QC', experienceLevel: '3-5 years', certification: 'SCA training', profileImage: null, initials: 'ML' },
  u3: { id: 'u3', emailOrPhone: 'arjun@example.com', displayName: 'Arjun P.', country: 'India', regionCity: 'Bengaluru', language: 'English', genderIdentity: 'Man', ageBand: '25-34', role: 'Roaster', experienceLevel: '1-3 years', certification: 'Internal calibration experience', profileImage: null, initials: 'AP' },
  u4: { id: 'u4', emailOrPhone: 'sofia@example.com', displayName: 'Sofia C.', country: 'Colombia', regionCity: 'Bogota', language: 'Spanish', genderIdentity: 'Woman', ageBand: '35-44', role: 'Barista', experienceLevel: '3-5 years', certification: 'SCA training', profileImage: null, initials: 'SC' },
  u5: { id: 'u5', emailOrPhone: 'you@example.com', displayName: 'You', country: 'United States', regionCity: 'Los Angeles', language: 'English', genderIdentity: 'Prefer not to say', ageBand: '25-34', role: 'Enthusiast', experienceLevel: '1-3 years', certification: 'Internal calibration experience', profileImage: null, initials: 'Y' },
};

export const classes = [
  { id: 'c1', sessionId: 's1', chatRoomId: 'chat-c1', inviteCode: 'LOT12A', name: 'Ethiopia Natural · Lot 12A', hostUserId: 'u1', adminUserIds: ['u5'], date: 'Today · 14:00', status: 'active', inputLevel: 'standard', samples: 6, done: 3, participants: ['u1', 'u2', 'u3', 'u4', 'u5'], role: 'admin' },
  { id: 'c2', sessionId: 's2', chatRoomId: 'chat-c2', inviteCode: 'BRZ624', name: 'Brazil Washed vs Natural', hostUserId: 'u5', date: 'Jun 18 · 10:00', status: 'upcoming', inputLevel: 'basic', samples: 4, done: 0, participants: ['u5'], role: 'host' },
  { id: 'c3', sessionId: 's3', chatRoomId: 'chat-c3', inviteCode: 'KENYAA', name: 'Kenya AA Cooperative', hostUserId: 'u2', date: 'Jun 5', status: 'past', inputLevel: 'research', samples: 8, done: 8, participants: ['u2', 'u5', 'u4', 'u3'], role: 'participant', avg: 87.2 },
];

const sample = (id, classId, status, score, flavors, metadata) => ({
  id,
  classId,
  threadId: `thread-${classId}-${id}`,
  status,
  score,
  flavors,
  metadata: {
    sampleCode: `${classId.toUpperCase()}-${id}`,
    blindCode: id,
    coffeeName: 'Undisclosed',
    country: '',
    region: '',
    producerFarm: '',
    variety: '',
    process: '',
    harvestYear: '2025',
    roastDate: '',
    roastLevel: '',
    roastBatchId: '',
    shippingDate: '',
    receivedDate: '',
    openedDate: '',
    cuppingDate: '',
    daysOffRoast: null,
    storageCondition: 'Sealed valve bag',
    issueFlag: false,
    ...metadata,
  },
});

export const samplesByClass = {
  c1: [
    sample('A', 'c1', 'complete', 84.25, ['Blueberry', 'Caramel'], { coffeeName: 'Ethiopia Guji Natural', country: 'Ethiopia', region: 'Guji', producerFarm: 'Lot 12A', variety: 'Heirloom', process: 'Natural', roastDate: '2026-06-10', roastLevel: 'Light', roastBatchId: 'R-0610-A', cuppingDate: '2026-06-15', daysOffRoast: 5 }),
    sample('B', 'c1', 'complete', 86.5, ['Black Cherry', 'Dark Chocolate'], { coffeeName: 'Yirgacheffe Kochere', country: 'Ethiopia', region: 'Yirgacheffe', producerFarm: 'Kochere Cooperative', variety: 'Heirloom', process: 'Natural', roastDate: '2026-06-10', roastLevel: 'Light', roastBatchId: 'R-0610-B', cuppingDate: '2026-06-15', daysOffRoast: 5 }),
    sample('C', 'c1', 'active', null, [], { coffeeName: 'Ethiopia Natural Control', country: 'Ethiopia', region: 'Sidama', process: 'Natural', roastDate: '2026-06-11', daysOffRoast: 4 }),
    sample('D', 'c1', 'pending', null, [], { country: 'Ethiopia', process: 'Natural' }),
    sample('E', 'c1', 'pending', null, [], { country: 'Ethiopia', process: 'Natural' }),
    sample('F', 'c1', 'pending', null, [], { country: 'Ethiopia', process: 'Natural' }),
  ],
  c2: [
    sample('A', 'c2', 'pending', null, [], { coffeeName: 'Brazil Washed', country: 'Brazil', region: 'Minas Gerais', process: 'Washed', roastDate: '2026-06-14', roastLevel: 'Medium', roastBatchId: 'BRZ-W-01', daysOffRoast: 4 }),
    sample('B', 'c2', 'pending', null, [], { coffeeName: 'Brazil Natural', country: 'Brazil', region: 'Minas Gerais', process: 'Natural', roastDate: '2026-06-14', roastLevel: 'Medium', roastBatchId: 'BRZ-N-01', daysOffRoast: 4 }),
    sample('C', 'c2', 'pending', null, [], { coffeeName: 'Brazil Pulped Natural', country: 'Brazil', region: 'Cerrado Mineiro', process: 'Pulped natural', roastDate: '2026-06-14', daysOffRoast: 4 }),
    sample('D', 'c2', 'pending', null, [], { coffeeName: 'Brazil Control', country: 'Brazil', region: 'Sul de Minas', process: 'Natural', roastDate: '2026-06-14', daysOffRoast: 4 }),
  ],
  c3: [
    sample('A', 'c3', 'complete', 87.2, ['Blackcurrant', 'Grapefruit'], { coffeeName: 'Kenya AA Cooperative', country: 'Kenya', region: 'Nyeri', process: 'Washed', roastDate: '2026-05-31', daysOffRoast: 5 }),
  ],
};

export const samples = samplesByClass.c1;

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

export const sessionSetups = {
  'c1:u5': {
    classId: 'c1',
    userId: 'u5',
    grinderBrand: 'Comandante',
    grinderModel: 'C40',
    burrType: 'Conical',
    grindSetting: '25 clicks',
    waterType: 'Bottled',
    waterBrandRecipe: 'Evian',
    waterChemistry: { tds: 290, hardness: 170, alkalinity: 120 },
    coffeeDose: 10.5,
    waterAmount: 150,
    cupCount: 5,
    waterTemperature: 93,
    cupMaterial: 'Ceramic',
    cupVolume: 200,
    roomTemperature: 22,
    roomHumidity: 48,
    timing: {
      pourStartTime: '14:03',
      breakTime: '14:07',
      firstTastingTime: '14:12',
      laterTastingCheckpoints: ['14:22', '14:34'],
    },
  },
  'c2:u5': {
    classId: 'c2',
    userId: 'u5',
    grinderBrand: 'EK',
    grinderModel: '43',
    burrType: 'Flat',
    grindSetting: '8.5',
    waterType: 'Filtered',
    waterBrandRecipe: 'Cafe filtered',
    waterChemistry: { tds: 95, hardness: 60, alkalinity: 35 },
    coffeeDose: 10,
    waterAmount: 150,
    cupCount: 5,
    waterTemperature: 93,
    cupMaterial: 'Porcelain',
    cupVolume: 200,
    roomTemperature: 21,
    roomHumidity: 45,
    timing: {
      pourStartTime: '',
      breakTime: '',
      firstTastingTime: '',
      laterTastingCheckpoints: [],
    },
  },
};

export const timerLogs = {
  c1: [
    { phaseId: 'prep', label: 'Setup', startedAt: '14:00', endedAt: '14:03', durationSeconds: 180 },
    { phaseId: 'pour', label: 'Pour Start', startedAt: '14:03', endedAt: '14:07', durationSeconds: 240 },
    { phaseId: 'break', label: 'Break', startedAt: '14:07', endedAt: '14:08', durationSeconds: 60 },
    { phaseId: 'first', label: 'First Taste', startedAt: '14:12', endedAt: null, durationSeconds: 480 },
  ],
};

export const evaluationRecords = {
  'c1:A:u5': {
    id: 'eval-c1-A-u5',
    classId: 'c1',
    sampleId: 'A',
    userId: 'u5',
    blindMode: true,
    revealTime: null,
    evaluationOrder: 1,
    sampleOrder: 1,
    evaluatorExperienceTier: '1-3 years',
    calibrationParticipation: true,
    timestamps: { startedAt: '14:10', submittedAt: '14:18', revisedAt: null },
    descriptive: {
      aromaFragrance: 'Blueberry, caramel, light florals',
      flavor: 'Soft berry and brown sugar',
      aftertaste: 'Medium, sweet finish',
      acidityType: 'Bright',
      sweetnessType: 'Caramelized',
      bodyMouthfeel: 'Round',
      defects: [],
      flavorNotes: [{ name: 'Blueberry', intensity: 2 }, { name: 'Caramel', intensity: 2 }],
      descriptorIntensity: 2,
      primaryDescriptor: 'Blueberry',
      confidence: 0.78,
    },
    affective: {
      aromaFragranceImpression: 8,
      flavorAftertasteImpression: 8,
      acidityImpression: 8,
      sweetnessImpression: 8,
      mouthfeelImpression: 7,
      overallQualityImpression: 8,
      ninePoint: { aroma: 7, flavor: 8, balance: 7, preference: 8 },
    },
    discussion: {
      sampleComments: 'Clean but less complex than B.',
      disagreementMarkers: [],
      agreementNotes: ['berry descriptor aligned'],
      hostNotes: [],
    },
    editHistory: [{ type: 'original', at: '14:18', changedFields: [] }],
  },
  'c1:B:u5': {
    id: 'eval-c1-B-u5',
    classId: 'c1',
    sampleId: 'B',
    userId: 'u5',
    blindMode: true,
    revealTime: null,
    evaluationOrder: 2,
    sampleOrder: 2,
    evaluatorExperienceTier: '1-3 years',
    calibrationParticipation: true,
    timestamps: { startedAt: '14:14', submittedAt: '14:22', revisedAt: '14:24' },
    descriptive: {
      aromaFragrance: 'Black cherry, jasmine, cocoa',
      flavor: 'Layered fruit and dark chocolate',
      aftertaste: 'Long cocoa finish',
      acidityType: 'Winey',
      sweetnessType: 'Brown sugar',
      bodyMouthfeel: 'Silky',
      defects: [],
      flavorNotes: [{ name: 'Black Cherry', intensity: 2 }, { name: 'Dark Chocolate', intensity: 3 }, { name: 'Bergamot', intensity: 1 }],
      descriptorIntensity: 3,
      primaryDescriptor: 'Black Cherry',
      confidence: 0.84,
    },
    affective: {
      aromaFragranceImpression: 9,
      flavorAftertasteImpression: 9,
      acidityImpression: 8,
      sweetnessImpression: 8,
      mouthfeelImpression: 8,
      overallQualityImpression: 9,
      ninePoint: { aroma: 8, flavor: 9, balance: 8, preference: 9 },
    },
    discussion: {
      sampleComments: 'Best of the set; strong agreement on dark fruit.',
      disagreementMarkers: ['acidity intensity'],
      agreementNotes: ['black cherry', 'cocoa finish'],
      hostNotes: ['High-altitude acidity is expected'],
    },
    editHistory: [
      { type: 'original', at: '14:22', changedFields: [] },
      { type: 'revision', at: '14:24', changedFields: ['primaryDescriptor', 'confidence'] },
    ],
  },
};

export const analyticsByClass = {
  c1: {
    classAverage: 85.4,
    participantVariance: 1.18,
    agreementScore: 0.74,
    disagreementScore: 0.26,
    sampleAverages: [
      { sampleId: 'B', average: 86.5, rank: 1, spread: 1.4 },
      { sampleId: 'A', average: 84.3, rank: 2, spread: 0.9 },
      { sampleId: 'C', average: null, rank: null, spread: null },
    ],
    attributeVariance: [
      { attribute: 'Acidity', variance: 1.35, high: 8.8, low: 7.2 },
      { attribute: 'Aftertaste', variance: 1.08, high: 8.6, low: 7.4 },
      { attribute: 'Body', variance: 0.82, high: 8.0, low: 7.1 },
      { attribute: 'Overall', variance: 0.64, high: 8.8, low: 8.0 },
      { attribute: 'Sweetness', variance: 0.48, high: 8.4, low: 7.8 },
    ],
    participantComparisons: [
      { userId: 'u1', average: 85.6, delta: 0.2, tendency: 'Calibrated' },
      { userId: 'u2', average: 86.5, delta: 1.1, tendency: 'Scores fruit higher' },
      { userId: 'u5', average: 85.4, delta: 0.0, tendency: 'Near class mean' },
      { userId: 'u4', average: 83.3, delta: -2.1, tendency: 'Stricter on balance' },
    ],
    descriptorBySample: [
      {
        sampleId: 'A',
        shared: [{ name: 'Blueberry', count: 3 }, { name: 'Caramel', count: 2 }],
        divergent: [{ name: 'Floral', count: 1 }, { name: 'Citrus peel', count: 1 }],
      },
      {
        sampleId: 'B',
        shared: [{ name: 'Black Cherry', count: 4 }, { name: 'Dark Chocolate', count: 3 }],
        divergent: [{ name: 'Bergamot', count: 2 }, { name: 'Jasmine', count: 1 }],
      },
    ],
    agreementSummary: {
      mostAgreedSample: 'A',
      mostDivisiveSample: 'B',
      widestSpreadAttributes: ['Acidity', 'Aftertaste'],
    },
    descriptorFrequency: [
      ['Black Cherry', 4],
      ['Dark Chocolate', 3],
      ['Bergamot', 2],
      ['Blueberry', 2],
    ],
    profileSegmentComparisons: [
      { segment: 'Q Grader / Trainer', average: 86.1 },
      { segment: '1-3 years', average: 85.2 },
    ],
    regionComparisons: [
      { region: 'Seoul', average: 86.0 },
      { region: 'Los Angeles', average: 85.4 },
    ],
    restDayTrend: '5 days off roast trending highest for fruit clarity',
    shippingDelayTrend: 'No shipping damage flags in active set',
    repeatedSampleComparison: 'No repeated sample in this class',
    repeatedUserTendency: 'You trend +0.3 on body and -0.2 on acidity vs class mean',
  },
  c2: {
    classAverage: null,
    participantVariance: null,
    agreementScore: null,
    disagreementScore: null,
    sampleAverages: [],
    attributeVariance: [],
    participantComparisons: [],
    descriptorBySample: [],
    agreementSummary: null,
    descriptorFrequency: [],
    profileSegmentComparisons: [],
    regionComparisons: [],
    restDayTrend: 'Pending evaluations',
    shippingDelayTrend: 'Pending sample receipt checks',
    repeatedSampleComparison: 'Planned washed vs natural comparison',
    repeatedUserTendency: 'Not enough data yet',
  },
  c3: {
    classAverage: 87.2,
    participantVariance: 0.72,
    agreementScore: 0.81,
    disagreementScore: 0.19,
    sampleAverages: [
      { sampleId: 'A', average: 87.2, rank: 1, spread: 0.8 },
    ],
    attributeVariance: [
      { attribute: 'Acidity', variance: 0.84, high: 8.9, low: 8.1 },
      { attribute: 'Aftertaste', variance: 0.62, high: 8.7, low: 8.1 },
      { attribute: 'Body', variance: 0.42, high: 8.1, low: 7.7 },
      { attribute: 'Sweetness', variance: 0.36, high: 8.4, low: 8.0 },
      { attribute: 'Overall', variance: 0.28, high: 8.9, low: 8.5 },
    ],
    participantComparisons: [
      { userId: 'u2', average: 87.8, delta: 0.6, tendency: 'Higher on acidity' },
      { userId: 'u5', average: 87.1, delta: -0.1, tendency: 'Near class mean' },
      { userId: 'u4', average: 86.8, delta: -0.4, tendency: 'Stricter on aftertaste' },
      { userId: 'u3', average: 87.0, delta: -0.2, tendency: 'Near class mean' },
    ],
    descriptorBySample: [
      {
        sampleId: 'A',
        shared: [{ name: 'Blackcurrant', count: 4 }, { name: 'Grapefruit', count: 3 }],
        divergent: [{ name: 'Tomato leaf', count: 1 }, { name: 'Honey', count: 1 }],
      },
    ],
    agreementSummary: {
      mostAgreedSample: 'A',
      mostDivisiveSample: 'A',
      widestSpreadAttributes: ['Acidity', 'Aftertaste'],
    },
    descriptorFrequency: [
      ['Blackcurrant', 4],
      ['Grapefruit', 3],
      ['Honey', 1],
      ['Tomato leaf', 1],
    ],
    profileSegmentComparisons: [
      { segment: 'QC / Trainer', average: 87.7 },
      { segment: '1-3 years', average: 87.0 },
    ],
    regionComparisons: [
      { region: 'Seoul', average: 87.8 },
      { region: 'Los Angeles', average: 87.1 },
    ],
    restDayTrend: '5 days off roast showed high clarity',
    shippingDelayTrend: 'No issue flags reported',
    repeatedSampleComparison: 'Single-sample calibration class',
    repeatedUserTendency: 'You trend -0.1 vs class mean',
  },
};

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
