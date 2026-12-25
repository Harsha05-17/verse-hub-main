import { create } from 'zustand';

interface ActivityLogItem {
  id: string;
  type: string;
  label: string;
  detail?: string;
  time: string;
  status: 'success' | 'error' | 'info';
}

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'faculty' | 'hr';
  avatar?: string;
  bio?: string;
  position?: string;
  department?: string;
  phone?: string;
  address?: string;
}

interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  attendees: string[];
  description?: string;
}

export interface Mentee {
  id: string;
  name: string;
  email: string;
  studentId: string;
  department: string;
  year: number;
  avatar?: string;
  skills: Array<{ name: string; progress: number }>;
  goals: Array<{ id: string; title: string; description: string; deadline: string; status: 'pending' | 'in-progress' | 'completed' }>;
}

interface Faculty {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  phone: string;
  hireDate: string;
  status: 'active' | 'inactive' | 'pending';
  role: 'admin' | 'faculty' | 'hr';
  avatar?: string;
  bio?: string;
}

interface Course {
  id: string;
  name: string;
  code: string;
  department: string;
  credits: number;
  faculty: string;
  semester: string;
  description?: string;
}

interface Subject {
  id: string;
  name: string;
  code: string;
  courseId: string;
  credits: number;
  type: 'theory' | 'practical' | 'project';
}

interface Mentee {
  id: string;
  name: string;
  email: string;
  studentId: string;
  department: string;
  year: number;
  avatar?: string;
  skills: Array<{
    name: string;
    progress: number;
  }>;
  goals: Array<{
    id: string;
    title: string;
    description: string;
    deadline: string;
    status: 'pending' | 'in-progress' | 'completed';
  }>;
}

interface Publication {
  id: string;
  title: string;
  journal: string;
  doi: string;
  year: number;
  authors: string[];
  status: 'published' | 'accepted' | 'under-review' | 'draft';
  citations: number;
}

interface Settings {
  profile: {
    name: string;
    email: string;
    department: string;
    bio: string;
    avatar?: string;
  };
  security: {
    twoFactorEnabled: boolean;
    passwordLastChanged: Date;
  };
  notifications: {
    emailNotifications: boolean;
    pushNotifications: boolean;
    academicUpdates: boolean;
    researchAlerts: boolean;
    performanceReports: boolean;
    recruitment: boolean;
    attendance: boolean;
    research: boolean;
    performance: boolean;
  };
  preferences: {
  theme: 'light' | 'dark' | 'system';
  language: string;
  fontSize: 'small' | 'medium' | 'large';
  highContrast: boolean;
  systemName?: string;
  logo?: string;
  themeColor?: string;
  landingPage?: 'dashboard' | 'faculty' | 'recruitment';
  fontChoice?: 'system' | 'serif' | 'sans-serif' | 'mono';
  };
  privacy: {
    profileVisibility: 'public' | 'private' | 'department';
    dataSharing: boolean;
    analyticsOptOut: boolean;
  };
}

interface AppState {
  user: User | null;
  sidebarCollapsed: boolean;
  theme: 'light' | 'dark';
  notifications: Array<{
    id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    timestamp: Date;
    read: boolean;
  }>;
  
  // Data stores
  meetings: Meeting[];
  faculty: Faculty[];
  courses: Course[];
  subjects: Subject[];
  mentees: Mentee[];
  publications: Publication[];
  attendanceRecords: Array<{
    id: string;
    studentId: string;
    studentName: string;
    courseId: string;
    date: string;
    status: 'present' | 'absent' | 'late';
  }>;
  settings: Settings;
  // Recruitment candidates
  recruitmentCandidates: Array<{
    id: string;
    name: string;
    email: string;
    phone: string;
    department: string;
    position: string;
    hireDate: string;
    avatar?: string;
    status: 'active' | 'inactive' | 'pending';
  }>;
  activityLog: ActivityLogItem[];
  
