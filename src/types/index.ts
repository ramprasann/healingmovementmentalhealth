export type MoodLevel = 'Very Low' | 'Low' | 'Okay' | 'Good' | 'Great';

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  preferredPronouns?: string;
  communicationPreferences: {
    emailReminders: boolean;
    smsReminders: boolean;
    wellnessTips: boolean;
  };
  wellnessInterests: string[];
  isGuest?: boolean;
  isNewPatient?: boolean;
}

export type ServiceId = 'individual-psychotherapy' | 'psychedelic-integration' | 'healing-movement-workshops';

export interface ServiceConfig {
  id: ServiceId;
  title: string;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  pricingInfo: string;
  eligibilityInfo: string;
  appointmentTypes: string[];
  providerId: string;
  highlights: string[];
}

export interface ProviderProfile {
  id: string;
  name: string;
  credentials: string;
  title: string;
  bio: string;
  philosophy: string;
  qualifications: string[];
  methods: string[];
  phone: string;
  email: string;
}

export type AppointmentStatus = 'Pending Confirmation' | 'Confirmed' | 'Completed' | 'Cancelled' | 'Reschedule Requested';

export interface Appointment {
  id: string;
  referenceCode: string;
  serviceId: ServiceId;
  serviceTitle: string;
  appointmentType: string;
  providerName: string;
  date: string;
  time: string;
  format: 'Telehealth (Configurable)' | 'In-Person';
  paymentMethod: 'Insurance' | 'Self-Pay';
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export interface Workshop {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  activities: string[];
  facilitator: string;
  dateLabel: string;
  venue: string;
  capacityLabel: string;
  feeLabel: string;
  preparation: string[];
  eligibility: string;
}

export interface WorkshopRegistration {
  id: string;
  workshopId: string;
  workshopTitle: string;
  preferredDate: string;
  participantName: string;
  participantEmail: string;
  status: 'Registration Requested' | 'Confirmed' | 'Completed';
  createdAt: string;
}

export interface CareGoal {
  id: string;
  title: string;
  category: string;
  completed: boolean;
  targetDate?: string;
}

export interface SessionSummary {
  id: string;
  date: string;
  title: string;
  provider: string;
  summary: string;
  nextSteps: string[];
}

export interface AssignedActivity {
  id: string;
  title: string;
  description: string;
  dueLabel: string;
  completed: boolean;
}

export interface CareForm {
  id: string;
  title: string;
  category: 'Intake' | 'Consent' | 'Clinical' | 'Financial';
  description: string;
  required: boolean;
  status: 'Pending' | 'Draft' | 'Submitted';
  submittedAt?: string;
  signatureName?: string;
}

export type InsuranceVerificationStatus = 'Not Submitted' | 'Pending' | 'Verified' | 'Action Required';

export interface InsuranceRecord {
  provider: 'Optum' | 'UnitedHealthcare' | 'Medicare' | '';
  planName: string;
  memberId: string;
  groupNumber: string;
  policyholderName: string;
  relationship: 'Self' | 'Spouse' | 'Child' | 'Other';
  frontCardUploaded: boolean;
  backCardUploaded: boolean;
  status: InsuranceVerificationStatus;
  updatedAt?: string;
}

export type InvoiceStatus = 'Unpaid' | 'Pending' | 'Paid' | 'Failed';

export interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  description: string;
  serviceType: string;
  amount: number;
  insuranceAdjusted?: number;
  status: InvoiceStatus;
  paymentProvider: string;
  receiptId?: string;
  paidAt?: string;
}

export interface MoodEntry {
  id: string;
  mood: MoodLevel;
  note?: string;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  prompt?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface MeditationTrack {
  id: string;
  title: string;
  category: 'Mindfulness' | 'Relaxation' | 'Breathing' | 'Grounding' | 'Yoga Nidra' | 'Stress Management' | 'Intention Setting' | 'Sleep';
  durationSeconds: number;
  durationLabel: string;
  description: string;
  audioAvailable: boolean;
}

export interface HealthResource {
  id: string;
  title: string;
  category: string;
  group: 'Mental Health' | 'Physical Health';
  description: string;
  url: string;
  organization: string;
}

export interface AppNotification {
  id: string;
  title: string;
  preview: string;
  type: 'appointment' | 'workshop' | 'form' | 'insurance' | 'billing' | 'wellness';
  route: string;
  read: boolean;
  createdAt: string;
}

export interface SecureMessage {
  id: string;
  sender: 'Patient' | 'Care Team';
  text: string;
  timestamp: string;
}
