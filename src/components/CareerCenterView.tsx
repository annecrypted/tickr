import React, { useState } from 'react';
import { Plus, Search, MapPin, Building, Clock, DollarSign, ExternalLink, Filter, Star, Briefcase, MessageCircle, Send, Bot, User, Trash2, Edit3, FileText, TrendingUp, Target, Award, X, Calendar, Phone, Video, Users, ChevronDown, ChevronUp, AlertCircle, CheckCircle, XCircle, BarChart3, PieChart, Activity, Eye, Archive, Bell, Flag, Tag, Link, Mail, Linkedin, StickyNote, Upload, Download } from 'lucide-react';
import { Resume, JobApplication, CareerResource, ResumeTip, CareerCenterTab, ApplicationStatus, ApplicationViewMode, ApplicationContact, ApplicationInterview, ApplicationDocument, ApplicationNote } from '../types';
import { analyzeResume, getJobMarketInsights, chatWithCareerBot, ResumeAnalysis, JobMarketInsights } from '../lib/openai';
import { format, isAfter, isBefore, addDays, differenceInDays } from 'date-fns';

// Mock job data
interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship';
  remote: boolean;
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  description: string;
  requirements: string[];
  benefits: string[];
  postedDate: Date;
  applicationDeadline?: Date;
  matchScore?: number;
  isBookmarked: boolean;
  companyLogo?: string;
  experienceLevel: 'entry' | 'mid' | 'senior';
  skills: string[];
}

const mockJobs: JobListing[] = [
  {
    id: '1',
    title: 'Frontend Developer',
    company: 'Google',
    location: 'Mountain View, CA',
    type: 'full-time',
    remote: true,
    salary: { min: 120000, max: 180000, currency: 'USD' },
    description: 'Join our team to build next-generation web applications using React, TypeScript, and modern web technologies.',
    requirements: ['3+ years React experience', 'TypeScript proficiency', 'Modern CSS frameworks', 'Git version control'],
    benefits: ['Health insurance', 'Stock options', 'Flexible PTO', 'Remote work'],
    postedDate: new Date('2024-03-10'),
    applicationDeadline: new Date('2024-04-15'),
    matchScore: 95,
    isBookmarked: false,
    experienceLevel: 'mid',
    skills: ['React', 'TypeScript', 'CSS', 'JavaScript', 'Git']
  },
  {
    id: '2',
    title: 'Cybersecurity Analyst',
    company: 'Microsoft',
    location: 'Seattle, WA',
    type: 'full-time',
    remote: false,
    salary: { min: 90000, max: 140000, currency: 'USD' },
    description: 'Protect our infrastructure and investigate security incidents. Perfect for someone passionate about cybersecurity.',
    requirements: ['Security+ certification', 'Network security knowledge', 'Incident response experience', 'Python scripting'],
    benefits: ['Comprehensive health coverage', 'Professional development budget', 'Flexible hours'],
    postedDate: new Date('2024-03-12'),
    applicationDeadline: new Date('2024-04-20'),
    matchScore: 88,
    isBookmarked: true,
    experienceLevel: 'entry',
    skills: ['Cybersecurity', 'Python', 'Network Security', 'Incident Response']
  },
  {
    id: '3',
    title: 'Software Engineering Intern',
    company: 'Apple',
    location: 'Cupertino, CA',
    type: 'internship',
    remote: false,
    salary: { min: 6000, max: 8000, currency: 'USD' },
    description: 'Summer internship program working on iOS applications and backend services.',
    requirements: ['Computer Science student', 'Swift or Objective-C knowledge', 'iOS development experience', 'Strong problem-solving skills'],
    benefits: ['Mentorship program', 'Housing assistance', 'Networking events', 'Full-time offer potential'],
    postedDate: new Date('2024-03-08'),
    applicationDeadline: new Date('2024-04-01'),
    matchScore: 82,
    isBookmarked: false,
    experienceLevel: 'entry',
    skills: ['Swift', 'iOS', 'Objective-C', 'Mobile Development']
  },
  {
    id: '4',
    title: 'Legal Research Assistant',
    company: 'Stanford Law School',
    location: 'Stanford, CA',
    type: 'part-time',
    remote: true,
    salary: { min: 25, max: 35, currency: 'USD' },
    description: 'Support faculty research in criminal law and constitutional law. Great for pre-law students.',
    requirements: ['Law or Political Science major', 'Research experience', 'Legal writing skills', 'Attention to detail'],
    benefits: ['Flexible schedule', 'Academic credit option', 'Faculty mentorship', 'Law school preparation'],
    postedDate: new Date('2024-03-14'),
    applicationDeadline: new Date('2024-04-10'),
    matchScore: 91,
    isBookmarked: true,
    experienceLevel: 'entry',
    skills: ['Legal Research', 'Writing', 'Criminal Law', 'Constitutional Law']
  },
  {
    id: '5',
    title: 'Full Stack Developer',
    company: 'Netflix',
    location: 'Los Gatos, CA',
    type: 'full-time',
    remote: true,
    salary: { min: 140000, max: 200000, currency: 'USD' },
    description: 'Build and maintain our streaming platform using React, Node.js, and cloud technologies.',
    requirements: ['5+ years full-stack experience', 'React and Node.js expertise', 'AWS/Cloud experience', 'Microservices architecture'],
    benefits: ['Unlimited PTO', 'Stock options', 'Top-tier health insurance', 'Learning budget'],
    postedDate: new Date('2024-03-11'),
    applicationDeadline: new Date('2024-04-25'),
    matchScore: 78,
    isBookmarked: false,
    experienceLevel: 'senior',
    skills: ['React', 'Node.js', 'AWS', 'Microservices', 'Full Stack']
  },
  {
    id: '6',
    title: 'Data Science Intern',
    company: 'Meta',
    location: 'Menlo Park, CA',
    type: 'internship',
    remote: false,
    salary: { min: 7000, max: 9000, currency: 'USD' },
    description: 'Work on machine learning projects to improve user experience across our platforms.',
    requirements: ['Statistics or CS background', 'Python and R proficiency', 'Machine learning knowledge', 'SQL experience'],
    benefits: ['Housing stipend', 'Transportation', 'Mentorship', 'Full-time conversion opportunity'],
    postedDate: new Date('2024-03-09'),
    applicationDeadline: new Date('2024-03-30'),
    matchScore: 85,
    isBookmarked: false,
    experienceLevel: 'entry',
    skills: ['Python', 'R', 'Machine Learning', 'SQL', 'Statistics']
  }
];

