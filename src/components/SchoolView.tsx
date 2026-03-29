import React, { useState } from 'react';
import { Plus, GraduationCap, ChevronDown, ChevronUp, BookOpen, Calendar, Users, Settings, Trash2, Award, Edit3, ArrowLeft, Home, ExternalLink, Play, BarChart3, Target } from 'lucide-react';
import { School, SchoolYear, Subject, Task, TodoList, NavigationState, SubjectDetail, ClassInfo, ResourceLink } from '../types';
import { subjectOptions } from '../data/mockData';
import { NavigationBreadcrumb } from './NavigationBreadcrumb';

interface SchoolViewProps {
  schools: School[];
  schoolYears: SchoolYear[];
  subjects: Subject[];
  tasks: Task[];
  lists: TodoList[];
  onAddSchool: (name: string) => void;
  onUpdateSchool?: (schoolId: string, updates: Partial<School>) => void;
  onDeleteSchool?: (schoolId: string) => void;
  onAddSchoolYear: (name: string, schoolId: string) => void;
  onUpdateSchoolYear?: (yearId: string, updates: Partial<SchoolYear>) => void;
  onDeleteSchoolYear?: (yearId: string) => void;
  onAddSubject: (name: string, color: string, schoolYearId: string) => void;
  onUpdateSubject?: (subjectId: string, updates: Partial<Subject>) => void;
  onDeleteSubject?: (subjectId: string) => void;
  onToggleSchoolCollapse?: (schoolId: string) => void;
  onToggleYearCollapse?: (yearId: string) => void;
}

const schoolStatusOptions = [
  { value: 'active', label: 'active', color: 'var(--success)' },
  { value: 'inactive', label: 'inactive', color: 'var(--text-secondary)' },
  { value: 'part-time', label: 'part-time', color: 'var(--warning)' },
  { value: 'dual-enrollment', label: 'dual enrollment', color: 'var(--accent)' },
  { value: 'certificate-program', label: 'certificate program', color: 'var(--danger)' },
  { value: 'backburner', label: 'backburner', color: 'var(--info)' }
];

// Mock education data to match the image
const mockEducationData = [
  {
    id: 'high-school',
    name: 'national institute of open schooling',
    type: 'high school',
    duration: 'five years',
    progress: 95,
    color: '#9d8df1'
  },
  {
    id: 'undergrad',
    name: 'university of california, berkeley',
    type: 'undergraduate',
    duration: 'four years',
    progress: 13,
    color: '#6bcf7f'
  },
  {
    id: 'community',
    name: 'community college (virtual)',
    type: 'associates',
    duration: 'two years',
    progress: 24,
    color: '#4d9de0'
  },
  {
    id: 'cyber-cert',
    name: 'cybersecurity certificate prep',
    type: 'certificate',
    duration: 'six months',
    progress: 64,
    color: '#ff6b9d'
  },
  {
    id: 'tech-cert',
    name: 'other technical selective program',
    type: 'certificate',
    duration: 'one year',
    progress: 12,
    color: '#ffd93d'
  },
  {
    id: 'lsat-prep',
    name: 'lsat + law school apps prepatory',
    type: 'associates',
    duration: 'two years',
    progress: 24,
    color: '#ff9a8b'
  },
  {
    id: 'tech-academic',
    name: 'tech / academic certifications',
    type: 'certificate',
    duration: 'six months',
    progress: 64,
    color: '#a8e6cf'
  },
  {
    id: 'moocs',
    name: 'mooc\'s and other courses',
    type: 'certificate',
    duration: 'one year',
    progress: 12,
    color: '#ffd3a5'
  }
];

