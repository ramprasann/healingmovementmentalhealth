import {
  ProviderProfile,
  ServiceConfig,
  Workshop,
  Appointment,
  CareGoal,
  SessionSummary,
  AssignedActivity,
  CareForm,
  InsuranceRecord,
  Invoice,
  MeditationTrack,
  HealthResource,
  AppNotification,
  MoodEntry,
  JournalEntry,
  SecureMessage,
} from '../types';

export const PROVIDER_PROFILE: ProviderProfile = {
  id: 'dr-casandra',
  name: 'Dr. Casandra Clark Mazariegos',
  credentials: 'Psy.D., LP',
  title: 'Licensed Psychologist & Founder',
  bio: 'Dr. Casandra Clark Mazariegos is a Licensed Psychologist dedicated to culturally responsive, integrative mental healthcare. Her practice centers whole-person healing, mind-body connection, and compassionate support.',
  philosophy: 'Healing happens in relationship—with ourselves, our bodies, and our communities. Therapy is tailored to honor your lived experience, cultural roots, and personal pace.',
  qualifications: [
    'Doctor of Psychology (Psy.D.)',
    'Licensed Psychologist (LP)',
    'Culturally Responsive & Trauma-Informed Care',
  ],
  methods: [
    'Talk Therapy',
    'DBT',
    'EMDR',
    'MBSR',
    'Yoga Nidra',
    'Folkloric Dance',
    'Art',
    'Meditation',
    'Psychedelic Integration',
  ],
  phone: '(651) 341-9660',
  email: 'casandra@healingmovementmentalhealth.com',
};

export const SERVICES: ServiceConfig[] = [
  {
    id: 'individual-psychotherapy',
    title: 'Individual Psychotherapy',
    shortDescription: 'One-to-one professional mental healthcare tailored to your needs.',
    fullDescription:
      'One-to-one professional mental healthcare in a supportive, confidential setting. Sessions may draw from Talk Therapy, DBT, EMDR, MBSR, Yoga Nidra, folkloric dance, art, and meditation as clinically appropriate.',
    duration: '50–60 minutes (configurable)',
    pricingInfo: 'Accepted insurance: Optum, UnitedHealthcare, Medicare. Self-pay rates confirmed upon request.',
    eligibilityInfo: 'Open to new and returning adult patients seeking individual support.',
    appointmentTypes: ['Initial Consultation', 'Ongoing Therapy', 'Follow-Up'],
    providerId: 'dr-casandra',
    highlights: [
      'Culturally responsive care',
      'Telehealth or in-person (configurable)',
      'Evidence-based & integrative methods',
    ],
  },
  {
    id: 'psychedelic-integration',
    title: 'Psychedelic Psychotherapy & Integration',
    shortDescription: 'Clinician-approved educational support, pre-integration & post-integration.',
    fullDescription:
      'Structured therapeutic support focused on preparation (pre-integration) and meaning-making (post-integration) around non-ordinary states of consciousness. This service provides psychological integration only and does not include substance purchasing, administration, or automated eligibility decisions.',
    duration: '60 minutes (configurable)',
    pricingInfo: 'Consultation and session fees confirmed directly by the practice.',
    eligibilityInfo: 'Requires an initial clinical consultation to discuss appropriateness and care goals.',
    appointmentTypes: ['Integration Consultation', 'Pre-Integration Session', 'Post-Integration Session'],
    providerId: 'dr-casandra',
    highlights: [
      'Pre-integration preparation',
      'Post-integration meaning-making',
      'Grounded, harm-reduction approach',
    ],
  },
  {
    id: 'healing-movement-workshops',
    title: 'Healing Movement Workshops',
    shortDescription: 'Three-hour group workshops combining dance, yoga, meditation & intention setting.',
    fullDescription:
      'Three-hour restorative group workshops combining dance, yoga, meditation, and intention setting with mental health professional support. Designed with a culturally responsive approach centering women of color.',
    duration: '3 hours',
    pricingInfo: 'Workshop fee and registration details confirmed per scheduled session.',
    eligibilityInfo: 'Open to community participants; culturally responsive focus on women of color.',
    appointmentTypes: ['Workshop Registration Request'],
    providerId: 'dr-casandra',
    highlights: [
      'Dance, yoga & meditation',
      'Intention setting in community',
      'Culturally responsive, centering women of color',
    ],
  },
];