  // Actions
  setRecruitmentCandidates: (candidates: AppState['recruitmentCandidates']) => void;
  setUser: (user: User | null) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleTheme: () => void;
  addNotification: (notification: Omit<AppState['notifications'][0], 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
  
  // Meeting actions
  addMeeting: (meeting: Omit<Meeting, 'id'>) => void;
  updateMeeting: (id: string, meeting: Partial<Meeting>) => void;
  deleteMeeting: (id: string) => void;
  
  // Faculty actions
  addFaculty: (faculty: Omit<Faculty, 'id'>) => void;
  updateFaculty: (id: string, faculty: Partial<Faculty>) => void;
  deleteFaculty: (id: string) => void;
  
  // Course actions
  addCourse: (course: Omit<Course, 'id'>) => void;
  updateCourse: (id: string, course: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  
  // Subject actions
  addSubject: (subject: Omit<Subject, 'id'>) => void;
  updateSubject: (id: string, subject: Partial<Subject>) => void;
  deleteSubject: (id: string) => void;
  
  // Mentee actions
  addMentee: (mentee: Omit<Mentee, 'id'>) => void;
  updateMentee: (id: string, mentee: Partial<Mentee>) => void;
  deleteMentee: (id: string) => void;
  
  // Publication actions
  addPublication: (publication: Omit<Publication, 'id'>) => void;
  updatePublication: (id: string, publication: Partial<Publication>) => void;
  deletePublication: (id: string) => void;
  
  // Attendance actions
  markAttendance: (studentId: string, studentName: string, courseId: string, status: 'present' | 'absent' | 'late') => void;
  
  // Settings actions
  updateSettings: (section: keyof Settings, updates: Partial<Settings[keyof Settings]>) => void;

  // Activity log actions
  logActivity: (item: Omit<ActivityLogItem, 'id' | 'time'>) => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useStore = create<AppState>((set, get) => ({
  activityLog: [
    {
      id: '1',
      type: 'login',
      label: 'Logged in',
      detail: 'Admin Console - Chrome',
      time: new Date().toLocaleString(),
      status: 'success',
    },
    {
      id: '2',
      type: 'password',
      label: 'Changed password',
      detail: '',
      time: new Date(Date.now() - 1000 * 60 * 60 * 2).toLocaleString(),
      status: 'success',
    },
    {
      id: '3',
      type: 'faculty',
      label: 'Added new faculty',
      detail: 'Dr. Alice',
      time: new Date(Date.now() - 1000 * 60 * 60 * 24).toLocaleString(),
      status: 'info',
    },
    {
      id: '4',
      type: 'publication',
      label: 'Published paper',
      detail: 'Quantum Entanglement',
      time: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toLocaleString(),
      status: 'success',
    },
    {
      id: '5',
      type: 'login',
      label: 'Logged in',
      detail: 'Windows PC - Edge',
      time: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toLocaleString(),
      status: 'success',
    },
    {
      id: '6',
      type: 'error',
      label: 'Failed login attempt',
      detail: 'Unknown device',
      time: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toLocaleString(),
      status: 'error',
    },
  ],
  logActivity: (item) => set((state) => ({
    activityLog: [
      {
        ...item,
        id: generateId(),
        time: new Date().toLocaleString(),
      },
      ...state.activityLog,
    ],
  })),
  user: {
    id: '2',
    name: 'Prof. John Doe',
    email: 'john.doe@university.edu',
    role: 'faculty',
    avatar: undefined,
    bio: 'Mathematics faculty',
    department: 'Mathematics',
    phone: '+1 (555) 234-5678',
    address: '456 College Rd, City, State 12345'
  },
  sidebarCollapsed: false,
  theme: 'light',
  notifications: [
    { id: '1', title: 'New Faculty Application', message: 'John Smith has submitted an application for Computer Science Department', type: 'info', timestamp: new Date(), read: false },
    { id: '2', title: 'Performance Review Due', message: '5 faculty members have pending performance reviews', type: 'warning', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), read: false },
    { id: '3', title: 'Research Paper Accepted', message: 'Your paper on Quantum Computing was accepted in Nature.', type: 'success', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), read: false },
    { id: '4', title: 'Meeting Scheduled', message: 'Department meeting scheduled for next Monday at 10am.', type: 'info', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), read: false },
    { id: '5', title: 'System Maintenance', message: 'System maintenance planned for this weekend.', type: 'warning', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), read: false },
    { id: '6', title: 'Mentorship Request', message: 'A student has requested you as a mentor.', type: 'info', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), read: false },
    { id: '7', title: 'Publication Milestone', message: 'You have reached 10 publications this year!', type: 'success', timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), read: false },
    { id: '8', title: 'Student Feedback', message: 'New feedback received from students in Calculus I.', type: 'info', timestamp: new Date(Date.now() - 7 * 60 * 60 * 1000), read: false },
    { id: '9', title: 'Conference Invitation', message: 'You are invited to present at the International Math Conference.', type: 'info', timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), read: false },
    { id: '10', title: 'Grant Application', message: 'Grant application deadline is approaching.', type: 'warning', timestamp: new Date(Date.now() - 9 * 60 * 60 * 1000), read: false },
    { id: '11', title: 'Course Update', message: 'Data Structures course syllabus updated.', type: 'info', timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000), read: false },
    { id: '12', title: 'Profile Updated', message: 'Your profile was updated successfully.', type: 'success', timestamp: new Date(Date.now() - 11 * 60 * 60 * 1000), read: false },
    { id: '13', title: 'Award Nomination', message: 'You have been nominated for the Excellence in Teaching Award.', type: 'success', timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000), read: false },
    { id: '14', title: 'New Collaboration', message: 'Collaboration request from Dr. Alice Chen.', type: 'info', timestamp: new Date(Date.now() - 13 * 60 * 60 * 1000), read: false },
    { id: '15', title: 'Research Funding', message: 'Research funding approved for your AI project.', type: 'success', timestamp: new Date(Date.now() - 14 * 60 * 60 * 1000), read: false },
    { id: '16', title: 'Teaching Assignment', message: 'You have been assigned to teach Linear Algebra.', type: 'info', timestamp: new Date(Date.now() - 15 * 60 * 60 * 1000), read: false },
    { id: '17', title: 'Alumni Event', message: 'Alumni event scheduled for next month.', type: 'info', timestamp: new Date(Date.now() - 16 * 60 * 60 * 1000), read: false },
    { id: '18', title: 'Library Notice', message: 'Library will be closed for renovation next week.', type: 'warning', timestamp: new Date(Date.now() - 17 * 60 * 60 * 1000), read: false },
    { id: '19', title: 'Policy Change', message: 'New policy on remote teaching announced.', type: 'warning', timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000), read: false },
    { id: '20', title: 'General Announcement', message: 'Welcome to the new academic year!', type: 'info', timestamp: new Date(Date.now() - 19 * 60 * 60 * 1000), read: false },
  ],

  // Mock data
  meetings: [
    {
      id: '1',
      title: 'Department Meeting',
      date: '2024-01-15',
      time: '10:00',
      location: 'Conference Room A',
      attendees: ['Dr. Sarah Chen', 'Prof. John Doe'],
      description: 'Monthly department review'
    }
  ],
  
  faculty: [
    {
      id: '1',
      name: 'Dr. Sarah Chen',
      email: 'sarah.chen@university.edu',
      department: 'Computer Science',
      position: 'Professor',
      phone: '+1 (555) 123-4567',
      hireDate: '2020-01-15',
      status: 'active',
      role: 'admin'
    },
    {
      id: '2',
      name: 'Prof. John Doe',
      email: 'john.doe@university.edu',
      department: 'Mathematics',
      position: 'Associate Professor',
      phone: '+1 (555) 234-5678',
      hireDate: '2019-08-20',
      status: 'active',
      role: 'faculty'
    }
  ],
  
  courses: [
    {
      id: '1',
      name: 'Data Structures',
      code: 'CS201',
      department: 'Computer Science',
      credits: 3,
      faculty: 'Dr. Sarah Chen',
      semester: 'Fall 2024'
    },
    {
      id: '2',
      name: 'Calculus I',
      code: 'MATH101',
      department: 'Mathematics',
      credits: 4,
      faculty: 'Prof. John Doe',
      semester: 'Fall 2024',
      description: 'Introduction to Calculus for first-year students.'
    }
  ],
  
  publications: [
    { id: '1', title: 'Mathematical Foundations of Machine Learning', journal: 'Journal of Mathematics and AI', doi: '10.1000/201', year: 2025, authors: ['Prof. John Doe'], status: 'published', citations: 34 },
    { id: '2', title: 'Calculus in Modern Engineering', journal: 'Engineering Mathematics Review', doi: '10.1000/202', year: 2024, authors: ['Prof. John Doe'], status: 'published', citations: 28 },
    { id: '3', title: 'Optimization Techniques for Data Science', journal: 'Data Science Journal', doi: '10.1000/203', year: 2023, authors: ['Prof. John Doe'], status: 'published', citations: 19 },
    { id: '4', title: 'Numerical Methods in Physics', journal: 'Physics Letters', doi: '10.1000/204', year: 2022, authors: ['Prof. John Doe'], status: 'published', citations: 22 },
    { id: '5', title: 'Linear Algebra for Computer Vision', journal: 'Computer Vision Annals', doi: '10.1000/205', year: 2021, authors: ['Prof. John Doe'], status: 'published', citations: 17 },
    { id: '6', title: 'Probability Theory in AI', journal: 'AI & Probability', doi: '10.1000/206', year: 2020, authors: ['Prof. John Doe'], status: 'published', citations: 15 },
    { id: '7', title: 'Differential Equations in Biology', journal: 'Biomathematics Journal', doi: '10.1000/207', year: 2025, authors: ['Prof. John Doe'], status: 'published', citations: 13 },
    { id: '8', title: 'Stochastic Processes and Applications', journal: 'Stochastic Analysis Letters', doi: '10.1000/208', year: 2024, authors: ['Prof. John Doe'], status: 'published', citations: 11 },
    { id: '9', title: 'Discrete Mathematics for Computer Science', journal: 'Discrete Math Today', doi: '10.1000/209', year: 2023, authors: ['Prof. John Doe'], status: 'published', citations: 14 },
    { id: '10', title: 'Graph Theory in Network Analysis', journal: 'Networks Journal', doi: '10.1000/210', year: 2022, authors: ['Prof. John Doe'], status: 'published', citations: 10 },
    { id: '11', title: 'Complex Analysis in Engineering', journal: 'Engineering Analysis', doi: '10.1000/211', year: 2021, authors: ['Prof. John Doe'], status: 'published', citations: 9 },
    { id: '12', title: 'Statistical Methods for Big Data', journal: 'Big Data Review', doi: '10.1000/212', year: 2020, authors: ['Prof. John Doe'], status: 'published', citations: 8 },
    { id: '13', title: 'Machine Learning for Healthcare', journal: 'Healthcare AI Journal', doi: '10.1000/213', year: 2025, authors: ['Prof. John Doe'], status: 'published', citations: 16 },
    { id: '14', title: 'Algebraic Structures in Cryptography', journal: 'Crypto Math Letters', doi: '10.1000/214', year: 2024, authors: ['Prof. John Doe'], status: 'published', citations: 12 },
    { id: '15', title: 'Numerical Linear Algebra', journal: 'Linear Algebra Journal', doi: '10.1000/215', year: 2023, authors: ['Prof. John Doe'], status: 'published', citations: 7 },
    { id: '16', title: 'Partial Differential Equations', journal: 'PDE Annals', doi: '10.1000/216', year: 2022, authors: ['Prof. John Doe'], status: 'published', citations: 6 },
    { id: '17', title: 'Topology in Data Analysis', journal: 'Topology Review', doi: '10.1000/217', year: 2021, authors: ['Prof. John Doe'], status: 'published', citations: 5 },
    { id: '18', title: 'Combinatorics and Algorithms', journal: 'Algorithms Journal', doi: '10.1000/218', year: 2020, authors: ['Prof. John Doe'], status: 'published', citations: 4 },
    { id: '19', title: 'Mathematical Logic in AI', journal: 'Logic & AI', doi: '10.1000/219', year: 2025, authors: ['Prof. John Doe'], status: 'published', citations: 18 },
    { id: '20', title: 'Probability Models in Finance', journal: 'Finance Math Letters', doi: '10.1000/220', year: 2024, authors: ['Prof. John Doe'], status: 'published', citations: 20 },
    { id: '9', title: 'Discrete Mathematics for Computer Science', journal: 'Discrete Math Today', doi: '10.1000/209', year: 2023, authors: ['Prof. John Doe'], status: 'published', citations: 9 },
    { id: '10', title: 'Graph Theory in Network Analysis', journal: 'Networks and Graphs', doi: '10.1000/210', year: 2022, authors: ['Prof. John Doe'], status: 'published', citations: 8 },
    { id: '11', title: 'Complex Analysis in Engineering', journal: 'Engineering Analysis', doi: '10.1000/211', year: 2021, authors: ['Prof. John Doe'], status: 'published', citations: 7 },
    { id: '12', title: 'Real Analysis for Data Science', journal: 'Data Science Review', doi: '10.1000/212', year: 2020, authors: ['Prof. John Doe'], status: 'published', citations: 6 },
    { id: '13', title: 'Algebraic Structures in Cryptography', journal: 'Cryptography Letters', doi: '10.1000/213', year: 2025, authors: ['Prof. John Doe'], status: 'published', citations: 5 },
    { id: '14', title: 'Topology in Modern Mathematics', journal: 'Mathematics Today', doi: '10.1000/214', year: 2024, authors: ['Prof. John Doe'], status: 'published', citations: 4 },
    { id: '15', title: 'Combinatorics and Its Applications', journal: 'Combinatorics Journal', doi: '10.1000/215', year: 2023, authors: ['Prof. John Doe'], status: 'published', citations: 3 },
    { id: '16', title: 'Mathematical Logic in Computer Science', journal: 'Logic and Computation', doi: '10.1000/216', year: 2022, authors: ['Prof. John Doe'], status: 'published', citations: 2 },
    { id: '17', title: 'Set Theory and Foundations', journal: 'Foundations of Mathematics', doi: '10.1000/217', year: 2021, authors: ['Prof. John Doe'], status: 'published', citations: 2 },
    { id: '18', title: 'Mathematics in Artificial Intelligence', journal: 'AI Mathematics', doi: '10.1000/218', year: 2020, authors: ['Prof. John Doe'], status: 'published', citations: 1 },
    { id: '19', title: 'Functional Analysis in Machine Learning', journal: 'Machine Learning Letters', doi: '10.1000/219', year: 2025, authors: ['Prof. John Doe'], status: 'published', citations: 1 },
    { id: '20', title: 'Mathematics for Quantum Computing', journal: 'Quantum Computing Journal', doi: '10.1000/220', year: 2024, authors: ['Prof. John Doe'], status: 'published', citations: 0 },
  ],
  subjects: [],
  mentees: [],
  
  attendanceRecords: [
    {
      id: '1',
      studentId: 'ST2024001',
      studentName: 'Alice Johnson',
      courseId: '1',
      date: '2024-01-15',
      status: 'present'
    }
  ],
  
  settings: {
    profile: {
      name: 'Dr. Sarah Chen',
      email: 'sarah.chen@university.edu',
      department: 'Computer Science',
      bio: 'Senior faculty member with 15+ years of experience'
    },
    security: {
      twoFactorEnabled: false,
      passwordLastChanged: new Date('2023-12-01')
    },
    notifications: {
      emailNotifications: true,
      pushNotifications: true,
      academicUpdates: true,
      researchAlerts: true,
      performanceReports: false,
      recruitment: true,
      attendance: true,
      research: true,
      performance: true
    },
    preferences: {
      theme: 'light',
      language: 'English',
      fontSize: 'medium',
      highContrast: false,
      systemName: 'FacultyVerse',
      logo: '',
      themeColor: '#6366f1',
      landingPage: 'dashboard'
    },
    privacy: {
      profileVisibility: 'department',
      dataSharing: false,
      analyticsOptOut: false
    }
  },

  // Recruitment candidates
  recruitmentCandidates: [],
  setRecruitmentCandidates: (candidates) => set({ recruitmentCandidates: candidates }),
  // Base actions
  setUser: (user) => set({ user }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
    return { theme: newTheme };
  }),
  addNotification: (notification) => set((state) => ({
    notifications: [{
      ...notification,
      id: generateId(),
      timestamp: new Date(),
      read: false
    }, ...state.notifications]
  })),
  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    )
  })),
  clearNotifications: () => set({ notifications: [] }),

  // Meeting actions
  addMeeting: (meeting) => set((state) => ({
    meetings: [...state.meetings, { ...meeting, id: generateId() }]
  })),
  updateMeeting: (id, updates) => set((state) => ({
    meetings: state.meetings.map(meeting => 
      meeting.id === id ? { ...meeting, ...updates } : meeting
    )
  })),
  deleteMeeting: (id) => set((state) => ({
    meetings: state.meetings.filter(meeting => meeting.id !== id)
  })),

  // Faculty actions
  addFaculty: (faculty) => set((state) => ({
    faculty: [...state.faculty, { ...faculty, id: generateId() }]
  })),
  updateFaculty: (id, updates) => set((state) => ({
    faculty: state.faculty.map(f => f.id === id ? { ...f, ...updates } : f)
  })),
  deleteFaculty: (id) => set((state) => ({
    faculty: state.faculty.filter(f => f.id !== id)
  })),

  // Course actions
  addCourse: (course) => set((state) => ({
    courses: [...state.courses, { ...course, id: generateId() }]
  })),
  updateCourse: (id, updates) => set((state) => ({
    courses: state.courses.map(c => c.id === id ? { ...c, ...updates } : c)
  })),
  deleteCourse: (id) => set((state) => ({
    courses: state.courses.filter(c => c.id !== id)
  })),

  // Subject actions
  addSubject: (subject) => set((state) => ({
    subjects: [...state.subjects, { ...subject, id: generateId() }]
  })),
  updateSubject: (id, updates) => set((state) => ({
    subjects: state.subjects.map(s => s.id === id ? { ...s, ...updates } : s)
  })),
  deleteSubject: (id) => set((state) => ({
    subjects: state.subjects.filter(s => s.id !== id)
  })),

  // Mentee actions
  addMentee: (mentee) => set((state) => ({
    mentees: [...state.mentees, { ...mentee, id: generateId() }]
  })),
  updateMentee: (id, updates) => set((state) => ({
    mentees: state.mentees.map(m => m.id === id ? { ...m, ...updates } : m)
  })),
  deleteMentee: (id) => set((state) => ({
    mentees: state.mentees.filter(m => m.id !== id)
  })),

  // Publication actions
  addPublication: (publication) => set((state) => ({
    publications: [...state.publications, { ...publication, id: generateId() }]
  })),
  updatePublication: (id, updates) => set((state) => ({
    publications: state.publications.map(p => p.id === id ? { ...p, ...updates } : p)
  })),
  deletePublication: (id) => set((state) => ({
    publications: state.publications.filter(p => p.id !== id)
  })),

  // Attendance actions
  markAttendance: (studentId, studentName, courseId, status) => set((state) => ({
    attendanceRecords: [...state.attendanceRecords, {
      id: generateId(),
      studentId,
      studentName,
      courseId,
      date: new Date().toISOString().split('T')[0],
      status
    }]
  })),

  // Settings actions
  updateSettings: (section, updates) => set((state) => ({
    settings: {
      ...state.settings,
      [section]: { ...state.settings[section], ...updates }
    }
  }))
}));