// Main subject categories with their sub-subjects
const mainSubjects = [
  {
    id: 'mathematics',
    name: 'mathematics',
    color: '#FF6B6B',
    subSubjects: ['arithmetic', 'algebra', 'calculus', 'geometry', 'statistics', 'trigonometry', 'discrete math', 'intro to statistics']
  },
  {
    id: 'english',
    name: 'english',
    color: '#4ECDC4',
    subSubjects: ['writing', 'literature', 'composition', 'creative writing', 'rhetoric']
  },
  {
    id: 'computer-science',
    name: 'computer science',
    color: '#FFEAA7',
    subSubjects: ['programming', 'data structures', 'algorithms', 'software engineering', 'cybersecurity', 'machine learning']
  },
  {
    id: 'science',
    name: 'science',
    color: '#45B7D1',
    subSubjects: ['biology', 'chemistry', 'physics', 'environmental science', 'anatomy', 'honors physics', 'honors chemistry']
  },
  {
    id: 'business',
    name: 'business',
    color: '#98FB98',
    subSubjects: ['accounting', 'finance', 'marketing', 'management', 'entrepreneurship', 'intro to economics']
  },
  {
    id: 'social-studies',
    name: 'social studies',
    color: '#87CEEB',
    subSubjects: ['psychology', 'sociology', 'anthropology', 'political science', 'economics']
  },
  {
    id: 'language',
    name: 'foreign languages',
    color: '#FFB6C1',
    subSubjects: ['spanish', 'french', 'german', 'chinese', 'japanese', 'italian']
  },
  {
    id: 'arts',
    name: 'arts',
    color: '#F0E68C',
    subSubjects: ['visual arts', 'music', 'theater', 'dance', 'film studies']
  }
];

// Mock detailed subject data
const mockSubjectDetails: { [key: string]: SubjectDetail } = {
  'mathematics': {
    id: 'mathematics',
    name: 'MATHEMATICS',
    description: 'Comprehensive mathematics curriculum covering fundamental to advanced concepts',
    subSubjects: ['arithmetic', 'algebra', 'calculus', 'geometry', 'statistics', 'trigonometry'],
    currentClasses: [
      {
        id: '1',
        name: 'college algebra',
        type: 'current',
        semester: 'fall 2024',
        description: 'includes arithmetic, algebra, calculus, geometry, statistics & probability, trigonometry.',
        credits: 3
      },
      {
        id: '2',
        name: 'linear algebra',
        type: 'current',
        semester: 'fall 2024',
        description: 'includes arithmetic, algebra, calculus, geometry, statistics & probability, trigonometry.',
        credits: 4
      }
    ],
    upcomingClasses: [
      {
        id: '3',
        name: 'analytical geometry',
        type: 'upcoming',
        semester: 'spring 2025',
        description: 'includes arithmetic, algebra, calculus, geometry, statistics & probability, trigonometry.',
        credits: 3
      },
      {
        id: '4',
        name: 'discrete mathematics',
        type: 'upcoming',
        semester: 'spring 2025',
        description: 'includes arithmetic, algebra, calculus, geometry, statistics & probability, trigonometry.',
        credits: 4
      },
      {
        id: '5',
        name: 'multivariable calculus',
        type: 'upcoming',
        semester: 'fall 2025',
        description: 'includes arithmetic, algebra, calculus, geometry, statistics & probability, trigonometry.',
        credits: 4
      }
    ],
    resources: [
      {
        id: '1',
        title: 'Khan Academy [link]',
        url: 'https://khanacademy.org',
        type: 'khan-academy',
        description: 'Free online math courses'
      },
      {
        id: '2',
        title: 'Khurana Academy [link]',
        url: 'https://khuranaacademy.com',
        type: 'khurana-academy',
        description: 'Advanced math tutorials'
      },
      {
        id: '3',
        title: 'Alex Myers YouTube [link]',
        url: 'https://youtube.com/alexmyers',
        type: 'alex-myers-youtube',
        description: 'Math problem solving videos'
      },
      {
        id: '4',
        title: 'MIT OpenCourseWare [link]',
        url: 'https://ocw.mit.edu',
        type: 'mit-opencourseware',
        description: 'University-level math courses'
      }
    ],
    progressTracking: {
      completedTopics: ['arithmetic', 'basic algebra'],
      currentTopic: 'linear algebra',
      totalTopics: 6,
      progressPercentage: 33
    }
  },
  'algebra': {
    id: 'algebra',
    name: 'ALGEBRA',
    description: 'Advanced algebra concepts and applications',
    subSubjects: ['linear equations', 'quadratic equations', 'polynomials', 'matrices', 'systems of equations'],
    currentClasses: [
      {
        id: '1',
        name: 'college algebra',
        type: 'current',
        semester: 'current',
        description: 'includes arithmetic, algebra, calculus, geometry, statistics & probability, trigonometry.',
        credits: 3
      },
      {
        id: '2',
        name: 'linear algebra',
        type: 'current',
        semester: 'current',
        description: 'includes arithmetic, algebra, calculus, geometry, statistics & probability, trigonometry.',
        credits: 4
      }
    ],
    upcomingClasses: [
      {
        id: '3',
        name: 'analytical geometry',
        type: 'upcoming',
        semester: 'upcoming semesters',
        description: 'includes arithmetic, algebra, calculus, geometry, statistics & probability, trigonometry.',
        credits: 3
      },
      {
        id: '4',
        name: 'discrete mathematics',
        type: 'upcoming',
        semester: 'upcoming semesters',
        description: 'includes arithmetic, algebra, calculus, geometry, statistics & probability, trigonometry.',
        credits: 4
      },
      {
        id: '5',
        name: 'multivariable calculus',
        type: 'upcoming',
        semester: 'upcoming semesters',
        description: 'includes arithmetic, algebra, calculus, geometry, statistics & probability, trigonometry.',
        credits: 4
      }
    ],
    resources: [
      {
        id: '1',
        title: 'Khan Academy [link]',
        url: 'https://khanacademy.org/algebra',
        type: 'khan-academy'
      },
      {
        id: '2',
        title: 'Khurana Academy [link]',
        url: 'https://khuranaacademy.com/algebra',
        type: 'khurana-academy'
      },
      {
        id: '3',
        title: 'Alex Myers YouTube [link]',
        url: 'https://youtube.com/alexmyers/algebra',
        type: 'alex-myers-youtube'
      },
      {
        id: '4',
        title: 'MIT OpenCourseWare [link]',
        url: 'https://ocw.mit.edu/algebra',
        type: 'mit-opencourseware'
      }
    ],
    progressTracking: {
      completedTopics: ['linear equations', 'basic polynomials'],
      currentTopic: 'quadratic equations',
      totalTopics: 5,
      progressPercentage: 40
    }
  }
};