export const WORKSHOPS: Workshop[] = [
  {
    id: 'hm-workshop-1',
    title: 'Embodied Healing: Dance, Yoga & Meditation',
    subtitle: '3-Hour Culturally Responsive Group Workshop',
    description:
      'A three-hour guided experience weaving together folkloric and expressive dance, gentle yoga, meditation, and intention setting—held in a supportive space with mental health professional facilitation.',
    duration: '3 hours',
    activities: ['Dance', 'Yoga', 'Meditation', 'Intention Setting', 'Mental Health Professional Support'],
    facilitator: 'Dr. Casandra Clark Mazariegos, Psy.D., LP',
    dateLabel: 'Next date to be announced (Request preferred date)',
    venue: 'Minneapolis / St. Paul Studio (Confirmed upon registration)',
    capacityLabel: 'Small group capacity (Confirmed by practice)',
    feeLabel: 'Fee confirmed by practice upon registration',
    preparation: [
      'Wear comfortable clothing suitable for gentle movement',
      'Bring a water bottle and a journal if desired',
      'No prior dance or yoga experience required',
    ],
    eligibility: 'Designed with a culturally responsive focus on women of color. All movement levels welcome.',
  },
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-101',
    referenceCode: 'HM-2026-4812',
    serviceId: 'individual-psychotherapy',
    serviceTitle: 'Individual Psychotherapy',
    appointmentType: 'Ongoing Therapy',
    providerName: 'Dr. Casandra Clark Mazariegos, Psy.D., LP',
    date: '2026-12-28',
    time: '10:00 AM',
    format: 'Telehealth (Configurable)',
    paymentMethod: 'Insurance',
    status: 'Confirmed',
    notes: 'Focus on grounding and year-end transitions.',
    createdAt: '2026-12-15T14:00:00Z',
  },
  {
    id: 'apt-099',
    referenceCode: 'HM-2026-4501',
    serviceId: 'individual-psychotherapy',
    serviceTitle: 'Individual Psychotherapy',
    appointmentType: 'Follow-Up',
    providerName: 'Dr. Casandra Clark Mazariegos, Psy.D., LP',
    date: '2026-12-10',
    time: '10:00 AM',
    format: 'Telehealth (Configurable)',
    paymentMethod: 'Insurance',
    status: 'Completed',
    createdAt: '2026-12-01T10:00:00Z',
  },
];

export const INITIAL_GOALS: CareGoal[] = [
  {
    id: 'goal-1',
    title: 'Practice 10 minutes of grounding breathwork 3x per week',
    category: 'Mindfulness',
    completed: false,
    targetDate: '2026-12-31',
  },
  {
    id: 'goal-2',
    title: 'Complete evening reflection journal before sleep',
    category: 'Self-Care',
    completed: true,
    targetDate: '2026-12-20',
  },
  {
    id: 'goal-3',
    title: 'Attend one community movement or restorative session',
    category: 'Movement',
    completed: false,
    targetDate: '2027-01-15',
  },
];

export const INITIAL_SUMMARIES: SessionSummary[] = [
  {
    id: 'sum-1',
    date: '2026-12-10',
    title: 'Individual Psychotherapy — Follow-Up',
    provider: 'Dr. Casandra Clark Mazariegos, Psy.D., LP',
    summary:
      'Reviewed grounding strategies for busy workweeks and practiced a brief Yoga Nidra body scan. Discussed maintaining boundaries around rest.',
    nextSteps: [
      'Continue 10-minute breathwork practice',
      'Use personal journal for end-of-week reflections',
    ],
  },
];

