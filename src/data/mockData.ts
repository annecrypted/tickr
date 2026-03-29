import { User, TodoList, Task, Comment, TimelineItem, Event, MediaItem, School, SchoolYear, Subject } from '../types';

export const trendingInterests = [
  'productivity', 'coding', 'design', 'fitness', 'reading', 
  'cooking', 'travel', 'photography', 'music', 'art',
  'gaming', 'writing', 'learning', 'health', 'mindfulness',
  'taylor swift', 'college', 'stantwt', 'films', 'procedurals', 'criminal law'
];

export const subjectOptions = {
  'mathematics': {
    name: 'mathematics',
    color: '#FF6B6B',
    subSubjects: ['algebra', 'geometry', 'calculus', 'statistics', 'trigonometry', 'discrete math']
  },
  'english': {
    name: 'english',
    color: '#4ECDC4',
    subSubjects: ['writing', 'literature', 'composition', 'creative writing', 'rhetoric']
  },
  'science': {
    name: 'science',
    color: '#45B7D1',
    subSubjects: ['biology', 'chemistry', 'physics', 'environmental science', 'anatomy']
  },
  'chemistry': {
    name: 'chemistry',
    color: '#96CEB4',
    subSubjects: ['organic chemistry', 'inorganic chemistry', 'biochemistry', 'toxicology', 'analytical chemistry']
  },
  'computer-science': {
    name: 'computer science',
    color: '#FFEAA7',
    subSubjects: ['programming', 'data structures', 'algorithms', 'software engineering', 'cybersecurity', 'machine learning']
  },
  'history': {
    name: 'history',
    color: '#DDA0DD',
    subSubjects: ['world history', 'american history', 'european history', 'ancient history']
  },
  'language': {
    name: 'foreign language',
    color: '#FFB6C1',
    subSubjects: ['spanish', 'french', 'german', 'chinese', 'japanese', 'italian']
  },
  'arts': {
    name: 'arts',
    color: '#F0E68C',
    subSubjects: ['visual arts', 'music', 'theater', 'dance', 'film studies']
  },
  'social-studies': {
    name: 'social studies',
    color: '#87CEEB',
    subSubjects: ['psychology', 'sociology', 'anthropology', 'political science', 'economics']
  },
  'law': {
    name: 'law',
    color: '#F4A460',
    subSubjects: ['criminal law', 'constitutional law', 'civil law', 'international law', 'business law']
  },
  'business': {
    name: 'business',
    color: '#98FB98',
    subSubjects: ['accounting', 'finance', 'marketing', 'management', 'entrepreneurship']
  },
  'engineering': {
    name: 'engineering',
    color: '#FFE4B5',
    subSubjects: ['mechanical engineering', 'electrical engineering', 'civil engineering', 'computer engineering', 'chemical engineering']
  }
};

export const users: User[] = [
  {
    id: '1',
    username: 'thatgirlfromnewyorkcity',
    email: 'anne@example.com',
    bio: '(she/they) | pick your poison, babe, im poison either way 🍓🧺 | sjhs alum',
    profileImage: '/profilepicture.jpg',
    link: 'thatgirlfromnyc.shop',
    interests: ['cybersecurity', 'criminal law', 'coding', 'productivity', 'taylor swift'],
    followers: ['2', '3', '4', '5'],
    following: ['2', '6'],
    createdAt: new Date('2024-01-01')
  },
  {
    id: '2',
    username: 'johndoe',
    email: 'john@example.com',
    bio: 'software developer and productivity enthusiast. building the future one line of code at a time.',
    profileImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
    link: 'johndoe.dev',
    interests: ['coding', 'productivity', 'design', 'fitness', 'reading'],
    followers: ['1', '3'],
    following: ['1', '3', '4'],
    createdAt: new Date('2024-01-15')
  },
  {
    id: '3',
    username: 'sarahsmith',
    email: 'sarah@example.com',
    bio: 'designer & creative thinker. passionate about creating beautiful and functional user experiences.',
    profileImage: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
    link: 'sarahsmith.design',
    interests: ['design', 'art', 'photography', 'films', 'mindfulness'],
    followers: ['1', '2', '4'],
    following: ['2', '5'],
    createdAt: new Date('2024-02-01')
  },
  {
    id: '4',
    username: 'mikejohnson',
    email: 'mike@example.com',
    bio: 'fitness coach and wellness advocate. helping people achieve their health goals through sustainable habits.',
    profileImage: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    link: 'mikefit.com',
    interests: ['fitness', 'health', 'nutrition', 'mindfulness', 'productivity'],
    followers: ['1', '3', '5'],
    following: ['2', '6'],
    createdAt: new Date('2024-02-10')
  },
  {
    id: '5',
    username: 'emilydavis',
    email: 'emily@example.com',
    bio: 'writer and book lover. currently working on my first novel while sharing productivity tips.',
    profileImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    link: 'emilywritesbooks.com',
    interests: ['writing', 'reading', 'films', 'productivity', 'learning'],
    followers: ['1', '4', '6'],
    following: ['3', '2'],
    createdAt: new Date('2024-02-20')
  },
  {
    id: '6',
    username: 'alexchen',
    email: 'alex@example.com',
    bio: 'product manager and tech enthusiast. love building products that make people\'s lives easier.',
    profileImage: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
    link: 'alexchen.tech',
    interests: ['productivity', 'college', 'design', 'learning', 'travel'],
    followers: ['1', '5'],
    following: ['1', '4', '2'],
    createdAt: new Date('2024-03-01')
  }
];