// Mock application data
const mockApplications: JobApplication[] = [
  {
    id: '1',
    company: 'Google',
    position: 'Frontend Developer',
    status: 'interviewing',
    priority: 'high',
    applicationDate: new Date('2024-03-15'),
    deadline: new Date('2024-04-15'),
    responseDate: new Date('2024-03-18'),
    jobUrl: 'https://careers.google.com/jobs/frontend-dev',
    jobDescription: 'Build next-generation web applications using React and TypeScript.',
    requirements: ['3+ years React', 'TypeScript', 'CSS frameworks'],
    salary: { min: 120000, max: 180000, currency: 'USD', negotiable: true },
    benefits: ['Health insurance', 'Stock options', 'Flexible PTO'],
    location: 'Mountain View, CA',
    remote: true,
    workType: 'full-time',
    experienceLevel: 'mid',
    companySize: 'large',
    industry: 'Technology',
    referralSource: 'LinkedIn',
    contacts: [
      {
        id: '1',
        name: 'Sarah Johnson',
        role: 'Engineering Manager',
        email: 'sarah.johnson@google.com',
        linkedinUrl: 'https://linkedin.com/in/sarahjohnson',
        notes: 'Very friendly, emphasized team collaboration',
        applicationId: '1',
        createdAt: new Date('2024-03-18'),
        updatedAt: new Date('2024-03-18')
      }
    ],
    interviews: [
      {
        id: '1',
        type: 'phone',
        scheduledDate: new Date('2024-03-22T14:00:00'),
        duration: 30,
        interviewers: ['Sarah Johnson'],
        notes: 'Initial screening call',
        outcome: 'passed',
        applicationId: '1',
        createdAt: new Date('2024-03-18'),
        updatedAt: new Date('2024-03-22')
      },
      {
        id: '2',
        type: 'technical',
        scheduledDate: new Date('2024-03-25T10:00:00'),
        duration: 90,
        location: 'Google Meet',
        interviewers: ['Alex Chen', 'Maria Rodriguez'],
        notes: 'Technical coding interview - React and algorithms',
        outcome: 'pending',
        applicationId: '1',
        createdAt: new Date('2024-03-22'),
        updatedAt: new Date('2024-03-22')
      }
    ],
    documents: [
      {
        id: '1',
        type: 'resume',
        name: 'Resume_Google_Frontend.pdf',
        applicationId: '1',
        createdAt: new Date('2024-03-15'),
        updatedAt: new Date('2024-03-15')
      },
      {
        id: '2',
        type: 'cover-letter',
        name: 'Cover_Letter_Google.pdf',
        applicationId: '1',
        createdAt: new Date('2024-03-15'),
        updatedAt: new Date('2024-03-15')
      }
    ],
    notes: [
      {
        id: '1',
        content: 'Company culture seems very collaborative. They use React 18 and are migrating to TypeScript.',
        type: 'research',
        isImportant: true,
        applicationId: '1',
        createdAt: new Date('2024-03-16'),
        updatedAt: new Date('2024-03-16')
      },
      {
        id: '2',
        content: 'Follow up after technical interview - send thank you email',
        type: 'follow-up',
        isImportant: false,
        applicationId: '1',
        createdAt: new Date('2024-03-25'),
        updatedAt: new Date('2024-03-25')
      }
    ],
    followUpDate: new Date('2024-03-26'),
    lastActivity: new Date('2024-03-25'),
    tags: ['frontend', 'react', 'high-priority'],
    userId: '1',
    createdAt: new Date('2024-03-15'),
    updatedAt: new Date('2024-03-25')
  },
  {
    id: '2',
    company: 'Microsoft',
    position: 'Cybersecurity Analyst',
    status: 'applied',
    priority: 'medium',
    applicationDate: new Date('2024-03-12'),
    deadline: new Date('2024-04-20'),
    jobUrl: 'https://careers.microsoft.com/cybersecurity',
    salary: { min: 90000, max: 140000, currency: 'USD' },
    location: 'Seattle, WA',
    remote: false,
    workType: 'full-time',
    experienceLevel: 'entry',
    companySize: 'large',
    industry: 'Technology',
    contacts: [],
    interviews: [],
    documents: [
      {
        id: '3',
        type: 'resume',
        name: 'Resume_Microsoft_Security.pdf',
        applicationId: '2',
        createdAt: new Date('2024-03-12'),
        updatedAt: new Date('2024-03-12')
      }
    ],
    notes: [
      {
        id: '3',
        content: 'Strong focus on Azure security. Should highlight cloud security experience.',
        type: 'research',
        isImportant: true,
        applicationId: '2',
        createdAt: new Date('2024-03-13'),
        updatedAt: new Date('2024-03-13')
      }
    ],
    followUpDate: new Date('2024-03-26'),
    lastActivity: new Date('2024-03-12'),
    tags: ['cybersecurity', 'azure', 'entry-level'],
    userId: '1',
    createdAt: new Date('2024-03-12'),
    updatedAt: new Date('2024-03-12')
  },
  {
    id: '3',
    company: 'Apple',
    position: 'Software Engineering Intern',
    status: 'rejected',
    priority: 'medium',
    applicationDate: new Date('2024-03-08'),
    deadline: new Date('2024-04-01'),
    responseDate: new Date('2024-03-20'),
    jobUrl: 'https://jobs.apple.com/intern',
    salary: { min: 6000, max: 8000, currency: 'USD' },
    location: 'Cupertino, CA',
    remote: false,
    workType: 'internship',
    experienceLevel: 'entry',
    companySize: 'large',
    industry: 'Technology',
    contacts: [],
    interviews: [],
    documents: [
      {
        id: '4',
        type: 'resume',
        name: 'Resume_Apple_Intern.pdf',
        applicationId: '3',
        createdAt: new Date('2024-03-08'),
        updatedAt: new Date('2024-03-08')
      }
    ],
    notes: [
      {
        id: '4',
        content: 'Rejection email mentioned high competition. Consider applying again next year with more iOS experience.',
        type: 'general',
        isImportant: true,
        applicationId: '3',
        createdAt: new Date('2024-03-20'),
        updatedAt: new Date('2024-03-20')
      }
    ],
    lastActivity: new Date('2024-03-20'),
    tags: ['internship', 'ios', 'rejected'],
    userId: '1',
    createdAt: new Date('2024-03-08'),
    updatedAt: new Date('2024-03-20')
  }
];