export const INITIAL_ACTIVITIES: AssignedActivity[] = [
  {
    id: 'act-1',
    title: 'Guided Grounding Audio',
    description: 'Listen to the 8-minute Grounding & Breathwork track in Wellness.',
    dueLabel: 'Before next session',
    completed: false,
  },
  {
    id: 'act-2',
    title: 'Values & Intention Reflection',
    description: 'Jot down three intentions for the upcoming month in your Personal Journal.',
    dueLabel: 'This week',
    completed: true,
  },
];

export const INITIAL_FORMS: CareForm[] = [
  {
    id: 'form-intake',
    title: 'Patient Intake & Demographics',
    category: 'Intake',
    description: 'Sample form: Basic contact, emergency contact, and communication preferences.',
    required: true,
    status: 'Submitted',
    submittedAt: '2026-12-01',
    signatureName: 'Sarah Jenkins',
  },
  {
    id: 'form-history',
    title: 'Medical & Mental Health History',
    category: 'Clinical',
    description: 'Sample form: General wellness background and care preferences.',
    required: true,
    status: 'Pending',
  },
  {
    id: 'form-consent',
    title: 'Informed Consent for Psychotherapy',
    category: 'Consent',
    description: 'Sample form: Scope of services, confidentiality, and patient rights.',
    required: true,
    status: 'Submitted',
    submittedAt: '2026-12-01',
    signatureName: 'Sarah Jenkins',
  },
  {
    id: 'form-privacy',
    title: 'Privacy & Communication Acknowledgement',
    category: 'Consent',
    description: 'Sample form: Notice of privacy practices and electronic communication terms.',
    required: true,
    status: 'Pending',
  },
  {
    id: 'form-financial',
    title: 'Financial Responsibility Agreement',
    category: 'Financial',
    description: 'Sample form: Billing, insurance, and cancellation policy acknowledgement.',
    required: true,
    status: 'Submitted',
    submittedAt: '2026-12-01',
    signatureName: 'Sarah Jenkins',
  },
  {
    id: 'form-telehealth',
    title: 'Telehealth Consent',
    category: 'Consent',
    description: 'Sample form: Consent for virtual video sessions when applicable.',
    required: false,
    status: 'Pending',
  },
  {
    id: 'form-workshop',
    title: 'Workshop Participation Consent',
    category: 'Consent',
    description: 'Sample form: Group movement, yoga, and meditation participation consent.',
    required: false,
    status: 'Pending',
  },
];

export const INITIAL_INSURANCE: InsuranceRecord = {
  provider: 'UnitedHealthcare',
  planName: 'Choice Plus PPO (Demo)',
  memberId: 'UHC-94827104',
  groupNumber: 'GRP-44210',
  policyholderName: 'Sarah Jenkins',
  relationship: 'Self',
  frontCardUploaded: true,
  backCardUploaded: true,
  status: 'Verified',
  updatedAt: '2026-12-05',
};

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'inv-1',
    invoiceNumber: 'INV-2026-104',
    date: '2026-12-10',
    description: 'Individual Psychotherapy — Demo Copay',
    serviceType: 'Individual Psychotherapy',
    amount: 35.0,
    insuranceAdjusted: 145.0,
    status: 'Unpaid',
    paymentProvider: 'Brighter Vision / WePay (Demo)',
  },
  {
    id: 'inv-2',
    invoiceNumber: 'INV-2026-089',
    date: '2026-11-26',
    description: 'Individual Psychotherapy — Demo Copay',
    serviceType: 'Individual Psychotherapy',
    amount: 35.0,
    insuranceAdjusted: 145.0,
    status: 'Paid',
    paymentProvider: 'Brighter Vision / WePay (Demo)',
    receiptId: 'RCPT-883920',
    paidAt: '2026-11-28',
  },
];