export const schools: School[] = [
  {
    id: '1',
    name: 'university of california, sunnydale',
    userId: '1',
    isActive: true,
    status: 'active',
    degreeType: 'bachelors',
    isCollapsed: false,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '2',
    name: 'sunnydale community college',
    userId: '1',
    isActive: false,
    status: 'part-time',
    degreeType: 'dual enrollment to asa pathway',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '3',
    name: 'sunnydale high school',
    userId: '1',
    isActive: false,
    status: 'backburner',
    degreeType: 'hs diploma @ usa edition',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  }
];

export const schoolYears: SchoolYear[] = [
  {
    id: '1',
    name: 'freshman year',
    schoolId: '1',
    userId: '1',
    isActive: true,
    isCollapsed: false,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '2',
    name: 'sophomore year',
    schoolId: '1',
    userId: '1',
    isActive: false,
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  }
];

export const subjects: Subject[] = [
  {
    id: '1',
    name: 'creative writing',
    color: '#FFB6C1',
    schoolYearId: '1',
    userId: '1',
    credits: 3,
    semester: 'fall-semester',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '2',
    name: 'calculus one',
    color: '#FF6B6B',
    schoolYearId: '1',
    userId: '1',
    credits: 4,
    semester: 'fall-semester',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '3',
    name: 'data structures',
    color: '#FFEAA7',
    schoolYearId: '1',
    userId: '1',
    credits: 3,
    semester: 'fall-semester',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '4',
    name: 'honors physics',
    color: '#45B7D1',
    schoolYearId: '1',
    userId: '1',
    credits: 4,
    semester: 'fall-semester',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '5',
    name: 'honors chemistry',
    color: '#96CEB4',
    schoolYearId: '1',
    userId: '1',
    credits: 4,
    semester: 'fall-semester',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '6',
    name: 'intro to statistics',
    color: '#FF6B6B',
    schoolYearId: '1',
    userId: '1',
    credits: 3,
    semester: 'fall-semester',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '7',
    name: 'engineers design',
    color: '#FFE4B5',
    schoolYearId: '1',
    userId: '1',
    credits: 2,
    semester: 'fall-semester',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '8',
    name: 'intro to economics',
    color: '#87CEEB',
    schoolYearId: '1',
    userId: '1',
    credits: 3,
    semester: 'fall-semester',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '9',
    name: 'music',
    color: '#F0E68C',
    schoolYearId: '1',
    userId: '1',
    credits: 2,
    semester: 'winter-break',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '10',
    name: 'spanish',
    color: '#FFB6C1',
    schoolYearId: '1',
    userId: '1',
    credits: 3,
    semester: 'winter-break',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '11',
    name: 'arithmetic',
    color: '#FF6B6B',
    schoolYearId: '1',
    userId: '1',
    parentSubjectId: '2',
    credits: 1,
    semester: 'fall-semester',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '12',
    name: 'algebra',
    color: '#FF6B6B',
    schoolYearId: '1',
    userId: '1',
    parentSubjectId: '2',
    credits: 1,
    semester: 'fall-semester',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '13',
    name: 'geometry',
    color: '#FF6B6B',
    schoolYearId: '1',
    userId: '1',
    parentSubjectId: '2',
    credits: 1,
    semester: 'fall-semester',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '14',
    name: 'statistics',
    color: '#FF6B6B',
    schoolYearId: '1',
    userId: '1',
    parentSubjectId: '2',
    credits: 1,
    semester: 'fall-semester',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '15',
    name: 'probability',
    color: '#FF6B6B',
    schoolYearId: '1',
    userId: '1',
    parentSubjectId: '2',
    credits: 1,
    semester: 'fall-semester',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '16',
    name: 'trigonometry',
    color: '#FF6B6B',
    schoolYearId: '1',
    userId: '1',
    parentSubjectId: '2',
    credits: 1,
    semester: 'fall-semester',
    isCollapsed: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  }
];

