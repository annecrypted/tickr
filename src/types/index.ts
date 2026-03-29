export interface User {
  id: string;
  username: string;
  email: string;
  bio: string;
  profileImage: string;
  link: string;
  interests: string[];
  followers: string[];
  following: string[];
  createdAt: Date;
}

export interface School {
  id: string;
  name: string;
  userId: string;
  isActive: boolean;
  status?: 'active' | 'inactive' | 'part-time' | 'dual-enrollment' | 'certificate-program' | 'backburner';
  degreeType?: string; // e.g., "BACHELORS", "ASSOCIATE IN CRIMINAL JUSTICE", "USA HIGH SCHOOL DIPLOMA"
  isCollapsed?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SchoolYear {
  id: string;
  name: string; // freshman, sophomore, junior, senior, graduate, etc.
  schoolId: string;
  userId: string;
  isActive: boolean;
  isCollapsed?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  schoolYearId: string;
  userId: string;
  parentSubjectId?: string; // For sub-subjects
  credits?: number;
  semester?: 'fall-semester' | 'winter-break' | 'spring-semester' | 'summer-break';
  isCollapsed?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SubjectDetail {
  id: string;
  name: string;
  description: string;
  subSubjects: string[];
  currentClasses: ClassInfo[];
  upcomingClasses: ClassInfo[];
  resources: ResourceLink[];
  progressTracking: ProgressInfo;
}

export interface ClassInfo {
  id: string;
  name: string;
  type: 'current' | 'upcoming';
  semester: string;
  description: string;
  prerequisites?: string[];
  credits: number;
}

export interface ResourceLink {
  id: string;
  title: string;
  url: string;
  type: 'khan-academy' | 'khurana-academy' | 'alex-myers-youtube' | 'mit-opencourseware' | 'other';
  description?: string;
}

export interface ProgressInfo {
  completedTopics: string[];
  currentTopic: string;
  totalTopics: number;
  progressPercentage: number;
}

// Navigation Types
export interface NavigationState {
  currentPath: string[];
  breadcrumbs: BreadcrumbItem[];
  canGoBack: boolean;
  canGoHome: boolean;
}

export interface BreadcrumbItem {
  label: string;
  path: string;
  isClickable: boolean;
}

export interface Semester {
  id: string;
  name: 'fall-semester' | 'winter-break' | 'spring-semester' | 'summer-break';
  schoolYearId: string;
  totalCredits: number;
  subjects: Subject[];
}

export interface ExperienceCategory {
  id: string;
  name: 'scholarships' | 'employment' | 'research' | 'volunteer-positions' | 'conferences-events' | 'ambassadorships' | 'student-led' | 'startups';
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  linkedinCompanyId?: string; // For LinkedIn company lookup
  description?: string;
  stage: 'havent-heard-back' | 'talking' | 'scheduled-interview-1' | 'scheduled-interview-2' | 'scheduled-interview-3' | 'final-round' | 'waiting-decision' | 'accepted' | 'rejected' | 'withdrawn';
  deadline?: Date;
  status: 'applied' | 'in-progress' | 'completed' | 'rejected' | 'pending';
  categoryId: string;
  userId: string;
  tasks: Task[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TodoList {
  id: string;
  title: string;
  color: string;
  isPrivate: boolean;
  userId: string;
  isCollapsed: boolean;
  category?: 'completed' | 'pending' | 'upcoming-soon' | 'upcoming-later' | 'overdue' | 'home-dorm' | 'crafts'; // Updated categories
  subjectId?: string; // Link to subject
  experienceItemId?: string; // Link to experience item
  createdAt: Date;
  updatedAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  listId: string;
  userId: string;
  parentTaskId?: string; // For subtasks
  dueDate?: Date;
  dueTime?: string; // Time in HH:MM format
  completedAt?: Date;
  likes: string[]; // User IDs who liked
  dislikes: string[]; // User IDs who disliked
  comments: Comment[];
  category?: 'completed' | 'pending' | 'upcoming-soon' | 'upcoming-later' | 'overdue' | 'home-dorm' | 'crafts'; // Updated categories
  subjectId?: string; // Link to subject
  experienceItemId?: string; // Link to experience item
  tags?: string[]; // Subject tags, institution tags, general category tags
  createdAt: Date;
  updatedAt: Date;
}

export interface MediaItem {
  id: string;
  title: string;
  type: 'movie' | 'film' | 'podcast' | 'tv-show' | 'book';
  status: 'watching' | 'completed' | 'plan-to-watch' | 'dropped' | 'on-hold';
  progress?: {
    current: number; // Current episode/chapter/etc
    total?: number; // Total episodes/chapters/etc
    percentage?: number; // For podcasts/audiobooks
  };
  rating?: number; // 1-10 scale
  review?: string;
  startDate?: Date;
  endDate?: Date;
  userId: string;
  // IMDB/External data
  externalId?: string; // IMDB ID, Spotify ID, etc
  poster?: string;
  year?: number;
  genre?: string[];
  director?: string;
  cast?: string[];
  plot?: string;
  runtime?: number; // in minutes
  createdAt: Date;
  updatedAt: Date;
}

export interface Comment {
  id: string;
  content: string;
  userId: string;
  taskId: string;
  createdAt: Date;
}

export interface Event {
  id: string;
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  type: 'meeting' | 'task' | 'reminder';
  color?: string;
  location?: string;
  attendees?: string[];
  hasAlarm: boolean;
  alarmMinutes?: number; // Minutes before event to trigger alarm
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TimelineItem {
  id: string;
  type: 'task_completed';
  userId: string;
  taskId: string;
  createdAt: Date;
}

// Digital Usage Tracking Types
export interface AppUsage {
  id: string;
  appName: string;
  category: 'social' | 'productivity' | 'entertainment' | 'education' | 'communication' | 'shopping' | 'news' | 'other';
  timeSpent: number; // in minutes
  openCount: number;
  date: Date;
  userId: string;
}

export interface WebsiteUsage {
  id: string;
  domain: string;
  url: string;
  title?: string;
  category: 'social' | 'productivity' | 'entertainment' | 'education' | 'communication' | 'shopping' | 'news' | 'other';
  timeSpent: number; // in minutes
  visitCount: number;
  date: Date;
  userId: string;
}

export interface GitHubStats {
  id: string;
  username: string;
  totalCommits: number;
  commitsToday: number;
  currentStreak: number;
  longestStreak: number;
  contributionsThisWeek: number;
  contributionsThisMonth: number;
  contributionsThisYear: number;
  topLanguages: { language: string; percentage: number; color: string }[];
  recentRepos: { name: string; language: string; stars: number; lastCommit: Date }[];
  date: Date;
  userId: string;
}

export interface DigitalWellnessGoal {
  id: string;
  type: 'daily-limit' | 'app-limit' | 'break-reminder' | 'focus-time';
  target: number; // in minutes or count
  category?: string;
  appName?: string;
  isActive: boolean;
  userId: string;
  createdAt: Date;
}

// Habit Tracking Types
export interface Habit {
  id: string;
  name: string;
  description?: string;
  category: 'health' | 'productivity' | 'learning' | 'fitness' | 'mindfulness' | 'social' | 'creative' | 'other';
  type: 'boolean' | 'numeric' | 'duration' | 'checklist';
  targetValue?: number; // For numeric/duration habits
  targetUnit?: string; // e.g., 'minutes', 'pages', 'glasses', 'steps'
  frequency: 'daily' | 'weekly' | 'monthly';
  reminderTime?: string; // HH:MM format
  isActive: boolean;
  color: string;
  icon?: string;
  streak: number;
  longestStreak: number;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface HabitEntry {
  id: string;
  habitId: string;
  date: Date;
  completed: boolean;
  value?: number; // For numeric/duration habits
  notes?: string;
  mood?: 1 | 2 | 3 | 4 | 5; // 1 = very bad, 5 = excellent
  userId: string;
  createdAt: Date;
}

export interface HabitTemplate {
  id: string;
  name: string;
  description: string;
  category: 'health' | 'productivity' | 'learning' | 'fitness' | 'mindfulness' | 'social' | 'creative' | 'other';
  type: 'boolean' | 'numeric' | 'duration' | 'checklist';
  targetValue?: number;
  targetUnit?: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  color: string;
  icon: string;
  isPopular: boolean;
}

export interface HabitStats {
  habitId: string;
  totalEntries: number;
  completionRate: number; // percentage
  currentStreak: number;
  longestStreak: number;
  averageValue?: number; // For numeric habits
  weeklyProgress: number[];
  monthlyProgress: number[];
  lastCompleted?: Date;
}

export interface MoodEntry {
  id: string;
  date: Date;
  mood: 1 | 2 | 3 | 4 | 5; // 1 = very bad, 5 = excellent
  energy: 1 | 2 | 3 | 4 | 5;
  stress: 1 | 2 | 3 | 4 | 5;
  notes?: string;
  tags?: string[];
  userId: string;
  createdAt: Date;
}

export interface JournalEntry {
  id: string;
  title?: string;
  content: string;
  mood?: 1 | 2 | 3 | 4 | 5;
  tags?: string[];
  isPrivate: boolean;
  isLocked?: boolean; // NEW: For extra privacy protection
  password?: string; // NEW: Optional password for locked entries
  date: Date;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Planning Types
export interface PlanningMilestone {
  id: string;
  year: number;
  title: string;
  type: 'education' | 'career' | 'certification' | 'program';
  status: 'planned' | 'in-progress' | 'completed' | 'cancelled';
  institution?: string;
  duration?: string;
  description?: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PlanningGoal {
  id: string;
  title: string;
  description?: string;
  category: 'short-term' | 'long-term';
  targetValue: number;
  currentProgress: number;
  unit: string; // e.g., '%', 'hours', 'days', 'projects', 'skills'
  deadline?: Date;
  isCompleted: boolean;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Career Center Types
export interface Resume {
  id: string;
  title: string;
  version: string;
  content: string; // JSON string of resume data
  isActive: boolean;
  targetRole?: string;
  targetIndustry?: string;
  lastModified: Date;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ResumeTip {
  id: string;
  category: 'formatting' | 'content' | 'keywords' | 'experience' | 'skills' | 'education' | 'general';
  title: string;
  description: string;
  source: 'ai-analysis' | 'industry-trends' | 'ats-optimization' | 'recruiter-insights';
  priority: 'high' | 'medium' | 'low';
  isRead: boolean;
  resumeId?: string; // If tip is specific to a resume
  userId: string;
  createdAt: Date;
}

export interface CareerResource {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'video' | 'template' | 'checklist' | 'tool';
  category: 'resume' | 'interview' | 'networking' | 'job-search' | 'career-development';
  url?: string;
  content?: string;
  tags: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime?: number; // in minutes
  isBookmarked: boolean;
  userId: string;
  createdAt: Date;
}

export interface ApplicationContact {
  id: string;
  name: string;
  role: string;
  email?: string;
  phone?: string;
  linkedinUrl?: string;
  notes?: string;
  applicationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApplicationInterview {
  id: string;
  type: 'phone' | 'video' | 'onsite' | 'technical' | 'behavioral' | 'panel' | 'final';
  scheduledDate: Date;
  duration?: number; // in minutes
  location?: string;
  interviewers?: string[];
  notes?: string;
  feedback?: string;
  outcome?: 'passed' | 'failed' | 'pending';
  applicationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApplicationDocument {
  id: string;
  type: 'resume' | 'cover-letter' | 'portfolio' | 'transcript' | 'references' | 'other';
  name: string;
  url?: string;
  content?: string;
  applicationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApplicationNote {
  id: string;
  content: string;
  type: 'general' | 'interview' | 'follow-up' | 'research' | 'reminder';
  isImportant: boolean;
  applicationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface JobApplication {
  id: string;
  company: string;
  position: string;
  jobUrl?: string;
  status: 'interested' | 'applied' | 'phone-screen' | 'interviewing' | 'technical-round' | 'final-round' | 'offer' | 'rejected' | 'withdrawn' | 'accepted';
  priority: 'low' | 'medium' | 'high';
  applicationDate?: Date;
  deadline?: Date;
  responseDate?: Date;
  resumeUsed?: string; // Resume ID
  coverLetter?: string;
  jobDescription?: string;
  requirements?: string[];
  salary?: {
    min?: number;
    max?: number;
    currency: string;
    negotiable?: boolean;
  };
  benefits?: string[];
  location?: string;
  remote?: boolean;
  workType?: 'full-time' | 'part-time' | 'contract' | 'internship';
  experienceLevel?: 'entry' | 'mid' | 'senior';
  companySize?: 'startup' | 'small' | 'medium' | 'large' | 'enterprise';
  industry?: string;
  referralSource?: string;
  
  // Related data
  contacts: ApplicationContact[];
  interviews: ApplicationInterview[];
  documents: ApplicationDocument[];
  notes: ApplicationNote[];
  
  // Tracking
  followUpDate?: Date;
  lastActivity?: Date;
  tags?: string[];
  
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type Theme = 'light' | 'dark';

export type ViewMode = 'boards' | 'calendar' | 'explore' | 'profile' | 'school' | 'experience' | 'personal-projects' | 'career-center';

export type AuthMode = 'login' | 'register';

export type CalendarView = 'month' | 'week' | 'day';

export type ProfileTab = 'lists' | 'view' | 'involvement' | 'interest' | 'immigration' | 'planning' | 'health' | 'personal-logs' | 'digital';

export type MediaType = 'movie' | 'film' | 'podcast' | 'tv-show' | 'book';

export type MediaStatus = 'watching' | 'completed' | 'plan-to-watch' | 'dropped' | 'on-hold';

export type ExperienceCategoryType = 'scholarships' | 'employment' | 'research' | 'volunteer-positions' | 'conferences-events' | 'ambassadorships' | 'student-led' | 'startups';

export type ExperienceStage = 'havent-heard-back' | 'talking' | 'scheduled-interview-1' | 'scheduled-interview-2' | 'scheduled-interview-3' | 'final-round' | 'waiting-decision' | 'accepted' | 'rejected' | 'withdrawn';

export type CareerCenterTab = 'open-roles' | 'ai-assistant' | 'resumes' | 'applications' | 'resources';

export type ApplicationStatus = 'interested' | 'applied' | 'phone-screen' | 'interviewing' | 'technical-round' | 'final-round' | 'offer' | 'rejected' | 'withdrawn' | 'accepted';

export type ApplicationViewMode = 'kanban' | 'list' | 'timeline' | 'calendar' | 'analytics';

// Navigation Types
export type NavigationMode = 'default' | 'subject-overview' | 'subject-detail' | 'subsubject-detail';

// Habit Tracker Types
export type HabitType = 'boolean' | 'numeric' | 'duration' | 'checklist';
export type HabitCategory = 'health' | 'productivity' | 'learning' | 'fitness' | 'mindfulness' | 'social' | 'creative' | 'other';
export type HabitFrequency = 'daily' | 'weekly' | 'monthly';