export const MEDITATION_TRACKS: MeditationTrack[] = [
  {
    id: 'med-1',
    title: 'Gentle Morning Grounding',
    category: 'Grounding',
    durationSeconds: 300,
    durationLabel: '5 min',
    description: 'A calm, steady breath and body awareness practice to begin your day.',
    audioAvailable: true,
  },
  {
    id: 'med-2',
    title: 'Yoga Nidra for Deep Rest',
    category: 'Yoga Nidra',
    durationSeconds: 720,
    durationLabel: '12 min',
    description: 'Guided body scan and nervous system release for restorative rest.',
    audioAvailable: true,
  },
  {
    id: 'med-3',
    title: 'Box Breathing for Stress',
    category: 'Breathing',
    durationSeconds: 240,
    durationLabel: '4 min',
    description: 'Four-count inhale, hold, exhale, and pause to settle acute stress.',
    audioAvailable: true,
  },
  {
    id: 'med-4',
    title: 'Intention Setting & Heartfulness',
    category: 'Intention Setting',
    durationSeconds: 420,
    durationLabel: '7 min',
    description: 'Reflective mindfulness to clarify what matters most today.',
    audioAvailable: true,
  },
  {
    id: 'med-5',
    title: 'Evening Sleep Release',
    category: 'Sleep',
    durationSeconds: 600,
    durationLabel: '10 min',
    description: 'Softening tension from head to toe before sleep.',
    audioAvailable: false,
  },
];