export const lists: TodoList[] = [
  {
    id: '1',
    title: 'personal errands (+ health)',
    color: 'var(--accent)',
    isPrivate: false,
    userId: '1',
    isCollapsed: false,
    category: 'pending',
    subjectId: '1',
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-01')
  },
  {
    id: '2',
    title: 'school assignments',
    color: 'var(--info)',
    isPrivate: false,
    userId: '1',
    isCollapsed: true,
    category: 'pending',
    createdAt: new Date('2024-03-02'),
    updatedAt: new Date('2024-03-02')
  },
  {
    id: '3',
    title: 'college application process',
    color: 'var(--warning)',
    isPrivate: false,
    userId: '1',
    isCollapsed: true,
    category: 'home-dorm',
    createdAt: new Date('2024-03-03'),
    updatedAt: new Date('2024-03-03')
  },
  {
    id: '4',
    title: 'work / leadership tasks',
    color: 'var(--danger)',
    isPrivate: false,
    userId: '1',
    isCollapsed: true,
    category: 'crafts',
    createdAt: new Date('2024-03-04'),
    updatedAt: new Date('2024-03-04')
  }
];

export const tasks: Task[] = [
  {
    id: '1',
    title: 'fill up prescription from pharmacy',
    completed: true,
    listId: '1',
    userId: '1',
    dueDate: new Date('2024-03-15'),
    dueTime: '23:59',
    completedAt: new Date('2024-03-14'),
    likes: ['2', '3'],
    dislikes: [],
    comments: [],
    category: 'completed',
    subjectId: '5',
    tags: ['health', 'personal'],
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-14')
  },
  {
    id: '2',
    title: 'order box of hair dye + conditioner',
    completed: true,
    listId: '1',
    userId: '1',
    dueDate: new Date('2024-03-16'),
    completedAt: new Date('2024-03-15'),
    likes: ['2'],
    dislikes: ['3'],
    comments: [],
    category: 'completed',
    subjectId: '1',
    tags: ['personal', 'beauty'],
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-15')
  },
  {
    id: '3',
    title: 'book appointment for waxing / facial',
    completed: true,
    listId: '1',
    userId: '1',
    dueDate: new Date('2024-03-17'),
    completedAt: new Date('2024-03-16'),
    likes: ['3'],
    dislikes: [],
    comments: [],
    category: 'completed',
    subjectId: '2',
    tags: ['personal', 'beauty', 'health'],
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-16')
  },
  {
    id: '4',
    title: 'purchase gift for sister birthday',
    completed: false,
    listId: '1',
    userId: '1',
    dueDate: new Date('2024-04-12'),
    dueTime: '09:00',
    likes: [],
    dislikes: [],
    comments: [],
    category: 'pending',
    tags: ['personal', 'family', 'shopping'],
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-01')
  },
  {
    id: '5',
    title: 'submit music recital demo',
    completed: true,
    listId: '4',
    userId: '1',
    completedAt: new Date('2024-03-10'),
    likes: ['2'],
    dislikes: [],
    comments: [],
    category: 'completed',
    subjectId: '9',
    tags: ['music', 'school', 'performance'],
    createdAt: new Date('2024-03-02'),
    updatedAt: new Date('2024-03-10')
  }
];

