// Mock data for the AI Student Study Planner

export interface Task {
  id: string;
  title: string;
  subject: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in-progress' | 'completed';
  dueDate: Date;
  estimatedTime: number; // in minutes
  description?: string;
}

export interface StudySession {
  id: string;
  subject: string;
  duration: number; // in minutes
  date: Date;
  type: 'study' | 'assignment' | 'exam-prep' | 'review';
}

export interface ChatMessage {
  id: string;
  message: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export interface DashboardStats {
  todayTasks: {
    completed: number;
    total: number;
  };
  weeklyHours: {
    target: number;
    actual: number;
  };
  productivity: number; // percentage
  streak: number; // days
}

// Mock Tasks
export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Complete React.js Assignment',
    subject: 'Computer Science',
    priority: 'high',
    status: 'in-progress',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    estimatedTime: 180,
    description: 'Build a responsive web application using React and TypeScript'
  },
  {
    id: '2',
    title: 'Study Chapter 5: Calculus',
    subject: 'Mathematics',
    priority: 'medium',
    status: 'pending',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    estimatedTime: 120,
    description: 'Review limits and derivatives concepts'
  },
  {
    id: '3',
    title: 'Physics Lab Report',
    subject: 'Physics',
    priority: 'urgent',
    status: 'pending',
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    estimatedTime: 90,
    description: 'Complete analysis of pendulum experiment'
  },
  {
    id: '4',
    title: 'Read Chapter 3: Data Structures',
    subject: 'Computer Science',
    priority: 'low',
    status: 'completed',
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    estimatedTime: 60,
    description: 'Understanding arrays and linked lists'
  },
  {
    id: '5',
    title: 'Prepare for History Quiz',
    subject: 'History',
    priority: 'medium',
    status: 'pending',
    dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    estimatedTime: 75,
    description: 'Review World War II timeline and key events'
  }
];

// Mock Study Sessions
export const mockStudySessions: StudySession[] = [
  { id: '1', subject: 'Mathematics', duration: 90, date: new Date(), type: 'study' },
  { id: '2', subject: 'Physics', duration: 60, date: new Date(Date.now() - 24 * 60 * 60 * 1000), type: 'assignment' },
  { id: '3', subject: 'Computer Science', duration: 120, date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), type: 'exam-prep' },
  { id: '4', subject: 'History', duration: 45, date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), type: 'review' },
  { id: '5', subject: 'Mathematics', duration: 75, date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), type: 'study' },
  { id: '6', subject: 'Physics', duration: 105, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), type: 'study' },
  { id: '7', subject: 'Computer Science', duration: 80, date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), type: 'assignment' }
];

// Mock Chat Messages
export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    message: 'Hello! I\'m your AI Study Assistant. How can I help you today?',
    sender: 'ai',
    timestamp: new Date(Date.now() - 10 * 60 * 1000)
  },
  {
    id: '2',
    message: 'I need help organizing my study schedule for this week.',
    sender: 'user',
    timestamp: new Date(Date.now() - 9 * 60 * 1000)
  },
  {
    id: '3',
    message: 'I\'d be happy to help! Based on your current tasks, I recommend focusing on your Physics Lab Report first since it\'s due tomorrow. Then allocate 2 hours for your React assignment. Would you like me to create a detailed schedule?',
    sender: 'ai',
    timestamp: new Date(Date.now() - 8 * 60 * 1000)
  },
  {
    id: '4',
    message: 'That sounds great! Can you also suggest some study techniques for calculus?',
    sender: 'user',
    timestamp: new Date(Date.now() - 5 * 60 * 1000)
  },
  {
    id: '5',
    message: 'Absolutely! For calculus, I recommend the Feynman Technique: 1) Choose a concept, 2) Explain it in simple terms, 3) Identify gaps in understanding, 4) Review and simplify. Also, practice problems daily and use visual aids for graphing concepts.',
    sender: 'ai',
    timestamp: new Date(Date.now() - 3 * 60 * 1000)
  }
];

// Mock Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  todayTasks: {
    completed: 3,
    total: 5
  },
  weeklyHours: {
    target: 25,
    actual: 18.5
  },
  productivity: 78,
  streak: 12
};

// Weekly study hours data for charts
export const weeklyStudyData = [
  { day: 'Mon', hours: 3.5, target: 4 },
  { day: 'Tue', hours: 2.8, target: 4 },
  { day: 'Wed', hours: 4.2, target: 4 },
  { day: 'Thu', hours: 3.1, target: 4 },
  { day: 'Fri', hours: 2.9, target: 4 },
  { day: 'Sat', hours: 1.8, target: 3 },
  { day: 'Sun', hours: 0.2, target: 2 }
];

// Subject distribution data for pie chart
export const subjectDistribution = [
  { name: 'Computer Science', value: 35, color: '#8B5CF6' },
  { name: 'Mathematics', value: 25, color: '#06B6D4' },
  { name: 'Physics', value: 20, color: '#10B981' },
  { name: 'History', value: 15, color: '#F59E0B' },
  { name: 'Other', value: 5, color: '#EF4444' }
];

// Progress data for line chart
export const progressData = [
  { month: 'Jan', completed: 12, planned: 15 },
  { month: 'Feb', completed: 19, planned: 18 },
  { month: 'Mar', completed: 24, planned: 22 },
  { month: 'Apr', completed: 18, planned: 20 },
  { month: 'May', completed: 28, planned: 25 },
  { month: 'Jun', completed: 22, planned: 24 }
];

export const aiRecommendations = [
  {
    id: '1',
    type: 'urgent',
    title: 'Physics Lab Report Due Tomorrow',
    description: 'Allocate 2-3 hours today to complete your lab analysis.',
    action: 'Start Now'
  },
  {
    id: '2',
    type: 'productivity',
    title: 'Best Study Time Detected',
    description: 'You\'re most productive between 2-4 PM. Schedule important tasks then.',
    action: 'Schedule'
  },
  {
    id: '3',
    type: 'break',
    title: 'Take a Break',
    description: 'You\'ve been studying for 90 minutes. Time for a 15-minute break!',
    action: 'Break Time'
  }
];

export const upcomingDeadlines = [
  { id: '1', task: 'Physics Lab Report', subject: 'Physics', dueIn: '1 day', priority: 'urgent' },
  { id: '2', task: 'React.js Assignment', subject: 'CS', dueIn: '2 days', priority: 'high' },
  { id: '3', task: 'Calculus Study Session', subject: 'Math', dueIn: '3 days', priority: 'medium' },
  { id: '4', task: 'History Quiz Prep', subject: 'History', dueIn: '4 days', priority: 'medium' }
];