export const SchoolView: React.FC<SchoolViewProps> = ({
  schools,
  schoolYears,
  subjects,
  tasks,
  lists,
  onAddSchool,
  onUpdateSchool,
  onDeleteSchool,
  onAddSchoolYear,
  onUpdateSchoolYear,
  onDeleteSchoolYear,
  onAddSubject,
  onUpdateSubject,
  onDeleteSubject,
  onToggleSchoolCollapse,
  onToggleYearCollapse
}) => {
  const [showAddSchool, setShowAddSchool] = useState(false);
  const [showAddYear, setShowAddYear] = useState<string | null>(null);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [newSchoolName, setNewSchoolName] = useState('');
  const [newSchoolStatus, setNewSchoolStatus] = useState('active');
  const [newSchoolDegreeType, setNewSchoolDegreeType] = useState('');
  const [newYearName, setNewYearName] = useState('');
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectColor, setNewSubjectColor] = useState('#B39CD0');
  const [selectedSubjectCategory, setSelectedSubjectCategory] = useState('');
  const [selectedSchool, setSelectedSchool] = useState<string | null>(null);
  const [showYearDetails, setShowYearDetails] = useState<string | null>(null);
  const [showEducationDetails, setShowEducationDetails] = useState(false);
  const [showInstitutionsSection, setShowInstitutionsSection] = useState(false);
  const [showSubjectsSection, setShowSubjectsSection] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  
  // Navigation state
  const [navigationState, setNavigationState] = useState<NavigationState>({
    currentPath: ['education'],
    breadcrumbs: [{ label: 'education', path: 'education', isClickable: false }],
    canGoBack: false,
    canGoHome: true
  });
  const [currentView, setCurrentView] = useState<'main' | 'subject-overview' | 'subject-detail' | 'subsubject-detail'>('main');
  const [selectedSubjectOverview, setSelectedSubjectOverview] = useState<string | null>(null);
  const [selectedSubSubject, setSelectedSubSubject] = useState<string | null>(null);

  const colorOptions = [
    'var(--accent)', 'var(--info)', 'var(--warning)', 'var(--danger)', 'var(--success)',
    '#FFB6C1', '#DDA0DD', '#98FB98', '#F4A460', '#87CEEB'
  ];

  const yearOptions = [
    'freshman year', 'sophomore year', 'junior year', 'senior year', 
    'graduate', 'phd', 'post-doc', 'other'
  ];

  const handleAddSchool = () => {
    if (newSchoolName.trim()) {
      onAddSchool(newSchoolName.trim());
      setNewSchoolName('');
      setNewSchoolStatus('active');
      setNewSchoolDegreeType('');
      setShowAddSchool(false);
    }
  };

  const handleAddYear = (schoolId: string) => {
    if (newYearName.trim()) {
      onAddSchoolYear(newYearName.trim(), schoolId);
      setNewYearName('');
      setShowAddYear(null);
    }
  };

  const handleAddSubject = () => {
    if (newSubjectName.trim()) {
      // For main subjects, we'll add them without a school year
      onAddSubject(newSubjectName.trim(), newSubjectColor, '');
      setNewSubjectName('');
      setNewSubjectColor('#B39CD0');
      setSelectedSubjectCategory('');
      setShowAddSubject(false);
    }
  };

  const handleToggleSchool = (schoolId: string) => {
    if (onToggleSchoolCollapse) {
      onToggleSchoolCollapse(schoolId);
    }
  };

  const handleToggleYear = (yearId: string) => {
    if (onToggleYearCollapse) {
      onToggleYearCollapse(yearId);
    }
  };

  const handleSubjectClick = (subjectId: string) => {
    setSelectedSubjectOverview(subjectId);
    setCurrentView('subject-overview');
    setNavigationState({
      currentPath: ['education', 'subjects', subjectId],
      breadcrumbs: [
        { label: 'education', path: 'education', isClickable: true },
        { label: 'subjects', path: 'education/subjects', isClickable: true },
        { label: subjectId, path: `education/subjects/${subjectId}`, isClickable: false }
      ],
      canGoBack: true,
      canGoHome: true
    });
  };

  const handleSubSubjectClick = (subjectId: string, subSubjectId: string) => {
    setSelectedSubject(subjectId);
    setSelectedSubSubject(subSubjectId);
    setCurrentView('subsubject-detail');
    setNavigationState({
      currentPath: ['education', 'subjects', subjectId, subSubjectId],
      breadcrumbs: [
        { label: 'education', path: 'education', isClickable: true },
        { label: 'subjects', path: 'education/subjects', isClickable: true },
        { label: subjectId, path: `education/subjects/${subjectId}`, isClickable: true },
        { label: subSubjectId, path: `education/subjects/${subjectId}/${subSubjectId}`, isClickable: false }
      ],
      canGoBack: true,
      canGoHome: true
    });
  };

  const handleNavigation = (path: string) => {
    const pathParts = path.split('/');
    
    if (path === 'education') {
      setCurrentView('main');
      setNavigationState({
        currentPath: ['education'],
        breadcrumbs: [{ label: 'education', path: 'education', isClickable: false }],
        canGoBack: false,
        canGoHome: true
      });
    } else if (path === 'education/subjects') {
      setCurrentView('main');
      setNavigationState({
        currentPath: ['education'],
        breadcrumbs: [{ label: 'education', path: 'education', isClickable: false }],
        canGoBack: false,
        canGoHome: true
      });
    } else if (pathParts.length === 3 && pathParts[2]) {
      // Navigate to subject overview
      handleSubjectClick(pathParts[2]);
    }
  };

  const handleGoBack = () => {
    if (currentView === 'subsubject-detail') {
      // Go back to subject overview
      if (selectedSubjectOverview) {
        handleSubjectClick(selectedSubjectOverview);
      }
    } else if (currentView === 'subject-overview') {
      // Go back to main view
      setCurrentView('main');
      setNavigationState({
        currentPath: ['education'],
        breadcrumbs: [{ label: 'education', path: 'education', isClickable: false }],
        canGoBack: false,
        canGoHome: true
      });
    }
  };

  const handleGoHome = () => {
    setCurrentView('main');
    setNavigationState({
      currentPath: ['education'],
      breadcrumbs: [{ label: 'education', path: 'education', isClickable: false }],
      canGoBack: false,
      canGoHome: true
    });
  };

  const getYearsForSchool = (schoolId: string) => {
    return schoolYears.filter(year => year.schoolId === schoolId);
  };

  const getSubjectsForYear = (yearId: string) => {
    return subjects.filter(subject => subject.schoolYearId === yearId && !subject.parentSubjectId);
  };

  const getSubSubjects = (parentSubjectId: string) => {
    return subjects.filter(subject => subject.parentSubjectId === parentSubjectId);
  };

  const getSubjectsBySemester = (yearId: string, semester: string) => {
    return subjects.filter(subject => 
      subject.schoolYearId === yearId && 
      subject.semester === semester && 
      !subject.parentSubjectId
    );
  };

  const getTasksForSubject = (subjectId: string) => {
    return tasks.filter(task => task.subjectId === subjectId);
  };

  const getListsForSubject = (subjectId: string) => {
    return lists.filter(list => list.subjectId === subjectId);
  };

  const calculateProgress = (schoolId: string) => {
    const years = getYearsForSchool(schoolId);
    const totalCredits = years.length * 30; // Assuming 30 credits per year
    const completedCredits = years.reduce((acc, year) => {
      const subjects = getSubjectsForYear(year.id);
      const completedSubjects = subjects.filter(subject => {
        const subjectTasks = getTasksForSubject(subject.id);
        return subjectTasks.length > 0 && subjectTasks.every(task => task.completed);
      });
      return acc + (completedSubjects.length * 3); // Assuming 3 credits per subject
    }, 0);
    
    return Math.min((completedCredits / totalCredits) * 100, 100);
  };

  const getStatusColor = (status: string) => {
    const statusOption = schoolStatusOptions.find(option => option.value === status);
    return statusOption?.color || 'var(--success)';
  };

  // Only show breadcrumb navigation when NOT in main view (i.e., when in popup/detailed views)
  const showBreadcrumbNavigation = currentView !== 'main';

  // Render different views based on navigation state
  if (currentView === 'subject-overview' && selectedSubjectOverview) {
    const subject = mainSubjects.find(s => s.id === selectedSubjectOverview);
    if (!subject) return null;

    return (
      <div className="space-y-4">
        {showBreadcrumbNavigation && (
          <NavigationBreadcrumb
            breadcrumbs={navigationState.breadcrumbs}
            onNavigate={handleNavigation}
            onGoBack={handleGoBack}
            onGoHome={handleGoHome}
            canGoBack={navigationState.canGoBack}
          />
        )}

        <div className="neobrutalist-card rounded-lg p-6" style={{ backgroundColor: 'var(--danger)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white text-2xl font-bold uppercase">{subject.name}</h2>
            <button
              className="neobrutalist-button px-4 py-2 rounded-lg text-sm"
              style={{ backgroundColor: 'var(--warning)', color: 'var(--text-primary)' }}
            >
              add subjects
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {subject.subSubjects.map((subSubject, index) => (
              <div
                key={index}
                className="neobrutalist-card p-4 rounded-lg cursor-pointer hover:transform hover:translate-x-1 hover:translate-y-1 transition-transform"
                style={{ backgroundColor: 'var(--warning)' }}
                onClick={() => handleSubSubjectClick(subject.id, subSubject)}
              >
                <h4 className="font-medium text-lg text-[var(--text-primary)] mb-2 underline">
                  {subSubject}
                </h4>
                <p className="text-sm text-[var(--text-secondary)] mb-3">
                  includes arithmetic, algebra, calculus, geometry, statistics & probability, trigonometry.
                </p>
                <button
                  className="neobrutalist-button px-3 py-2 rounded-lg text-sm w-full"
                  style={{ backgroundColor: 'var(--success)', color: 'white' }}
                >
                  learn more + view classes
                </button>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-white/10 rounded-lg">
            <p className="text-white text-sm">
              open full page with math sub-subject+ their pages
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'subsubject-detail' && selectedSubject && selectedSubSubject) {
    const subjectDetail = mockSubjectDetails[selectedSubSubject];
    if (!subjectDetail) return null;

    return (
      <div className="space-y-4">
        {showBreadcrumbNavigation && (
          <NavigationBreadcrumb
            breadcrumbs={navigationState.breadcrumbs}
            onNavigate={handleNavigation}
            onGoBack={handleGoBack}
            onGoHome={handleGoHome}
            canGoBack={navigationState.canGoBack}
          />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Column - Video and Progress */}
          <div className="space-y-4">
            {/* Video Player */}
            <div className="neobrutalist-card p-4 rounded-lg">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Play size={16} />
                {subjectDetail.name}
              </h3>
              <div className="aspect-video bg-black rounded-lg mb-3 relative overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Math lecture"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                  <button className="neobrutalist-button p-4 rounded-full">
                    <Play size={24} />
                  </button>
                </div>
                <div className="absolute bottom-2 left-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
                  Lec 1 | MIT 18.06 Linear Algebra, Spring 2005
                </div>
              </div>
              
              <div className="flex gap-2">
                <button className="neobrutalist-button px-3 py-2 rounded-lg text-sm flex-1">
                  log progress
                </button>
                <button className="neobrutalist-button px-3 py-2 rounded-lg text-sm flex-1">
                  view kanban
                </button>
              </div>
            </div>

            {/* Resources */}
            <div className="neobrutalist-card p-4 rounded-lg">
              <h4 className="font-semibold mb-3">resources</h4>
              <div className="space-y-2">
                {subjectDetail.resources.map(resource => (
                  <div key={resource.id} className="flex items-center justify-between p-2 bg-[var(--bg-primary)] rounded">
                    <span className="text-sm">{resource.title}</span>
                    <ExternalLink size={12} className="text-[var(--text-secondary)]" />
                  </div>
                ))}
              </div>
              
              {/* Course Flowchart */}
              <div className="mt-4 p-3 bg-[var(--bg-primary)] rounded-lg">
                <img 
                  src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600" 
                  alt="Course flowchart"
                  className="w-full h-32 object-cover rounded"
                />
              </div>
            </div>
          </div>

          {/* Right Columns - Current and Upcoming Classes */}
          <div className="lg:col-span-2 space-y-4">
            {/* Revision Roadmap */}
            <div className="flex items-center gap-2 mb-4">
              <button className="neobrutalist-button px-4 py-2 rounded-lg flex items-center gap-2">
                <Target size={16} />
                revision roadmap
              </button>
              <span className="px-3 py-1 bg-green-500 text-white rounded-full text-sm font-medium">
                current
              </span>
              <div className="flex gap-2 ml-auto">
                <button className="neobrutalist-button px-3 py-2 rounded-lg text-sm">
                  add concept
                </button>
                <button className="neobrutalist-button px-3 py-2 rounded-lg text-sm">
                  add classes
                </button>
              </div>
            </div>

            {/* Current Classes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subjectDetail.currentClasses.map(classInfo => (
                <div key={classInfo.id} className="neobrutalist-card p-4 rounded-lg" style={{ backgroundColor: 'var(--warning)' }}>
                  <h4 className="font-semibold text-lg text-[var(--text-primary)] mb-2 underline">
                    {classInfo.name}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] mb-3">
                    {classInfo.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Upcoming Semesters */}
            <div>
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--accent)' }}>
                upcoming semesters
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {subjectDetail.upcomingClasses.map(classInfo => (
                  <div key={classInfo.id} className="neobrutalist-card p-4 rounded-lg" style={{ backgroundColor: 'var(--warning)' }}>
                    <h4 className="font-semibold text-lg text-[var(--text-primary)] mb-2 underline">
                      {classInfo.name}
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)] mb-3">
                      {classInfo.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main view (default) - NO breadcrumb navigation shown
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <GraduationCap size={20} />
          education
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setShowAddSubject(true)}
            className="neobrutalist-button px-3 py-2 rounded-lg flex items-center gap-2"
          >
            <Plus size={16} />
            add subjects
          </button>
          <button
            onClick={() => setShowAddSchool(true)}
            className="neobrutalist-button px-3 py-2 rounded-lg flex items-center gap-2"
          >
            <Plus size={16} />
            add institute
          </button>
        </div>
      </div>

      {/* Main Education Section - Collapsible */}
      <div className="neobrutalist-card p-4 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-[var(--text-primary)] underline">education</h1>
          <button
            onClick={() => setShowEducationDetails(!showEducationDetails)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronDown 
              size={20} 
              className={`transform transition-transform ${showEducationDetails ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {!showEducationDetails && (
          <div className="education-jars-container">
            {mockEducationData.map((edu, index) => (
              <div
                key={edu.id}
                className="education-jar"
                onClick={() => setSelectedSchool(edu.id)}
              >
                <div 
                  className="education-jar-fill"
                  style={{ 
                    height: `${edu.progress}%`,
                    backgroundColor: edu.color
                  }}
                />
                <div className="education-jar-label">
                  <div>
                    <h3 className="font-bold text-xs text-[var(--text-primary)] mb-1 leading-tight">
                      {edu.name}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] font-medium mb-2 uppercase">
                      {edu.type}
                    </p>
                  </div>
                  
                  <div>
                    <div className="text-2xl font-bold text-[var(--text-primary)] mb-1">
                      {edu.progress}%
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] font-medium uppercase">
                      {edu.duration}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Institutions Section - Separate from Education */}
      <div className="neobrutalist-card rounded-lg p-4" style={{ backgroundColor: 'var(--accent)' }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white text-lg font-bold">institutions</h3>
          <button
            onClick={() => setShowInstitutionsSection(!showInstitutionsSection)}
            className="text-white opacity-75 ml-auto"
          >
            <ChevronDown 
              size={20} 
              className={`transform transition-transform ${showInstitutionsSection ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {!showInstitutionsSection && (
          <div className="space-y-3">
            {schools.map(school => {
              const schoolIcon = school.degreeType?.includes('high school') ? '🇺🇸' : 
                                school.degreeType?.includes('criminal justice') ? '🎓' : '🎓';
              const isCollapsed = school.isCollapsed;
              const schoolYearsForSchool = getYearsForSchool(school.id);
              
              return (
                <div key={school.id}>
                  <div 
                    className="neobrutalist-card rounded-lg p-3 cursor-pointer"
                    style={{ backgroundColor: 'var(--info)' }}
                    onClick={() => handleToggleSchool(school.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{schoolIcon}</div>
                        <div>
                          <h4 className="text-[var(--text-primary)] font-semibold underline">{school.name}</h4>
                          {school.degreeType && (
                            <p className="text-[var(--text-primary)] text-sm uppercase">{school.degreeType}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span 
                          className="px-3 py-1 rounded-full text-xs font-medium text-white"
                          style={{ backgroundColor: getStatusColor(school.status || 'active') }}
                        >
                          {schoolStatusOptions.find(opt => opt.value === (school.status || 'active'))?.label}
                        </span>
                        <ChevronDown 
                          size={16} 
                          className={`text-[var(--text-primary)] transform transition-transform ${isCollapsed ? '' : 'rotate-180'}`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* School Years */}
                  {!isCollapsed && (
                    <div className="ml-4 mt-2 space-y-2">
                      {schoolYearsForSchool.map(year => {
                        const isYearCollapsed = year.isCollapsed;
                        const yearSubjects = getSubjectsForYear(year.id);
                        
                        return (
                          <div key={year.id}>
                            <div 
                              className="neobrutalist-card rounded-lg p-3 cursor-pointer"
                              style={{ backgroundColor: 'var(--warning)' }}
                              onClick={() => handleToggleYear(year.id)}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Calendar size={14} className="text-[var(--text-primary)]" />
                                  <h5 className="text-[var(--text-primary)] font-semibold">{year.name}</h5>
                                  {year.isActive && (
                                    <span className="px-2 py-1 bg-green-400 text-black rounded-full text-xs font-medium">
                                      current
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setShowYearDetails(year.id);
                                    }}
                                    className="neobrutalist-button px-2 py-1 rounded text-xs"
                                    style={{ backgroundColor: 'var(--success)' }}
                                  >
                                    view semesters
                                  </button>
                                  <ChevronDown 
                                    size={14} 
                                    className={`text-[var(--text-primary)] transform transition-transform ${isYearCollapsed ? '' : 'rotate-180'}`}
                                  />
                                </div>
                              </div>
                            </div>

                            {/* Year Subjects */}
                            {!isYearCollapsed && (
                              <div className="ml-4 mt-2 space-y-1">
                                {yearSubjects.map(subject => (
                                  <div 
                                    key={subject.id}
                                    className="neobrutalist-card rounded-lg p-2 cursor-pointer"
                                    style={{ backgroundColor: 'var(--success)' }}
                                  >
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-2">
                                        <BookOpen size={12} className="text-[var(--text-primary)]" />
                                        <span className="text-[var(--text-primary)] font-medium text-sm">{subject.name}</span>
                                      </div>
                                      <span className="text-[var(--text-primary)] text-xs">
                                        {subject.credits} credits
                                      </span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Subjects Section */}
      <div className="neobrutalist-card rounded-lg p-4" style={{ backgroundColor: 'var(--danger)' }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white text-lg font-bold">subjects</h3>
          <button
            onClick={() => setShowSubjectsSection(!showSubjectsSection)}
            className="text-white opacity-75 ml-auto"
          >
            <ChevronDown 
              size={20} 
              className={`transform transition-transform ${showSubjectsSection ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {!showSubjectsSection && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {mainSubjects.map(subject => (
              <div
                key={subject.id}
                className="neobrutalist-card p-3 rounded-lg cursor-pointer hover:transform hover:translate-x-1 hover:translate-y-1 transition-transform"
                style={{ backgroundColor: 'var(--warning)' }}
                onClick={() => handleSubjectClick(subject.id)}
              >
                <h4 className="font-medium text-sm text-[var(--text-primary)] mb-1 underline">{subject.name}</h4>
                <p className="text-xs text-[var(--text-secondary)] mb-2">
                  {subject.subSubjects.slice(0, 3).join(', ')}
                  {subject.subSubjects.length > 3 && ` +${subject.subSubjects.length - 3} more`}
                </p>
                <button
                  className="neobrutalist-button px-3 py-1 rounded text-xs"
                  style={{ backgroundColor: 'var(--success)', color: 'white' }}
                >
                  study {subject.name} sub-subjects
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add School Modal */}
      {showAddSchool && (
        <div className="school-creation-modal">
          <div className="neobrutalist-card p-4 rounded-lg max-w-md w-full">
            <h3 className="text-sm font-semibold mb-3">add new institute</h3>
            <div className="space-y-3">
              <input
                type="text"
                value={newSchoolName}
                onChange={(e) => setNewSchoolName(e.target.value)}
                placeholder="institute name..."
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                autoFocus
              />
              <input
                type="text"
                value={newSchoolDegreeType}
                onChange={(e) => setNewSchoolDegreeType(e.target.value)}
                placeholder="degree type (e.g., bachelors, associate in criminal justice)..."
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              />
              <select
                value={newSchoolStatus}
                onChange={(e) => setNewSchoolStatus(e.target.value)}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                {schoolStatusOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={handleAddSchool}
                className="neobrutalist-button flex-1 py-2 rounded-lg"
              >
                add institute
              </button>
              <button
                onClick={() => setShowAddSchool(false)}
                className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
              >
                cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Subject Modal */}
      {showAddSubject && (
        <div className="subject-creation-modal">
          <div className="neobrutalist-card p-4 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-sm font-semibold mb-3">add subject</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium mb-1">subject category</label>
                <select
                  value={selectedSubjectCategory}
                  onChange={(e) => {
                    setSelectedSubjectCategory(e.target.value);
                    if (e.target.value && subjectOptions[e.target.value as keyof typeof subjectOptions]) {
                      const category = subjectOptions[e.target.value as keyof typeof subjectOptions];
                      setNewSubjectColor(category.color);
                    }
                  }}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                >
                  <option value="">select category...</option>
                  {Object.entries(subjectOptions).map(([key, category]) => (
                    <option key={key} value={key}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {selectedSubjectCategory && (
                <div>
                  <label className="block text-xs font-medium mb-1">sub-subject</label>
                  <select
                    value={newSubjectName}
                    onChange={(e) => setNewSubjectName(e.target.value)}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  >
                    <option value="">select sub-subject...</option>
                    {subjectOptions[selectedSubjectCategory as keyof typeof subjectOptions]?.subSubjects.map(subSubject => (
                      <option key={subSubject} value={subSubject}>
                        {subSubject}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium mb-1">or custom subject name</label>
                <input
                  type="text"
                  value={newSubjectName}
                  onChange={(e) => setNewSubjectName(e.target.value)}
                  placeholder="custom subject name..."
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                />
              </div>

              <div className="mb-3">
                <label className="block text-xs font-medium mb-2">color</label>
                <div className="flex gap-2 flex-wrap">
                  {colorOptions.map(color => (
                    <button
                      key={color}
                      onClick={() => setNewSubjectColor(color)}
                      className={`w-6 h-6 rounded-full border-2 ${
                        newSubjectColor === color ? 'border-[var(--text-primary)]' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleAddSubject}
                className="neobrutalist-button flex-1 py-2 rounded-lg"
                disabled={!newSubjectName.trim()}
              >
                add subject
              </button>
              <button
                onClick={() => {
                  setShowAddSubject(false);
                  setSelectedSubjectCategory('');
                  setNewSubjectName('');
                }}
                className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
              >
                cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};