export const mediaItems: MediaItem[] = [
  {
    id: '1',
    title: 'hidden figures',
    type: 'movie',
    status: 'completed',
    rating: 9,
    review: 'super important to recognize the contributions of the women (of color) who were pioneers in the field of science and technology but never had their names make it on major history books and receive the same appreciation for their accomplishments as their male counterparts',
    startDate: new Date('2024-03-01'),
    endDate: new Date('2024-03-01'),
    userId: '1',
    poster: 'https://m.media-amazon.com/images/M/MV5BY2RhNDRhNzctZTllMy00NTc2LWJjZmUtMzg3MTNiNjhhODMxXkEyXkFqcGc@._V1_FMjpg_UY2047_.jpg',
    year: 2016,
    genre: ['feminism', 'drama', 'biography'],
    director: 'theodore melfi',
    runtime: 127,
    plot: 'based on the true life stories of three african-american women known as "human computers", who, at nasa, were specifically tasked with calculating the momentous launch of astronaut john glenn into orbit, and guaranteeing his safe return. dorothy vaughan, mary jackson, and katherine goble johnson crossed all gender, race, and professional lines while their brilliance and desire to dream big, beyond anything ever accomplished before by the human race, firmly cemented them in u.s. history as true american heroes.',
    cast: ['taraji p. henson', 'octavia spencer', 'janelle monáe', 'kevin costner'],
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-01')
  },
  {
    id: '2',
    title: 'criminal minds',
    type: 'tv-show',
    status: 'watching',
    progress: {
      current: 45,
      total: 324
    },
    rating: 9,
    review: 'absolutely obsessed with the psychological profiling aspect. spencer reid is my favorite character - his genius-level intellect combined with his vulnerability makes him so compelling. the way they analyze criminal behavior patterns is fascinating and has definitely influenced my interest in criminal justice.',
    startDate: new Date('2024-02-15'),
    userId: '1',
    poster: 'https://m.media-amazon.com/images/M/MV5BMjMxYTIwMDgtODMxMS00ZWQyLWE2MGYtZGM0NzNmZjE1YjY2XkEyXkFqcGc@._V1_FMjpg_UY2048_.jpg',
    year: 2005,
    genre: ['crime', 'drama', 'mystery', 'thriller'],
    plot: 'a group of criminal profilers from the fbi\'s behavioral analysis unit (bau) work to profile the psychology of serial killers and solve complex criminal cases.',
    cast: ['matthew gray gubler', 'a.j. cook', 'kirsten vangsness', 'joe mantegna'],
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-03-10')
  },
  {
    id: '3',
    title: 'crime junkie',
    type: 'podcast',
    status: 'watching',
    progress: {
      current: 15,
      percentage: 65
    },
    rating: 8,
    review: 'ashley flowers does such a great job researching these cases. i love how she always includes ways to help with ongoing investigations. sometimes georgia\'s commentary can be a bit much but overall it\'s become my go-to true crime podcast.',
    startDate: new Date('2024-03-05'),
    userId: '1',
    poster: 'https://images.squarespace-cdn.com/content/v1/5c6c9b8b8dfc8c2b0b5b8b8b/1550616000000-0QZQZQZQZQZQZQZQZQZQ/crime-junkie-podcast-cover.jpg',
    year: 2017,
    genre: ['true crime', 'mystery'],
    plot: 'weekly true crime podcast hosted by ashley flowers, covering mysterious disappearances, unsolved murders and more.',
    createdAt: new Date('2024-03-05'),
    updatedAt: new Date('2024-03-15')
  },
  {
    id: '4',
    title: 'legally blonde',
    type: 'movie',
    status: 'completed',
    rating: 10,
    review: 'iconic! elle woods is the perfect example of how you can be feminine and intelligent. this movie never gets old. as someone interested in law school, elle\'s journey from fashion student to harvard law is incredibly inspiring. the way she proves that being girly doesn\'t make you less smart is everything.',
    startDate: new Date('2024-02-28'),
    endDate: new Date('2024-02-28'),
    userId: '1',
    poster: 'https://m.media-amazon.com/images/M/MV5BNTEyNjUwMTkxMV5BMl5BanBnXkFtZTcwNjk0NDk0NA@@._V1_FMjpg_UY2048_.jpg',
    year: 2001,
    genre: ['comedy', 'romance'],
    director: 'robert luketic',
    cast: ['reese witherspoon', 'luke wilson', 'selma blair', 'matthew davis'],
    runtime: 96,
    plot: 'elle woods, a fashionable sorority queen, is dumped by her boyfriend. she decides to follow him to law school.',
    createdAt: new Date('2024-02-28'),
    updatedAt: new Date('2024-02-28')
  },
  {
    id: '5',
    title: 'the good place',
    type: 'tv-show',
    status: 'plan-to-watch',
    userId: '1',
    poster: 'https://m.media-amazon.com/images/M/MV5BMzRkNWE0YzEtYWY5Yi00Nzc4LTgxMjctMzBjMzNkNzk2NTYyXkEyXkFqcGc@._V1_FMjpg_UY2048_.jpg',
    year: 2016,
    genre: ['comedy', 'fantasy', 'philosophy'],
    plot: 'a woman struggles to be a good person when she realizes she\'s been mistakenly sent to the good place instead of the bad place.',
    cast: ['kristen bell', 'ted danson', 'william jackson harper', 'jameela jamil'],
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-03-10')
  },
  {
    id: '6',
    title: 'my favorite murder',
    type: 'podcast',
    status: 'completed',
    rating: 7,
    review: 'good true crime content but sometimes the hosts go off on tangents. still entertaining though! karen and georgia have great chemistry but i wish they\'d stick to the cases more. their mental health advocacy is really important though.',
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-02-20'),
    userId: '1',
    poster: 'https://images.squarespace-cdn.com/content/v1/5c6c9b8b8dfc8c2b0b5b8b8b/1550616000000-0QZQZQZQZQZQZQZQZQZQ/my-favorite-murder-podcast-cover.jpg',
    year: 2016,
    genre: ['true crime', 'comedy'],
    plot: 'true crime comedy podcast hosted by karen kilgariff and georgia hardstark.',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-02-20')
  },
  {
    id: '7',
    title: 'mamma mia!',
    type: 'movie',
    status: 'completed',
    rating: 8,
    review: 'pure joy and escapism! meryl streep singing abba songs is everything i didn\'t know i needed. the greek island setting is absolutely gorgeous and makes me want to book a trip immediately. perfect comfort movie.',
    startDate: new Date('2024-01-20'),
    endDate: new Date('2024-01-20'),
    userId: '1',
    poster: 'https://m.media-amazon.com/images/M/MV5BMTA2MDU0MjM0MzReQTJeQWpwZ15BbWU3MDYwNzgwNTM@._V1_FMjpg_UY2048_.jpg',
    year: 2008,
    genre: ['comedy', 'musical', 'romance'],
    director: 'phyllida lloyd',
    cast: ['meryl streep', 'amanda seyfried', 'pierce brosnan', 'colin firth'],
    runtime: 108,
    plot: 'a young bride-to-be invites three men to her wedding, each one possibly being her father.',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20')
  },
  {
    id: '8',
    title: 'taylor swift: folklore - the long pond studio sessions',
    type: 'film',
    status: 'completed',
    rating: 10,
    review: 'as a swiftie, this was absolutely magical. seeing taylor perform these songs in such an intimate setting with aaron dessner and jack antonoff was incredible. the storytelling behind each song and the acoustic arrangements gave me chills. folklore is already perfect but this made it even more special.',
    startDate: new Date('2024-02-14'),
    endDate: new Date('2024-02-14'),
    userId: '1',
    poster: 'https://m.media-amazon.com/images/M/MV5BYjQ0NzBlNDUtMzYyZC00MjFkLWJkZjktYzU5YjQyYWFlYWQ0XkEyXkFqcGc@._V1_FMjpg_UY2048_.jpg',
    year: 2020,
    genre: ['documentary', 'music'],
    director: 'taylor swift',
    cast: ['taylor swift', 'aaron dessner', 'jack antonoff'],
    runtime: 106,
    plot: 'taylor swift performs songs from her album folklore in an intimate concert filmed at long pond studio.',
    createdAt: new Date('2024-02-14'),
    updatedAt: new Date('2024-02-14')
  },
  {
    id: '9',
    title: 'bridgerton',
    type: 'tv-show',
    status: 'completed',
    rating: 8,
    review: 'absolutely loved the regency era setting and the diverse casting! the costumes and sets are stunning. daphne and simon\'s chemistry was incredible in season 1. the show does a great job of modernizing classic romance tropes.',
    startDate: new Date('2024-01-10'),
    endDate: new Date('2024-01-25'),
    userId: '1',
    poster: 'https://m.media-amazon.com/images/M/MV5BNjEwNzA5MjktYjU3ZC00YTJkLWI4ZjctOWFmZjQyZGQzZGVhXkEyXkFqcGc@._V1_FMjpg_UY2048_.jpg',
    year: 2020,
    genre: ['romance', 'drama', 'period'],
    plot: 'wealth, lust, and betrayal set against the backdrop of regency-era england, seen through the eyes of the powerful bridgerton family.',
    cast: ['nicola coughlan', 'jonathan bailey', 'adjoa andoh', 'julie andrews'],
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-25')
  },
  {
    id: '10',
    title: 'the seven husbands of evelyn hugo',
    type: 'book',
    status: 'completed',
    rating: 10,
    review: 'this book absolutely destroyed me in the best way possible. taylor jenkins reid\'s writing is phenomenal and evelyn hugo is such a complex, fascinating character. the lgbtq+ representation was beautiful and the plot twists had me gasping. definitely one of my favorite reads this year.',
    startDate: new Date('2024-02-01'),
    endDate: new Date('2024-02-05'),
    userId: '1',
    poster: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1618414858i/32620332.jpg',
    year: 2017,
    genre: ['fiction', 'lgbtq+', 'historical fiction'],
    plot: 'reclusive hollywood icon evelyn hugo finally decides to tell her life story to unknown journalist monique grant.',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-05')
  },
  {
    id: '11',
    title: 'call her daddy',
    type: 'podcast',
    status: 'watching',
    progress: {
      current: 8,
      percentage: 40
    },
    rating: 7,
    review: 'alex cooper has really evolved the show since going solo. i love the mix of celebrity interviews and relationship advice. some episodes are definitely better than others but overall it\'s entertaining and relatable.',
    startDate: new Date('2024-03-01'),
    userId: '1',
    poster: 'https://images.squarespace-cdn.com/content/v1/5c6c9b8b8dfc8c2b0b5b8b8b/1550616000000-0QZQZQZQZQZQZQZQZQZQ/call-her-daddy-podcast-cover.jpg',
    year: 2018,
    genre: ['comedy', 'relationships', 'lifestyle'],
    plot: 'unfiltered conversations about sex, relationships, and life hosted by alex cooper.',
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-15')
  },
  {
    id: '12',
    title: 'gilmore girls',
    type: 'tv-show',
    status: 'watching',
    progress: {
      current: 45,
      total: 153
    },
    rating: 9,
    review: 'the ultimate comfort show! lorelai and rory\'s relationship is so heartwarming and the fast-paced dialogue is addictive. stars hollow feels like a place i want to live. currently on season 3 and loving every minute of it.',
    startDate: new Date('2024-02-20'),
    userId: '1',
    poster: 'https://m.media-amazon.com/images/M/MV5BNTQyNzJjYWMtMGFkZS00ZjkzLWE4NzMtOTVjZmY0ZWZhNzJkXkEyXkFqcGc@._V1_FMjpg_UY2048_.jpg',
    year: 2000,
    genre: ['comedy', 'drama', 'family'],
    plot: 'a dramedy centering around the relationship between a thirtysomething single mother and her teen daughter living in stars hollow, connecticut.',
    cast: ['lauren graham', 'alexis bledel', 'scott patterson', 'kelly bishop'],
    createdAt: new Date('2024-02-20'),
    updatedAt: new Date('2024-03-15')
  },
  {
    id: '13',
    title: 'little women',
    type: 'movie',
    status: 'completed',
    rating: 9,
    review: 'greta gerwig\'s adaptation is absolutely beautiful. the non-linear storytelling works so well and the performances are incredible. saoirse ronan as jo march is perfection. the film really captures the essence of sisterhood and following your dreams.',
    startDate: new Date('2024-01-05'),
    endDate: new Date('2024-01-05'),
    userId: '1',
    poster: 'https://m.media-amazon.com/images/M/MV5BY2QzYTQyYzItMzAwYi00YjZlLThjNTUtNzMyMDdkYzJiNWM4XkEyXkFqcGc@._V1_FMjpg_UY2048_.jpg',
    year: 2019,
    genre: ['drama', 'romance', 'coming-of-age'],
    director: 'greta gerwig',
    cast: ['saoirse ronan', 'emma watson', 'florence pugh', 'timothée chalamet'],
    runtime: 135,
    plot: 'jo march reflects back and forth on her life, telling the beloved story of the march sisters - four young women each determined to live life on her own terms.',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05')
  },
  {
    id: '14',
    title: 'the midnight library',
    type: 'book',
    status: 'plan-to-watch',
    userId: '1',
    poster: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1602190253i/52578297.jpg',
    year: 2020,
    genre: ['fiction', 'philosophy', 'magical realism'],
    plot: 'between life and death there is a library, and within that library, the shelves go on forever. every book provides a chance to try another life you could have lived.',
    createdAt: new Date('2024-03-12'),
    updatedAt: new Date('2024-03-12')
  },
  {
    id: '15',
    title: 'succession',
    type: 'tv-show',
    status: 'plan-to-watch',
    userId: '1',
    poster: 'https://m.media-amazon.com/images/M/MV5BZTY2ZjkzNzktYjVmYi00ZWQxLWE3NjEtNzJkNzJkNzJkNzJkXkEyXkFqcGc@._V1_FMjpg_UY2048_.jpg',
    year: 2018,
    genre: ['drama', 'comedy'],
    plot: 'the roy family is known for controlling the biggest media and entertainment company in the world. however, their world changes when their father steps down from the company.',
    cast: ['jeremy strong', 'sarah snook', 'kieran culkin', 'brian cox'],
    createdAt: new Date('2024-03-08'),
    updatedAt: new Date('2024-03-08')
  }
];

