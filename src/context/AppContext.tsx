import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  Appointment,
  WorkshopRegistration,
  CareGoal,
  SessionSummary,
  AssignedActivity,
  CareForm,
  InsuranceRecord,
  Invoice,
  MoodEntry,
  JournalEntry,
  AppNotification,
  SecureMessage,
  MoodLevel,
} from '../types';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_GOALS,
  INITIAL_SUMMARIES,
  INITIAL_ACTIVITIES,
  INITIAL_FORMS,
  INITIAL_INSURANCE,
  INITIAL_INVOICES,
  INITIAL_MOOD_ENTRIES,
  INITIAL_JOURNAL_ENTRIES,
  INITIAL_NOTIFICATIONS,
  INITIAL_MESSAGES,
} from '../data/mockData';

interface AppContextValue {
  user: UserProfile | null;
  isAuthenticated: boolean;
  showDeviceFrame: boolean;
  setShowDeviceFrame: (val: boolean) => void;
  login: (email: string, isNewPatient?: boolean) => void;
  register: (profile: Omit<UserProfile, 'id'>) => void;
  loginAsGuest: () => void;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;

  appointments: Appointment[];
  addAppointment: (apt: Omit<Appointment, 'id' | 'referenceCode' | 'createdAt'>) => Appointment;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;

  workshopRegistrations: WorkshopRegistration[];
  addWorkshopRegistration: (reg: Omit<WorkshopRegistration, 'id' | 'createdAt' | 'status'>) => WorkshopRegistration;

  goals: CareGoal[];
  toggleGoal: (id: string) => void;
  addGoal: (title: string, category: string) => void;

  summaries: SessionSummary[];
  activities: AssignedActivity[];
  toggleActivity: (id: string) => void;

  forms: CareForm[];
  submitForm: (id: string, signatureName: string, isDraft?: boolean) => void;

  insurance: InsuranceRecord;
  updateInsurance: (record: InsuranceRecord) => void;

  invoices: Invoice[];
  payInvoice: (id: string, outcome: 'Paid' | 'Failed' | 'Pending') => Invoice | undefined;

  moodEntries: MoodEntry[];
  addMoodEntry: (mood: MoodLevel, note?: string) => void;
  updateMoodEntry: (id: string, mood: MoodLevel, note?: string) => void;
  deleteMoodEntry: (id: string) => void;

  journalEntries: JournalEntry[];
  addJournalEntry: (title: string, content: string, prompt?: string) => void;
  updateJournalEntry: (id: string, title: string, content: string) => void;
  deleteJournalEntry: (id: string) => void;

  favoriteMeditations: string[];
  toggleFavoriteMeditation: (id: string) => void;
  favoriteResources: string[];
  toggleFavoriteResource: (id: string) => void;