export const CareerCenterView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CareerCenterTab>('applications');
  const [jobs, setJobs] = useState<JobListing[]>(mockJobs);
  const [jobFilters, setJobFilters] = useState({
    search: '',
    location: '',
    type: 'all',
    remote: 'all',
    experienceLevel: 'all'
  });
  const [showJobFilters, setShowJobFilters] = useState(false);

  // Application tracking state
  const [applications, setApplications] = useState<JobApplication[]>(mockApplications);
  const [applicationViewMode, setApplicationViewMode] = useState<ApplicationViewMode>('kanban');
  const [showAddApplication, setShowAddApplication] = useState(false);
  const [showApplicationDetail, setShowApplicationDetail] = useState<string | null>(null);
  const [applicationFilters, setApplicationFilters] = useState({
    status: 'all',
    priority: 'all',
    company: '',
    position: ''
  });

  // AI Chat state
  const [chatMessages, setChatMessages] = useState<Array<{
    id: string;
    type: 'user' | 'bot';
    content: string;
    timestamp: Date;
  }>>([
    {
      id: '1',
      type: 'bot',
      content: `Hi! I'm your AI Career Assistant powered by GPT-4. I can help you with:

🔍 **Resume Analysis & Optimization**
📊 **Job Market Insights & Trends**  
✍️ **Cover Letter Writing**
🎯 **Interview Preparation**
💰 **Salary Negotiation Advice**
🌐 **Networking Strategies**
📈 **Career Development Planning**

What would you like to work on today?`,
      timestamp: new Date()
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Resume state
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [showAddResume, setShowAddResume] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<ResumeAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Resources state
  const [resources, setResources] = useState<CareerResource[]>([]);
  const [tips, setTips] = useState<ResumeTip[]>([]);

  const handleJobSearch = (filters: typeof jobFilters) => {
    let filtered = mockJobs;

    if (filters.search) {
      filtered = filtered.filter(job => 
        job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        job.company.toLowerCase().includes(filters.search.toLowerCase()) ||
        job.skills.some(skill => skill.toLowerCase().includes(filters.search.toLowerCase()))
      );
    }

    if (filters.location) {
      filtered = filtered.filter(job => 
        job.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.type !== 'all') {
      filtered = filtered.filter(job => job.type === filters.type);
    }

    if (filters.remote !== 'all') {
      filtered = filtered.filter(job => 
        filters.remote === 'remote' ? job.remote : !job.remote
      );
    }

    if (filters.experienceLevel !== 'all') {
      filtered = filtered.filter(job => job.experienceLevel === filters.experienceLevel);
    }

    setJobs(filtered);
  };

  const handleBookmarkJob = (jobId: string) => {
    setJobs(prev => prev.map(job => 
      job.id === jobId ? { ...job, isBookmarked: !job.isBookmarked } : job
    ));
  };

  const handleApplyToJob = (job: JobListing) => {
    const newApplication: JobApplication = {
      id: Date.now().toString(),
      company: job.company,
      position: job.title,
      jobUrl: `https://careers.${job.company.toLowerCase()}.com/jobs/${job.id}`,
      status: 'interested',
      priority: 'medium',
      location: job.location,
      remote: job.remote,
      salary: job.salary,
      workType: job.type,
      experienceLevel: job.experienceLevel,
      contacts: [],
      interviews: [],
      documents: [],
      notes: [],
      userId: '1',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    setApplications(prev => [...prev, newApplication]);
    alert(`Added ${job.title} at ${job.company} to your applications!`);
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      type: 'user' as const,
      content: chatInput,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsTyping(true);

    try {
      const response = await chatWithCareerBot(chatInput, {
        resumes,
        applications,
        currentAnalysis
      });

      const botMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot' as const,
        content: response,
        timestamp: new Date()
      };

      setChatMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot' as const,
        content: "I'm sorry, I'm having trouble responding right now. Please try again!",
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleAddResume = () => {
    // Mock resume creation
    const newResume: Resume = {
      id: Date.now().toString(),
      title: 'Software Engineer Resume',
      version: '1.0',
      content: JSON.stringify({
        name: 'Your Name',
        email: 'your.email@example.com',
        skills: ['React', 'TypeScript', 'Python', 'AWS'],
        experience: ['Software Developer at Tech Company'],
        education: ['BS Computer Science']
      }),
      isActive: true,
      targetRole: 'Software Engineer',
      targetIndustry: 'Technology',
      lastModified: new Date(),
      userId: '1',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    setResumes(prev => [...prev, newResume]);
    setShowAddResume(false);
    alert('Resume created successfully!');
  };

  const getStatusColor = (status: ApplicationStatus) => {
    switch (status) {
      case 'interested': return 'bg-gray-100 text-gray-800';
      case 'applied': return 'bg-blue-100 text-blue-800';
      case 'phone-screen': return 'bg-yellow-100 text-yellow-800';
      case 'interviewing': return 'bg-orange-100 text-orange-800';
      case 'technical-round': return 'bg-purple-100 text-purple-800';
      case 'final-round': return 'bg-indigo-100 text-indigo-800';
      case 'offer': return 'bg-green-100 text-green-800';
      case 'accepted': return 'bg-green-200 text-green-900';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'withdrawn': return 'bg-gray-200 text-gray-700';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const getApplicationStats = () => {
    const total = applications.length;
    const applied = applications.filter(app => ['applied', 'phone-screen', 'interviewing', 'technical-round', 'final-round'].includes(app.status)).length;
    const interviewing = applications.filter(app => ['phone-screen', 'interviewing', 'technical-round', 'final-round'].includes(app.status)).length;
    const offers = applications.filter(app => app.status === 'offer').length;
    const rejected = applications.filter(app => app.status === 'rejected').length;
    
    return { total, applied, interviewing, offers, rejected };
  };

  const getUpcomingInterviews = () => {
    const upcoming: Array<{ application: JobApplication; interview: ApplicationInterview }> = [];
    
    applications.forEach(app => {
      app.interviews.forEach(interview => {
        if (isAfter(interview.scheduledDate, new Date()) && interview.outcome !== 'failed') {
          upcoming.push({ application: app, interview });
        }
      });
    });
    
    return upcoming.sort((a, b) => a.interview.scheduledDate.getTime() - b.interview.scheduledDate.getTime());
  };

  const getApplicationsNeedingFollowUp = () => {
    return applications.filter(app => 
      app.followUpDate && 
      isBefore(app.followUpDate, new Date()) &&
      !['rejected', 'withdrawn', 'accepted'].includes(app.status)
    );
  };

  const filteredApplications = applications.filter(app => {
    if (applicationFilters.status !== 'all' && app.status !== applicationFilters.status) return false;
    if (applicationFilters.priority !== 'all' && app.priority !== applicationFilters.priority) return false;
    if (applicationFilters.company && !app.company.toLowerCase().includes(applicationFilters.company.toLowerCase())) return false;
    if (applicationFilters.position && !app.position.toLowerCase().includes(applicationFilters.position.toLowerCase())) return false;
    return true;
  });

  const renderOpenRoles = () => (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="neobrutalist-card p-4 rounded-lg">
        <div className="flex flex-col sm:flex-row gap-3 mb-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--text-secondary)]" size={16} />
            <input
              type="text"
              value={jobFilters.search}
              onChange={(e) => {
                const newFilters = { ...jobFilters, search: e.target.value };
                setJobFilters(newFilters);
                handleJobSearch(newFilters);
              }}
              placeholder="Search jobs, companies, or skills..."
              className="neobrutalist-input w-full pl-10 pr-4 py-2 rounded-lg"
            />
          </div>
          <button
            onClick={() => setShowJobFilters(!showJobFilters)}
            className="neobrutalist-button px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Filter size={16} />
            Filters
          </button>
        </div>

        {showJobFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-[var(--border)]">
            <div>
              <label className="block text-xs font-medium mb-1">Location</label>
              <input
                type="text"
                value={jobFilters.location}
                onChange={(e) => {
                  const newFilters = { ...jobFilters, location: e.target.value };
                  setJobFilters(newFilters);
                  handleJobSearch(newFilters);
                }}
                placeholder="City, State"
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Job Type</label>
              <select
                value={jobFilters.type}
                onChange={(e) => {
                  const newFilters = { ...jobFilters, type: e.target.value };
                  setJobFilters(newFilters);
                  handleJobSearch(newFilters);
                }}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                <option value="all">All Types</option>
                <option value="full-time">Full Time</option>
                <option value="part-time">Part Time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Remote</label>
              <select
                value={jobFilters.remote}
                onChange={(e) => {
                  const newFilters = { ...jobFilters, remote: e.target.value };
                  setJobFilters(newFilters);
                  handleJobSearch(newFilters);
                }}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                <option value="all">All</option>
                <option value="remote">Remote Only</option>
                <option value="onsite">On-site Only</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Experience</label>
              <select
                value={jobFilters.experienceLevel}
                onChange={(e) => {
                  const newFilters = { ...jobFilters, experienceLevel: e.target.value };
                  setJobFilters(newFilters);
                  handleJobSearch(newFilters);
                }}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                <option value="all">All Levels</option>
                <option value="entry">Entry Level</option>
                <option value="mid">Mid Level</option>
                <option value="senior">Senior Level</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Job Results */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">
            {jobs.length} jobs found
          </h3>
          <div className="text-xs text-[var(--text-secondary)]">
            Sorted by relevance
          </div>
        </div>

        {jobs.map(job => (
          <div key={job.id} className="neobrutalist-card p-4 rounded-lg hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-sm">{job.title}</h3>
                  {job.matchScore && job.matchScore > 80 && (
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                      {job.matchScore}% match
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)] mb-2">
                  <div className="flex items-center gap-1">
                    <Building size={12} />
                    <span className="font-medium">{job.company}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={12} />
                    <span>{job.location}</span>
                    {job.remote && <span className="text-blue-600">• Remote</span>}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    <span>{job.type}</span>
                  </div>
                </div>
                {job.salary && (
                  <div className="flex items-center gap-1 text-xs text-[var(--text-secondary)] mb-2">
                    <DollarSign size={12} />
                    <span>
                      ${job.salary.min.toLocaleString()} - ${job.salary.max.toLocaleString()} {job.salary.currency}
                      {job.type === 'internship' && '/month'}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleBookmarkJob(job.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    job.isBookmarked 
                      ? 'text-yellow-600 bg-yellow-100' 
                      : 'text-[var(--text-secondary)] hover:bg-gray-100'
                  }`}
                  title={job.isBookmarked ? 'Remove bookmark' : 'Bookmark job'}
                >
                  <Star size={16} className={job.isBookmarked ? 'fill-current' : ''} />
                </button>
              </div>
            </div>

            <p className="text-xs text-[var(--text-secondary)] mb-3 line-clamp-2">
              {job.description}
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-1 mb-3">
              {job.skills.slice(0, 5).map(skill => (
                <span
                  key={skill}
                  className="px-2 py-1 bg-[var(--accent)]/10 text-[var(--accent)] rounded text-xs font-medium"
                >
                  {skill}
                </span>
              ))}
              {job.skills.length > 5 && (
                <span className="px-2 py-1 bg-gray-100 text-[var(--text-secondary)] rounded text-xs">
                  +{job.skills.length - 5} more
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between">
              <div className="text-xs text-[var(--text-secondary)]">
                Posted {job.postedDate.toLocaleDateString()}
                {job.applicationDeadline && (
                  <span> • Deadline {job.applicationDeadline.toLocaleDateString()}</span>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleApplyToJob(job)}
                  className="neobrutalist-button px-4 py-2 rounded-lg text-xs font-semibold"
                >
                  Quick Apply
                </button>
                <button
                  onClick={() => window.open(`https://careers.${job.company.toLowerCase()}.com`, '_blank')}
                  className="px-4 py-2 border-2 border-[var(--text-primary)] rounded-lg text-xs font-semibold hover:bg-gray-100 transition-colors flex items-center gap-1"
                >
                  <ExternalLink size={12} />
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}

        {jobs.length === 0 && (
          <div className="neobrutalist-card p-8 rounded-lg text-center">
            <Search size={48} className="mx-auto text-[var(--text-secondary)] mb-4" />
            <h3 className="text-lg font-semibold mb-2">No jobs found</h3>
            <p className="text-[var(--text-secondary)] mb-4">
              Try adjusting your search criteria or filters to find more opportunities.
            </p>
            <button
              onClick={() => {
                setJobFilters({
                  search: '',
                  location: '',
                  type: 'all',
                  remote: 'all',
                  experienceLevel: 'all'
                });
                setJobs(mockJobs);
              }}
              className="neobrutalist-button px-4 py-2 rounded-lg"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const renderAIAssistant = () => (
    <div className="space-y-4">
      {/* Chat Interface */}
      <div className="neobrutalist-card rounded-lg overflow-hidden" style={{ height: '500px' }}>
        {/* Chat Header */}
        <div className="bg-[var(--accent)] text-white p-3 flex items-center gap-2">
          <Bot size={20} />
          <div>
            <h3 className="font-semibold">AI Career Assistant</h3>
            <p className="text-xs opacity-90">Powered by GPT-4</p>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-4 overflow-y-auto" style={{ height: '400px' }}>
          <div className="space-y-4">
            {chatMessages.map(message => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.type === 'bot' && (
                  <div className="w-8 h-8 bg-[var(--accent)] rounded-full flex items-center justify-center text-white flex-shrink-0">
                    <Bot size={16} />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3 rounded-lg text-sm ${
                    message.type === 'user'
                      ? 'bg-[var(--accent)] text-white'
                      : 'bg-gray-100 text-[var(--text-primary)]'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{message.content}</div>
                  <div className={`text-xs mt-1 opacity-70`}>
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
                {message.type === 'user' && (
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                    <User size={16} />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 bg-[var(--accent)] rounded-full flex items-center justify-center text-white">
                  <Bot size={16} />
                </div>
                <div className="bg-gray-100 p-3 rounded-lg">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Chat Input */}
        <div className="border-t border-[var(--border)] p-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
              placeholder="Ask me anything about your career..."
              className="neobrutalist-input flex-1 px-3 py-2 rounded-lg"
              disabled={isTyping}
            />
            <button
              onClick={handleSendMessage}
              disabled={!chatInput.trim() || isTyping}
              className="neobrutalist-button px-4 py-2 rounded-lg flex items-center gap-2"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderResumes = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">My Resumes</h3>
        <button
          onClick={() => setShowAddResume(true)}
          className="neobrutalist-button px-3 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={16} />
          New Resume
        </button>
      </div>

      {resumes.length === 0 ? (
        <div className="neobrutalist-card p-8 rounded-lg text-center">
          <FileText size={48} className="mx-auto text-[var(--text-secondary)] mb-4" />
          <h3 className="text-lg font-semibold mb-2">No resumes yet</h3>
          <p className="text-[var(--text-secondary)] mb-4">
            Create your first resume to get started with AI-powered analysis and optimization.
          </p>
          <button
            onClick={() => setShowAddResume(true)}
            className="neobrutalist-button px-4 py-2 rounded-lg"
          >
            Create Resume
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {resumes.map(resume => (
            <div key={resume.id} className="neobrutalist-card p-4 rounded-lg">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">{resume.title}</h4>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">
                    {resume.targetRole} • {resume.targetIndustry}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Last modified {resume.lastModified.toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {resume.isActive && (
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                      Active
                    </span>
                  )}
                  <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                    <Edit3 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Resume Modal */}
      {showAddResume && (
        <div className="career-resume-modal">
          <div className="modal-content p-4 max-w-md w-full">
            <h3 className="text-sm font-semibold mb-3">Create New Resume</h3>
            <p className="text-xs text-[var(--text-secondary)] mb-4">
              This is a simplified demo. In a full implementation, you'd have a complete resume builder.
            </p>
            <div className="flex gap-2">
              <button
                onClick={handleAddResume}
                className="neobrutalist-button flex-1 py-2 rounded-lg"
              >
                Create Demo Resume
              </button>
              <button
                onClick={() => setShowAddResume(false)}
                className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderApplications = () => {
    const stats = getApplicationStats();
    const upcomingInterviews = getUpcomingInterviews();
    const needFollowUp = getApplicationsNeedingFollowUp();

    return (
      <div className="space-y-4">
        {/* Header with Stats */}
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">Application Tracking</h3>
          <div className="flex items-center gap-2">
            <select
              value={applicationViewMode}
              onChange={(e) => setApplicationViewMode(e.target.value as ApplicationViewMode)}
              className="neobrutalist-input px-3 py-2 rounded-lg text-xs"
            >
              <option value="kanban">Kanban Board</option>
              <option value="list">List View</option>
              <option value="timeline">Timeline</option>
              <option value="analytics">Analytics</option>
            </select>
            <button
              onClick={() => setShowAddApplication(true)}
              className="neobrutalist-button px-3 py-2 rounded-lg flex items-center gap-2"
            >
              <Plus size={16} />
              Track Application
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <div className="neobrutalist-card p-3 rounded-lg text-center">
            <div className="text-lg font-bold text-[var(--text-primary)]">{stats.total}</div>
            <div className="text-xs text-[var(--text-secondary)]">Total</div>
          </div>
          <div className="neobrutalist-card p-3 rounded-lg text-center">
            <div className="text-lg font-bold text-blue-600">{stats.applied}</div>
            <div className="text-xs text-[var(--text-secondary)]">Applied</div>
          </div>
          <div className="neobrutalist-card p-3 rounded-lg text-center">
            <div className="text-lg font-bold text-orange-600">{stats.interviewing}</div>
            <div className="text-xs text-[var(--text-secondary)]">Interviewing</div>
          </div>
          <div className="neobrutalist-card p-3 rounded-lg text-center">
            <div className="text-lg font-bold text-green-600">{stats.offers}</div>
            <div className="text-xs text-[var(--text-secondary)]">Offers</div>
          </div>
          <div className="neobrutalist-card p-3 rounded-lg text-center">
            <div className="text-lg font-bold text-red-600">{stats.rejected}</div>
            <div className="text-xs text-[var(--text-secondary)]">Rejected</div>
          </div>
        </div>

        {/* Alerts */}
        {(upcomingInterviews.length > 0 || needFollowUp.length > 0) && (
          <div className="space-y-2">
            {upcomingInterviews.length > 0 && (
              <div className="neobrutalist-card p-3 rounded-lg bg-blue-50 border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar size={16} className="text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">Upcoming Interviews</span>
                </div>
                <div className="space-y-1">
                  {upcomingInterviews.slice(0, 3).map(({ application, interview }) => (
                    <div key={interview.id} className="text-xs text-blue-700">
                      {application.company} - {interview.type} interview on {format(interview.scheduledDate, 'MMM dd, HH:mm')}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {needFollowUp.length > 0 && (
              <div className="neobrutalist-card p-3 rounded-lg bg-yellow-50 border-yellow-200">
                <div className="flex items-center gap-2 mb-2">
                  <Bell size={16} className="text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-800">Follow-up Needed</span>
                </div>
                <div className="space-y-1">
                  {needFollowUp.slice(0, 3).map(app => (
                    <div key={app.id} className="text-xs text-yellow-700">
                      {app.company} - {app.position} (due {format(app.followUpDate!, 'MMM dd')})
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Filters */}
        <div className="neobrutalist-card p-3 rounded-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <select
              value={applicationFilters.status}
              onChange={(e) => setApplicationFilters(prev => ({ ...prev, status: e.target.value }))}
              className="neobrutalist-input px-3 py-2 rounded-lg text-xs"
            >
              <option value="all">All Statuses</option>
              <option value="interested">Interested</option>
              <option value="applied">Applied</option>
              <option value="phone-screen">Phone Screen</option>
              <option value="interviewing">Interviewing</option>
              <option value="technical-round">Technical Round</option>
              <option value="final-round">Final Round</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
              <option value="withdrawn">Withdrawn</option>
              <option value="accepted">Accepted</option>
            </select>
            <select
              value={applicationFilters.priority}
              onChange={(e) => setApplicationFilters(prev => ({ ...prev, priority: e.target.value }))}
              className="neobrutalist-input px-3 py-2 rounded-lg text-xs"
            >
              <option value="all">All Priorities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
            <input
              type="text"
              value={applicationFilters.company}
              onChange={(e) => setApplicationFilters(prev => ({ ...prev, company: e.target.value }))}
              placeholder="Filter by company..."
              className="neobrutalist-input px-3 py-2 rounded-lg text-xs"
            />
            <input
              type="text"
              value={applicationFilters.position}
              onChange={(e) => setApplicationFilters(prev => ({ ...prev, position: e.target.value }))}
              placeholder="Filter by position..."
              className="neobrutalist-input px-3 py-2 rounded-lg text-xs"
            />
          </div>
        </div>

        {/* Application View */}
        {applicationViewMode === 'kanban' && (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {['interested', 'applied', 'interviewing', 'offer', 'rejected'].map(status => (
              <div key={status} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium capitalize">{status.replace('-', ' ')}</h4>
                  <span className="text-xs text-[var(--text-secondary)]">
                    {filteredApplications.filter(app => {
                      if (status === 'interviewing') {
                        return ['phone-screen', 'interviewing', 'technical-round', 'final-round'].includes(app.status);
                      }
                      return app.status === status;
                    }).length}
                  </span>
                </div>
                <div className="space-y-2">
                  {filteredApplications
                    .filter(app => {
                      if (status === 'interviewing') {
                        return ['phone-screen', 'interviewing', 'technical-round', 'final-round'].includes(app.status);
                      }
                      return app.status === status;
                    })
                    .map(app => (
                      <div
                        key={app.id}
                        className="neobrutalist-card p-3 rounded-lg cursor-pointer hover:shadow-md transition-shadow"
                        onClick={() => setShowApplicationDetail(app.id)}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h5 className="font-medium text-sm">{app.position}</h5>
                          <Flag size={12} className={getPriorityColor(app.priority)} />
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] mb-2">{app.company}</p>
                        <div className="flex items-center justify-between">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                            {app.status.replace('-', ' ')}
                          </span>
                          <span className="text-xs text-[var(--text-secondary)]">
                            {format(app.createdAt, 'MMM dd')}
                          </span>
                        </div>
                        {app.interviews.length > 0 && (
                          <div className="mt-2 text-xs text-[var(--text-secondary)]">
                            {app.interviews.length} interview{app.interviews.length !== 1 ? 's' : ''}
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {applicationViewMode === 'list' && (
          <div className="space-y-2">
            {filteredApplications.map(app => (
              <div
                key={app.id}
                className="neobrutalist-card p-4 rounded-lg cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setShowApplicationDetail(app.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-semibold text-sm">{app.position}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                        {app.status.replace('-', ' ')}
                      </span>
                      <Flag size={12} className={getPriorityColor(app.priority)} />
                    </div>
                    <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)]">
                      <span>{app.company}</span>
                      <span>{app.location}</span>
                      {app.applicationDate && <span>Applied {format(app.applicationDate, 'MMM dd')}</span>}
                      {app.interviews.length > 0 && (
                        <span>{app.interviews.length} interview{app.interviews.length !== 1 ? 's' : ''}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle edit
                      }}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                    >
                      <Edit3 size={12} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowApplicationDetail(app.id);
                      }}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                    >
                      <Eye size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {applicationViewMode === 'analytics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="neobrutalist-card p-4 rounded-lg">
              <h4 className="text-sm font-semibold mb-3">Application Status Distribution</h4>
              <div className="space-y-2">
                {Object.entries(
                  applications.reduce((acc, app) => {
                    acc[app.status] = (acc[app.status] || 0) + 1;
                    return acc;
                  }, {} as Record<string, number>)
                ).map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between">
                    <span className="text-xs capitalize">{status.replace('-', ' ')}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full">
                        <div
                          className="h-full bg-[var(--accent)] rounded-full"
                          style={{ width: `${(count / applications.length) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium w-6">{count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="neobrutalist-card p-4 rounded-lg">
              <h4 className="text-sm font-semibold mb-3">Response Rate</h4>
              <div className="text-center">
                <div className="text-2xl font-bold text-[var(--accent)]">
                  {applications.length > 0 ? Math.round((stats.applied / stats.total) * 100) : 0}%
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {stats.applied} responses from {stats.total} applications
                </p>
              </div>
            </div>

            <div className="neobrutalist-card p-4 rounded-lg">
              <h4 className="text-sm font-semibold mb-3">Interview Success Rate</h4>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {stats.applied > 0 ? Math.round((stats.interviewing / stats.applied) * 100) : 0}%
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {stats.interviewing} interviews from {stats.applied} applications
                </p>
              </div>
            </div>

            <div className="neobrutalist-card p-4 rounded-lg">
              <h4 className="text-sm font-semibold mb-3">Average Response Time</h4>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {applications.filter(app => app.responseDate && app.applicationDate)
                    .reduce((acc, app) => {
                      const days = differenceInDays(app.responseDate!, app.applicationDate!);
                      return acc + days;
                    }, 0) / Math.max(applications.filter(app => app.responseDate && app.applicationDate).length, 1) || 0}
                  d
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Average days to hear back
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Application Detail Modal */}
        {showApplicationDetail && (
          <ApplicationDetailModal
            application={applications.find(app => app.id === showApplicationDetail)!}
            onClose={() => setShowApplicationDetail(null)}
            onUpdate={(updates) => {
              setApplications(prev => prev.map(app => 
                app.id === showApplicationDetail 
                  ? { ...app, ...updates, updatedAt: new Date() }
                  : app
              ));
            }}
          />
        )}

        {/* Add Application Modal */}
        {showAddApplication && (
          <AddApplicationModal
            onClose={() => setShowAddApplication(false)}
            onAdd={(newApp) => {
              setApplications(prev => [...prev, newApp]);
              setShowAddApplication(false);
            }}
          />
        )}

        {filteredApplications.length === 0 && (
          <div className="neobrutalist-card p-8 rounded-lg text-center">
            <Briefcase size={48} className="mx-auto text-[var(--text-secondary)] mb-4" />
            <h3 className="text-lg font-semibold mb-2">No applications found</h3>
            <p className="text-[var(--text-secondary)] mb-4">
              {applications.length === 0 
                ? "Start tracking your job applications to stay organized and follow up effectively."
                : "Try adjusting your filters to see more applications."
              }
            </p>
            <button
              onClick={() => setShowAddApplication(true)}
              className="neobrutalist-button px-4 py-2 rounded-lg"
            >
              Add Application
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderResources = () => (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold">Career Resources</h3>
      <div className="neobrutalist-card p-8 rounded-lg text-center">
        <Award size={48} className="mx-auto text-[var(--text-secondary)] mb-4" />
        <h3 className="text-lg font-semibold mb-2">Resources Coming Soon</h3>
        <p className="text-[var(--text-secondary)]">
          Career guides, templates, and learning resources will be available here.
        </p>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Career Center</h2>
      </div>

      {/* Tabs */}
      <div className="flex border-b-2 border-[var(--border)] overflow-x-auto">
        <button
          onClick={() => setActiveTab('applications')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap text-xs ${
            activeTab === 'applications'
              ? 'border-[var(--accent)] text-[var(--accent)]'
              : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          Applications
        </button>
        <button
          onClick={() => setActiveTab('open-roles')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap text-xs ${
            activeTab === 'open-roles'
              ? 'border-[var(--accent)] text-[var(--accent)]'
              : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          Open Roles
        </button>
        <button
          onClick={() => setActiveTab('ai-assistant')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap text-xs ${
            activeTab === 'ai-assistant'
              ? 'border-[var(--accent)] text-[var(--accent)]'
              : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          AI Assistant
        </button>
        <button
          onClick={() => setActiveTab('resumes')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap text-xs ${
            activeTab === 'resumes'
              ? 'border-[var(--accent)] text-[var(--accent)]'
              : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          Resumes
        </button>
        <button
          onClick={() => setActiveTab('resources')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap text-xs ${
            activeTab === 'resources'
              ? 'border-[var(--accent)] text-[var(--accent)]'
              : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          Resources
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'applications' && renderApplications()}
      {activeTab === 'open-roles' && renderOpenRoles()}
      {activeTab === 'ai-assistant' && renderAIAssistant()}
      {activeTab === 'resumes' && renderResumes()}
      {activeTab === 'resources' && renderResources()}
    </div>
  );
};

// Application Detail Modal Component
const ApplicationDetailModal: React.FC<{
  application: JobApplication;
  onClose: () => void;
  onUpdate: (updates: Partial<JobApplication>) => void;
}> = ({ application, onClose, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'interviews' | 'documents' | 'notes'>('overview');
  const [showAddInterview, setShowAddInterview] = useState(false);
  const [showAddNote, setShowAddNote] = useState(false);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="neobrutalist-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-4 border-b border-[var(--border)] flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold">{application.position}</h3>
            <p className="text-sm text-[var(--text-secondary)]">{application.company}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[var(--border)]">
          {['overview', 'interviews', 'documents', 'notes'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 text-sm font-medium capitalize ${
                activeTab === tab
                  ? 'border-b-2 border-[var(--accent)] text-[var(--accent)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-4">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1">Status</label>
                  <select
                    value={application.status}
                    onChange={(e) => onUpdate({ status: e.target.value as ApplicationStatus })}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  >
                    <option value="interested">Interested</option>
                    <option value="applied">Applied</option>
                    <option value="phone-screen">Phone Screen</option>
                    <option value="interviewing">Interviewing</option>
                    <option value="technical-round">Technical Round</option>
                    <option value="final-round">Final Round</option>
                    <option value="offer">Offer</option>
                    <option value="rejected">Rejected</option>
                    <option value="withdrawn">Withdrawn</option>
                    <option value="accepted">Accepted</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Priority</label>
                  <select
                    value={application.priority}
                    onChange={(e) => onUpdate({ priority: e.target.value as 'low' | 'medium' | 'high' })}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              {application.jobDescription && (
                <div>
                  <label className="block text-xs font-medium mb-1">Job Description</label>
                  <div className="p-3 bg-gray-50 rounded-lg text-sm">
                    {application.jobDescription}
                  </div>
                </div>
              )}

              {application.salary && (
                <div>
                  <label className="block text-xs font-medium mb-1">Salary Range</label>
                  <div className="text-sm">
                    ${application.salary.min?.toLocaleString()} - ${application.salary.max?.toLocaleString()} {application.salary.currency}
                    {application.salary.negotiable && <span className="text-[var(--text-secondary)]"> (Negotiable)</span>}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1">Application Date</label>
                  <input
                    type="date"
                    value={application.applicationDate ? format(application.applicationDate, 'yyyy-MM-dd') : ''}
                    onChange={(e) => onUpdate({ applicationDate: e.target.value ? new Date(e.target.value) : undefined })}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Follow-up Date</label>
                  <input
                    type="date"
                    value={application.followUpDate ? format(application.followUpDate, 'yyyy-MM-dd') : ''}
                    onChange={(e) => onUpdate({ followUpDate: e.target.value ? new Date(e.target.value) : undefined })}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'interviews' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold">Interviews</h4>
                <button
                  onClick={() => setShowAddInterview(true)}
                  className="neobrutalist-button px-3 py-2 rounded-lg flex items-center gap-2"
                >
                  <Plus size={16} />
                  Add Interview
                </button>
              </div>

              {application.interviews.length === 0 ? (
                <div className="text-center py-8 text-[var(--text-secondary)]">
                  No interviews scheduled yet
                </div>
              ) : (
                <div className="space-y-3">
                  {application.interviews.map(interview => (
                    <div key={interview.id} className="neobrutalist-card p-3 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div>
                          <h5 className="font-medium text-sm capitalize">{interview.type} Interview</h5>
                          <p className="text-xs text-[var(--text-secondary)]">
                            {format(interview.scheduledDate, 'MMM dd, yyyy HH:mm')}
                            {interview.duration && ` • ${interview.duration} minutes`}
                          </p>
                          {interview.location && (
                            <p className="text-xs text-[var(--text-secondary)]">{interview.location}</p>
                          )}
                          {interview.interviewers && interview.interviewers.length > 0 && (
                            <p className="text-xs text-[var(--text-secondary)]">
                              Interviewers: {interview.interviewers.join(', ')}
                            </p>
                          )}
                        </div>
                        {interview.outcome && (
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            interview.outcome === 'passed' ? 'bg-green-100 text-green-800' :
                            interview.outcome === 'failed' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {interview.outcome}
                          </span>
                        )}
                      </div>
                      {interview.notes && (
                        <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
                          {interview.notes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold">Documents</h4>
                <button className="neobrutalist-button px-3 py-2 rounded-lg flex items-center gap-2">
                  <Upload size={16} />
                  Upload Document
                </button>
              </div>

              {application.documents.length === 0 ? (
                <div className="text-center py-8 text-[var(--text-secondary)]">
                  No documents uploaded yet
                </div>
              ) : (
                <div className="space-y-2">
                  {application.documents.map(doc => (
                    <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText size={16} className="text-[var(--text-secondary)]" />
                        <div>
                          <p className="text-sm font-medium">{doc.name}</p>
                          <p className="text-xs text-[var(--text-secondary)] capitalize">{doc.type}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                          <Download size={12} />
                        </button>
                        <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                          <Eye size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold">Notes</h4>
                <button
                  onClick={() => setShowAddNote(true)}
                  className="neobrutalist-button px-3 py-2 rounded-lg flex items-center gap-2"
                >
                  <Plus size={16} />
                  Add Note
                </button>
              </div>

              {application.notes.length === 0 ? (
                <div className="text-center py-8 text-[var(--text-secondary)]">
                  No notes added yet
                </div>
              ) : (
                <div className="space-y-3">
                  {application.notes.map(note => (
                    <div key={note.id} className="neobrutalist-card p-3 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                          note.type === 'important' ? 'bg-red-100 text-red-800' :
                          note.type === 'interview' ? 'bg-blue-100 text-blue-800' :
                          note.type === 'follow-up' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {note.type}
                        </span>
                        <span className="text-xs text-[var(--text-secondary)]">
                          {format(note.createdAt, 'MMM dd, HH:mm')}
                        </span>
                      </div>
                      <p className="text-sm">{note.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Add Application Modal Component
const AddApplicationModal: React.FC<{
  onClose: () => void;
  onAdd: (application: JobApplication) => void;
}> = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    jobUrl: '',
    status: 'interested' as ApplicationStatus,
    priority: 'medium' as 'low' | 'medium' | 'high',
    location: '',
    remote: false,
    workType: 'full-time' as 'full-time' | 'part-time' | 'contract' | 'internship',
    salaryMin: '',
    salaryMax: '',
    applicationDate: '',
    deadline: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newApplication: JobApplication = {
      id: Date.now().toString(),
      company: formData.company,
      position: formData.position,
      jobUrl: formData.jobUrl || undefined,
      status: formData.status,
      priority: formData.priority,
      location: formData.location || undefined,
      remote: formData.remote,
      workType: formData.workType,
      salary: formData.salaryMin && formData.salaryMax ? {
        min: parseInt(formData.salaryMin),
        max: parseInt(formData.salaryMax),
        currency: 'USD'
      } : undefined,
      applicationDate: formData.applicationDate ? new Date(formData.applicationDate) : undefined,
      deadline: formData.deadline ? new Date(formData.deadline) : undefined,
      contacts: [],
      interviews: [],
      documents: [],
      notes: [],
      userId: '1',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    onAdd(newApplication);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="neobrutalist-card p-4 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold">Track New Application</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-medium mb-1">Company *</label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
              className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Position *</label>
            <input
              type="text"
              value={formData.position}
              onChange={(e) => setFormData(prev => ({ ...prev, position: e.target.value }))}
              className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Job URL</label>
            <input
              type="url"
              value={formData.jobUrl}
              onChange={(e) => setFormData(prev => ({ ...prev, jobUrl: e.target.value }))}
              className="neobrutalist-input w-full px-3 py-2 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as ApplicationStatus }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                <option value="interested">Interested</option>
                <option value="applied">Applied</option>
                <option value="phone-screen">Phone Screen</option>
                <option value="interviewing">Interviewing</option>
                <option value="offer">Offer</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value as 'low' | 'medium' | 'high' }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Location</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
              className="neobrutalist-input w-full px-3 py-2 rounded-lg"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="remote"
              checked={formData.remote}
              onChange={(e) => setFormData(prev => ({ ...prev, remote: e.target.checked }))}
              className="w-4 h-4"
            />
            <label htmlFor="remote" className="text-xs font-medium">Remote position</label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1">Salary Min</label>
              <input
                type="number"
                value={formData.salaryMin}
                onChange={(e) => setFormData(prev => ({ ...prev, salaryMin: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Salary Max</label>
              <input
                type="number"
                value={formData.salaryMax}
                onChange={(e) => setFormData(prev => ({ ...prev, salaryMax: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1">Application Date</label>
              <input
                type="date"
                value={formData.applicationDate}
                onChange={(e) => setFormData(prev => ({ ...prev, applicationDate: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Deadline</label>
              <input
                type="date"
                value={formData.deadline}
                onChange={(e) => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              />
            </div>
          </div>

          <div className="flex gap-2 pt-3">
            <button
              type="submit"
              className="neobrutalist-button flex-1 py-2 rounded-lg"
              disabled={!formData.company.trim() || !formData.position.trim()}
            >
              Track Application
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};