export const events: Event[] = [
  {
    id: '1',
    title: 'book club meeting',
    description: 'summer initiation and award ceremony',
    startTime: new Date('2024-03-17T10:00:00'),
    endTime: new Date('2024-03-17T11:30:00'),
    type: 'meeting',
    color: 'var(--danger)',
    location: 'zoom',
    attendees: ['nycbookclubgirls@nyc.us'],
    hasAlarm: true,
    alarmMinutes: 15,
    userId: '1',
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-03-10')
  },
  {
    id: '2',
    title: 'attend taskr launch + intro workshop',
    description: 'learn how to use this webapp and maximize your potential',
    startTime: new Date('2024-03-17T13:00:00'),
    endTime: new Date('2024-03-17T15:00:00'),
    type: 'meeting',
    color: 'var(--info)',
    location: 'new york city',
    hasAlarm: true,
    alarmMinutes: 30,
    userId: '1',
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-03-10')
  },
  {
    id: '3',
    title: 'study session - data structures',
    description: 'review binary trees and graph algorithms',
    startTime: new Date('2024-03-18T14:00:00'),
    endTime: new Date('2024-03-18T16:00:00'),
    type: 'task',
    color: 'var(--accent)',
    hasAlarm: true,
    alarmMinutes: 10,
    userId: '1',
    createdAt: new Date('2024-03-12'),
    updatedAt: new Date('2024-03-12')
  },
  {
    id: '4',
    title: 'career fair prep',
    description: 'prepare elevator pitch and update resume',
    startTime: new Date('2024-03-19T09:00:00'),
    endTime: new Date('2024-03-19T11:00:00'),
    type: 'task',
    color: 'var(--warning)',
    hasAlarm: true,
    alarmMinutes: 5,
    userId: '1',
    createdAt: new Date('2024-03-15'),
    updatedAt: new Date('2024-03-15')
  },
  {
    id: '5',
    title: 'team meeting - capstone project',
    description: 'weekly sync with project team',
    startTime: new Date('2024-03-20T15:30:00'),
    endTime: new Date('2024-03-20T16:30:00'),
    type: 'meeting',
    color: 'var(--accent)',
    location: 'engineering building room 205',
    attendees: ['teammate1@university.edu', 'teammate2@university.edu'],
    hasAlarm: true,
    alarmMinutes: 15,
    userId: '1',
    createdAt: new Date('2024-03-13'),
    updatedAt: new Date('2024-03-13')
  }
];

export const timeline: TimelineItem[] = [
  {
    id: '1',
    type: 'task_completed',
    userId: '2',
    taskId: '5',
    createdAt: new Date('2024-03-16')
  },
  {
    id: '2',
    type: 'task_completed',
    userId: '3',
    taskId: '2',
    createdAt: new Date('2024-03-15')
  },
  {
    id: '3',
    type: 'task_completed',
    userId: '1',
    taskId: '1',
    createdAt: new Date('2024-03-14')
  }
];

export const currentUser = users[0];