  notifications: AppNotification[];
  unreadCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  messages: SecureMessage[];
  sendMessage: (text: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const STORAGE_KEY = 'hm_demo_state_v1';

const DEFAULT_USER: UserProfile = {
  id: 'user-sarah',
  firstName: 'Sarah',
  lastName: 'Jenkins',
  email: 'sarah.jenkins@example.com',
  phone: '(651) 555-0192',
  dateOfBirth: '1991-05-14',
  preferredPronouns: 'She/Her',
  communicationPreferences: {
    emailReminders: true,
    smsReminders: true,
    wellnessTips: true,
  },
  wellnessInterests: ['Mindfulness', 'Yoga Nidra', 'Healing Movement'],
  isNewPatient: false,
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const loadSaved = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  const saved = loadSaved();

  const [user, setUser] = useState<UserProfile | null>(saved?.user ?? null);
  const [showDeviceFrame, setShowDeviceFrame] = useState<boolean>(saved?.showDeviceFrame ?? true);
  const [appointments, setAppointments] = useState<Appointment[]>(saved?.appointments ?? INITIAL_APPOINTMENTS);
  const [workshopRegistrations, setWorkshopRegistrations] = useState<WorkshopRegistration[]>(saved?.workshopRegistrations ?? []);
  const [goals, setGoals] = useState<CareGoal[]>(saved?.goals ?? INITIAL_GOALS);
  const [summaries] = useState<SessionSummary[]>(INITIAL_SUMMARIES);
  const [activities, setActivities] = useState<AssignedActivity[]>(saved?.activities ?? INITIAL_ACTIVITIES);
  const [forms, setForms] = useState<CareForm[]>(saved?.forms ?? INITIAL_FORMS);
  const [insurance, setInsurance] = useState<InsuranceRecord>(saved?.insurance ?? INITIAL_INSURANCE);
  const [invoices, setInvoices] = useState<Invoice[]>(saved?.invoices ?? INITIAL_INVOICES);
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>(saved?.moodEntries ?? INITIAL_MOOD_ENTRIES);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(saved?.journalEntries ?? INITIAL_JOURNAL_ENTRIES);
  const [favoriteMeditations, setFavoriteMeditations] = useState<string[]>(saved?.favoriteMeditations ?? ['med-1']);
  const [favoriteResources, setFavoriteResources] = useState<string[]>(saved?.favoriteResources ?? ['res-mh-2']);
  const [notifications, setNotifications] = useState<AppNotification[]>(saved?.notifications ?? INITIAL_NOTIFICATIONS);
  const [messages, setMessages] = useState<SecureMessage[]>(saved?.messages ?? INITIAL_MESSAGES);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          user,
          showDeviceFrame,
          appointments,
          workshopRegistrations,
          goals,
          activities,
          forms,
          insurance,
          invoices,
          moodEntries,
          journalEntries,
          favoriteMeditations,
          favoriteResources,
          notifications,
          messages,
        })
      );
    } catch {
      // ignore storage quota errors in demo
    }
  }, [
    user,
    showDeviceFrame,
    appointments,
    workshopRegistrations,
    goals,
    activities,
    forms,
    insurance,
    invoices,
    moodEntries,
    journalEntries,
    favoriteMeditations,
    favoriteResources,
    notifications,
    messages,
  ]);

  const login = (email: string, isNewPatient = false) => {
    setUser({
      ...DEFAULT_USER,
      email: email || DEFAULT_USER.email,
      isNewPatient,
    });
  };

  const register = (profile: Omit<UserProfile, 'id'>) => {
    setUser({
      ...profile,
      id: `user-${Date.now()}`,
      isNewPatient: true,
    });
  };

  const loginAsGuest = () => {
    setUser({
      ...DEFAULT_USER,
      firstName: 'Guest',
      lastName: 'Visitor',
      email: 'guest@example.com',
      isGuest: true,
      isNewPatient: true,
    });
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
  };

  const addAppointment = (apt: Omit<Appointment, 'id' | 'referenceCode' | 'createdAt'>) => {
    const newApt: Appointment = {
      ...apt,
      id: `apt-${Date.now()}`,
      referenceCode: `HM-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [newApt, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'Appointment Request Submitted',
        preview: `Request ${newApt.referenceCode} for ${newApt.serviceTitle} is pending confirmation.`,
        type: 'appointment',
        route: '/sessions',
        read: false,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    return newApt;
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  };

  const addWorkshopRegistration = (reg: Omit<WorkshopRegistration, 'id' | 'createdAt' | 'status'>) => {
    const newReg: WorkshopRegistration = {
      ...reg,
      id: `wreg-${Date.now()}`,
      status: 'Registration Requested',
      createdAt: new Date().toISOString(),
    };
    setWorkshopRegistrations((prev) => [newReg, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'Workshop Request Received',
        preview: `Your registration request for ${newReg.workshopTitle} has been recorded.`,
        type: 'workshop',
        route: '/sessions',
        read: false,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    return newReg;
  };

  const toggleGoal = (id: string) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g)));
  };

  const addGoal = (title: string, category: string) => {
    setGoals((prev) => [
      { id: `goal-${Date.now()}`, title, category, completed: false },
      ...prev,
    ]);
  };

  const toggleActivity = (id: string) => {
    setActivities((prev) => prev.map((a) => (a.id === id ? { ...a, completed: !a.completed } : a)));
  };

  const submitForm = (id: string, signatureName: string, isDraft = false) => {
    setForms((prev) =>
      prev.map((f) =>
        f.id === id
          ? {
              ...f,
              status: isDraft ? 'Draft' : 'Submitted',
              submittedAt: isDraft ? undefined : new Date().toISOString().split('T')[0],
              signatureName: isDraft ? undefined : signatureName,
            }
          : f
      )
    );
  };

  const updateInsurance = (record: InsuranceRecord) => {
    setInsurance({ ...record, updatedAt: new Date().toISOString().split('T')[0] });
  };

  const payInvoice = (id: string, outcome: 'Paid' | 'Failed' | 'Pending') => {
    let updated: Invoice | undefined;
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== id) return inv;
        updated = {
          ...inv,
          status: outcome,
          receiptId: outcome === 'Paid' ? `RCPT-${Math.floor(100000 + Math.random() * 900000)}` : inv.receiptId,
          paidAt: outcome === 'Paid' ? new Date().toISOString().split('T')[0] : inv.paidAt,
        };
        return updated;
      })
    );
    if (outcome === 'Paid') {
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          title: 'Demo Payment Confirmed',
          preview: 'Your simulated payment has been recorded.',
          type: 'billing',
          route: '/billing',
          read: false,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
    }
    return updated;
  };

  const addMoodEntry = (mood: MoodLevel, note?: string) => {
    setMoodEntries((prev) => [
      { id: `mood-${Date.now()}`, mood, note, createdAt: new Date().toISOString() },
      ...prev,
    ]);
  };

  const updateMoodEntry = (id: string, mood: MoodLevel, note?: string) => {
    setMoodEntries((prev) => prev.map((m) => (m.id === id ? { ...m, mood, note } : m)));
  };

  const deleteMoodEntry = (id: string) => {
    setMoodEntries((prev) => prev.filter((m) => m.id !== id));
  };

  const addJournalEntry = (title: string, content: string, prompt?: string) => {
    setJournalEntries((prev) => [
      { id: `jour-${Date.now()}`, title, content, prompt, createdAt: new Date().toISOString() },
      ...prev,
    ]);
  };

  const updateJournalEntry = (id: string, title: string, content: string) => {
    setJournalEntries((prev) =>
      prev.map((j) => (j.id === id ? { ...j, title, content, updatedAt: new Date().toISOString() } : j))
    );
  };

  const deleteJournalEntry = (id: string) => {
    setJournalEntries((prev) => prev.filter((j) => j.id !== id));
  };

  const toggleFavoriteMeditation = (id: string) => {
    setFavoriteMeditations((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleFavoriteResource = (id: string) => {
    setFavoriteResources((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const sendMessage = (text: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        sender: 'Patient',
        text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        showDeviceFrame,
        setShowDeviceFrame,
        login,
        register,
        loginAsGuest,
        logout,
        updateProfile,
        appointments,
        addAppointment,
        updateAppointmentStatus,
        workshopRegistrations,
        addWorkshopRegistration,
        goals,
        toggleGoal,
        addGoal,
        summaries,
        activities,
        toggleActivity,
        forms,
        submitForm,
        insurance,
        updateInsurance,
        invoices,
        payInvoice,
        moodEntries,
        addMoodEntry,
        updateMoodEntry,
        deleteMoodEntry,
        journalEntries,
        addJournalEntry,
        updateJournalEntry,
        deleteJournalEntry,
        favoriteMeditations,
        toggleFavoriteMeditation,
        favoriteResources,
        toggleFavoriteResource,
        notifications,
        unreadCount,
        markNotificationRead,
        markAllNotificationsRead,
        messages,
        sendMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