export const HEALTH_RESOURCES: HealthResource[] = [
  // Mental Health
  { id: 'res-mh-1', title: 'American Psychological Association (APA)', category: 'Associations and Institutes', group: 'Mental Health', description: 'Educational articles on therapy, mental health research, and finding support.', url: 'https://www.apa.org', organization: 'APA' },
  { id: 'res-mh-2', title: '988 Suicide & Crisis Lifeline', category: 'Suicide Awareness', group: 'Mental Health', description: 'Free, confidential 24/7 support by call or text at 988.', url: 'https://988lifeline.org', organization: 'SAMHSA' },
  { id: 'res-mh-3', title: 'NIMH — Depression Information', category: 'Depression', group: 'Mental Health', description: 'Evidence-based overview of depressive symptoms and care options.', url: 'https://www.nimh.nih.gov/health/topics/depression', organization: 'NIMH' },
  { id: 'res-mh-4', title: 'ADAA — Anxiety Disorders', category: 'Anxiety Disorders', group: 'Mental Health', description: 'Educational resources on generalized anxiety, panic, and social anxiety.', url: 'https://adaa.org', organization: 'ADAA' },
  { id: 'res-mh-5', title: 'International OCD Foundation', category: 'OCD', group: 'Mental Health', description: 'Information on obsessive-compulsive disorder and evidence-based care.', url: 'https://iocdf.org', organization: 'IOCDF' },
  { id: 'res-mh-6', title: 'National Center for PTSD', category: 'PTSD', group: 'Mental Health', description: 'Trauma-informed educational guides on post-traumatic stress.', url: 'https://www.ptsd.va.gov', organization: 'VA / NCPTSD' },
  { id: 'res-mh-7', title: 'SAMHSA — Addiction & Recovery', category: 'Addiction and Recovery', group: 'Mental Health', description: 'Supportive recovery resources and treatment locator.', url: 'https://www.samhsa.gov', organization: 'SAMHSA' },
  { id: 'res-mh-8', title: 'NEDA — Eating Disorders', category: 'Eating Disorders', group: 'Mental Health', description: 'Educational resources and support for eating disorders.', url: 'https://www.nationaleatingdisorders.org', organization: 'NEDA' },
  { id: 'res-mh-9', title: 'NEABPD — Personality Disorders', category: 'Personality Disorders', group: 'Mental Health', description: 'Educational resources on personality disorders and DBT.', url: 'https://www.borderlinepersonalitydisorder.org', organization: 'NEABPD' },
  { id: 'res-mh-10', title: 'CHADD — ADHD Resources', category: 'ADHD', group: 'Mental Health', description: 'Support and education for children and adults with ADHD.', url: 'https://chadd.org', organization: 'CHADD' },
  { id: 'res-mh-11', title: 'The Hotline — Domestic Violence', category: 'Child Abuse and Domestic Violence', group: 'Mental Health', description: 'Confidential 24/7 support for anyone affected by domestic violence.', url: 'https://www.thehotline.org', organization: 'NDVH' },
  { id: 'res-mh-12', title: 'CDC — Developmental Disorders', category: 'Developmental Disorders', group: 'Mental Health', description: 'Overview of developmental milestones and support resources.', url: 'https://www.cdc.gov/ncbddd/developmentaldisabilities', organization: 'CDC' },
  { id: 'res-mh-13', title: 'MedlinePlus — Mental Health Diagnosis', category: 'Diagnosis', group: 'Mental Health', description: 'Plain-language guides to understanding mental health evaluations.', url: 'https://medlineplus.gov/mentalhealth.html', organization: 'NIH MedlinePlus' },
  { id: 'res-mh-14', title: 'NIMH — Mental Health Medications', category: 'Medication', group: 'Mental Health', description: 'Educational overview of psychiatric medications.', url: 'https://www.nimh.nih.gov/health/topics/mental-health-medications', organization: 'NIMH' },
  // Physical Health
  { id: 'res-ph-1', title: 'NCCIH — Medications & Supplements', category: 'Medications and Supplements', group: 'Physical Health', description: 'Evidence-based information on complementary health and supplements.', url: 'https://www.nccih.nih.gov', organization: 'NIH NCCIH' },
  { id: 'res-ph-2', title: 'Office on Women’s Health', category: "Women's Health", group: 'Physical Health', description: 'Trusted health information tailored for women.', url: 'https://www.womenshealth.gov', organization: 'HHS OWH' },
  { id: 'res-ph-3', title: 'CDC — Physical Activity & Fitness', category: 'Fitness', group: 'Physical Health', description: 'Practical movement and physical wellness guidelines.', url: 'https://www.cdc.gov/physicalactivity', organization: 'CDC' },
  { id: 'res-ph-4', title: 'MedlinePlus — General Health', category: 'General Health', group: 'Physical Health', description: 'Comprehensive everyday health and preventive care library.', url: 'https://medlineplus.gov', organization: 'NIH MedlinePlus' },
  { id: 'res-ph-5', title: 'Mayo Clinic — Medical Conditions', category: 'Medical Conditions', group: 'Physical Health', description: 'Patient-friendly reference on medical conditions and symptoms.', url: 'https://www.mayoclinic.org/diseases-conditions', organization: 'Mayo Clinic' },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Upcoming Session Reminder',
    preview: 'Your Individual Psychotherapy session is scheduled for Dec 28 at 10:00 AM.',
    type: 'appointment',
    route: '/sessions',
    read: false,
    createdAt: '2026-12-23T08:00:00Z',
  },
  {
    id: 'notif-2',
    title: 'Pending Care Forms',
    preview: 'You have 2 sample intake/consent forms ready for review.',
    type: 'form',
    route: '/care',
    read: false,
    createdAt: '2026-12-22T15:30:00Z',
  },
  {
    id: 'notif-3',
    title: 'Demo Invoice Available',
    preview: 'Invoice INV-2026-104 ($35.00 demo copay) is ready to view.',
    type: 'billing',
    route: '/billing',
    read: true,
    createdAt: '2026-12-11T09:00:00Z',
  },
];

export const INITIAL_MOOD_ENTRIES: MoodEntry[] = [
  {
    id: 'mood-1',
    mood: 'Good',
    note: 'Felt grounded after morning breathwork.',
    createdAt: '2026-12-22T09:15:00Z',
  },
  {
    id: 'mood-2',
    mood: 'Okay',
    note: 'Busy afternoon, took a short walk.',
    createdAt: '2026-12-21T17:40:00Z',
  },
];

export const INITIAL_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'jour-1',
    title: 'Setting boundaries for rest',
    content: 'I noticed how much calmer I feel when I step away from screens by 8:30 PM. Want to protect this quiet time.',
    prompt: 'What helped you feel most grounded this week?',
    createdAt: '2026-12-21T20:10:00Z',
  },
];

export const INITIAL_MESSAGES: SecureMessage[] = [
  {
    id: 'msg-1',
    sender: 'Care Team',
    text: 'Welcome to Healing Movement! Please remember this messaging prototype is for non-urgent administrative or care-plan questions only.',
    timestamp: '2026-12-15 10:00 AM',
  },
];
