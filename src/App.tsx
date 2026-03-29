import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { BoardsView } from './components/BoardsView';
import { CalendarView } from './components/CalendarView';
import { ExploreView } from './components/ExploreView';
import { ProfileView } from './components/ProfileView';
import { SchoolView } from './components/SchoolView';
import { ExperienceView } from './components/ExperienceView';
import { PersonalProjectsView } from './components/PersonalProjectsView';
import { CareerCenterView } from './components/CareerCenterView';
import { AuthModal } from './components/AuthModal';
import { ViewMode, TodoList, Task, Comment, User, AuthMode, Event, MediaItem, School, SchoolYear, Subject, ExperienceItem, ExperienceCategoryType } from './types';
import { users, lists, tasks, timeline, events, mediaItems, schools, schoolYears, subjects } from './data/mockData';
import { useAuth } from './hooks/useAuth';

function App() {
  const { user, loading, isAuthenticated, signUp, signIn, signOut } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [currentView, setCurrentView] = useState<ViewMode>('boards');
  const [todoLists, setTodoLists] = useState<TodoList[]>(lists);
  const [todoTasks, setTodoTasks] = useState<Task[]>(tasks);
  const [calendarEvents, setCalendarEvents] = useState<Event[]>(events);
  const [media, setMedia] = useState<MediaItem[]>(mediaItems);
  const [userSchools, setUserSchools] = useState<School[]>(schools);
  const [userSchoolYears, setUserSchoolYears] = useState<SchoolYear[]>(schoolYears);
  const [userSubjects, setUserSubjects] = useState<Subject[]>(subjects);
  const [experienceItems, setExperienceItems] = useState<ExperienceItem[]>([]);
  const [appUsers, setAppUsers] = useState<User[]>(users);
  const [viewingUserId, setViewingUserId] = useState<string | null>(null);

  const handleLogin = async (email: string, password: string) => {
    console.log('App handleLogin called with:', { email });
    try {
      const { error } = await signIn(email, password);
      if (error) {
        console.error('Login error:', error);
        alert(error.message);
        return;
      }
      console.log('Login successful');
      setShowAuthModal(false);
    } catch (error) {
      console.error('Login catch error:', error);
      alert(`Login failed: ${error}`);
    }
  };

  const handleRegister = async (username: string, email: string, password: string) => {
    console.log('App handleRegister called with:', { username, email });
    try {
      const { error } = await signUp(email, password, username);
      if (error) {
        console.error('Registration error:', error);
        alert(error.message);
        return;
      }
      console.log('Registration successful');
      setShowAuthModal(false);
      alert('Account created successfully! You can now sign in.');
    } catch (error) {
      console.error('Registration catch error:', error);
      alert(`Registration failed: ${error}`);
    }
  };

  const handleLogout = async () => {
    await signOut();
    setViewingUserId(null);
  };

  const handleUpdateProfile = (updatedUser: Partial<User>) => {
    // In a real app, you'd update this in Supabase
    if (user) {
      // Update local state for now
      setAppUsers(prev => prev.map(u => u.id === user.id ? { ...u, ...updatedUser } : u));
    }
  };

  const handleViewProfile = (userId: string) => {
    setViewingUserId(userId);
    setCurrentView('profile');
  };

  const handleFollowUser = (userId: string) => {
    if (!user) return;
    
    // In a real app, you'd update this in Supabase
    setAppUsers(prev => prev.map(u => 
      u.id === userId 
        ? {
            ...u,
            followers: u.followers.includes(user.id)
              ? u.followers.filter(id => id !== user.id)
              : [...u.followers, user.id]
          }
        : u
    ));
  };

  const handleAddList = (title: string, color: string) => {
    if (!user) return;
    
    const newList: TodoList = {
      id: Date.now().toString(),
      title,
      color,
      isPrivate: false,
      userId: user.id,
      isCollapsed: false,
      category: 'pending',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setTodoLists(prev => [...prev, newList]);
  };

  const handleUpdateList = (listId: string, updates: Partial<TodoList>) => {
    setTodoLists(prev => prev.map(list => 
      list.id === listId ? { ...list, ...updates, updatedAt: new Date() } : list
    ));
  };

  const handleDeleteList = (listId: string) => {
    setTodoLists(prev => prev.filter(list => list.id !== listId));
    // Also delete all tasks in this list
    setTodoTasks(prev => prev.filter(task => task.listId !== listId));
  };

  const handleAddTask = (listId: string, title: string, parentTaskId?: string) => {
    if (!user) return;
    
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      listId,
      userId: user.id,
      parentTaskId,
      likes: [],
      dislikes: [],
      comments: [],
      category: 'pending',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setTodoTasks(prev => [...prev, newTask]);
  };

  const handleUpdateTask = (taskId: string, updates: Partial<Task>) => {
    setTodoTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, ...updates, updatedAt: new Date() } : task
    ));
  };

  const handleDeleteTask = (taskId: string) => {
    setTodoTasks(prev => prev.filter(task => task.id !== taskId && task.parentTaskId !== taskId));
  };

  const handleAddEvent = (eventData: Omit<Event, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newEvent: Event = {
      ...eventData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setCalendarEvents(prev => [...prev, newEvent]);
  };

  const handleUpdateEvent = (eventId: string, updates: Partial<Event>) => {
    setCalendarEvents(prev => prev.map(event => 
      event.id === eventId ? { ...event, ...updates, updatedAt: new Date() } : event
    ));
  };

  const handleDeleteEvent = (eventId: string) => {
    setCalendarEvents(prev => prev.filter(event => event.id !== eventId));
  };

  const handleAddMedia = (mediaData: Omit<MediaItem, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newMedia: MediaItem = {
      ...mediaData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setMedia(prev => [...prev, newMedia]);
  };

  const handleUpdateMedia = (id: string, updates: Partial<MediaItem>) => {
    setMedia(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates, updatedAt: new Date() } : item
    ));
  };

  const handleDeleteMedia = (id: string) => {
    setMedia(prev => prev.filter(item => item.id !== id));
  };

  const handleAddSchool = (name: string) => {
    if (!user) return;
    
    const newSchool: School = {
      id: Date.now().toString(),
      name,
      userId: user.id,
      isActive: true,
      status: 'active',
      isCollapsed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setUserSchools(prev => [...prev, newSchool]);
  };

  const handleUpdateSchool = (schoolId: string, updates: Partial<School>) => {
    setUserSchools(prev => prev.map(school => 
      school.id === schoolId ? { ...school, ...updates, updatedAt: new Date() } : school
    ));
  };

  const handleDeleteSchool = (schoolId: string) => {
    setUserSchools(prev => prev.filter(school => school.id !== schoolId));
    // Also delete related years and subjects
    const yearIds = userSchoolYears.filter(year => year.schoolId === schoolId).map(year => year.id);
    setUserSchoolYears(prev => prev.filter(year => year.schoolId !== schoolId));
    setUserSubjects(prev => prev.filter(subject => !yearIds.includes(subject.schoolYearId)));
  };

  const handleAddSchoolYear = (name: string, schoolId: string) => {
    if (!user) return;
    
    const newYear: SchoolYear = {
      id: Date.now().toString(),
      name,
      schoolId,
      userId: user.id,
      isActive: true,
      isCollapsed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setUserSchoolYears(prev => [...prev, newYear]);
  };

  const handleUpdateSchoolYear = (yearId: string, updates: Partial<SchoolYear>) => {
    setUserSchoolYears(prev => prev.map(year => 
      year.id === yearId ? { ...year, ...updates, updatedAt: new Date() } : year
    ));
  };

  const handleDeleteSchoolYear = (yearId: string) => {
    setUserSchoolYears(prev => prev.filter(year => year.id !== yearId));
    // Also delete related subjects
    setUserSubjects(prev => prev.filter(subject => subject.schoolYearId !== yearId));
  };

  const handleAddSubject = (name: string, color: string, schoolYearId: string) => {
    if (!user) return;
    
    const newSubject: Subject = {
      id: Date.now().toString(),
      name,
      color,
      schoolYearId,
      userId: user.id,
      isCollapsed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setUserSubjects(prev => [...prev, newSubject]);
  };

  const handleUpdateSubject = (subjectId: string, updates: Partial<Subject>) => {
    setUserSubjects(prev => prev.map(subject => 
      subject.id === subjectId ? { ...subject, ...updates, updatedAt: new Date() } : subject
    ));
  };

  const handleDeleteSubject = (subjectId: string) => {
    setUserSubjects(prev => prev.filter(subject => subject.id !== subjectId));
  };

  const handleToggleSchoolCollapse = (schoolId: string) => {
    setUserSchools(prev => prev.map(school =>
      school.id === schoolId
        ? { ...school, isCollapsed: !school.isCollapsed, updatedAt: new Date() }
        : school
    ));
  };

  const handleToggleYearCollapse = (yearId: string) => {
    setUserSchoolYears(prev => prev.map(year =>
      year.id === yearId
        ? { ...year, isCollapsed: !year.isCollapsed, updatedAt: new Date() }
        : year
    ));
  };

  const handleAddExperienceItem = (categoryName: ExperienceCategoryType, itemData: Omit<ExperienceItem, 'id' | 'createdAt' | 'updatedAt' | 'categoryId' | 'userId' | 'tasks'>) => {
    if (!user) return;
    
    const newItem: ExperienceItem = {
      ...itemData,
      id: Date.now().toString(),
      categoryId: categoryName,
      userId: user.id,
      tasks: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setExperienceItems(prev => [...prev, newItem]);
  };

  const handleUpdateExperienceItem = (id: string, updates: Partial<ExperienceItem>) => {
    setExperienceItems(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates, updatedAt: new Date() } : item
    ));
  };

  const handleDeleteExperienceItem = (id: string) => {
    setExperienceItems(prev => prev.filter(item => item.id !== id));
  };

  const handleAddTaskToExperience = (experienceItemId: string, taskTitle: string) => {
    if (!user) return;
    
    const newTask: Task = {
      id: Date.now().toString(),
      title: taskTitle,
      completed: false,
      listId: '',
      userId: user.id,
      experienceItemId,
      likes: [],
      dislikes: [],
      comments: [],
      category: 'pending',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    setTodoTasks(prev => [...prev, newTask]);
    
    setExperienceItems(prev => prev.map(item => 
      item.id === experienceItemId 
        ? { ...item, tasks: [...item.tasks, newTask], updatedAt: new Date() }
        : item
    ));
  };

  const handleToggleTask = (taskId: string) => {
    setTodoTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { 
            ...task, 
            completed: !task.completed,
            completedAt: !task.completed ? new Date() : undefined,
            updatedAt: new Date()
          }
        : task
    ));
  };

  const handleToggleListCollapse = (listId: string) => {
    setTodoLists(prev => prev.map(list =>
      list.id === listId
        ? { ...list, isCollapsed: !list.isCollapsed, updatedAt: new Date() }
        : list
    ));
  };

  const handleLikeTask = (taskId: string) => {
    if (!user) return;
    
    setTodoTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const hasLiked = task.likes.includes(user.id);
        const hasDisliked = task.dislikes.includes(user.id);
        
        return {
          ...task,
          likes: hasLiked 
            ? task.likes.filter(id => id !== user.id)
            : [...task.likes, user.id],
          dislikes: hasDisliked 
            ? task.dislikes.filter(id => id !== user.id)
            : task.dislikes,
          updatedAt: new Date()
        };
      }
      return task;
    }));
  };

  const handleDislikeTask = (taskId: string) => {
    if (!user) return;
    
    setTodoTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const hasLiked = task.likes.includes(user.id);
        const hasDisliked = task.dislikes.includes(user.id);
        
        return {
          ...task,
          likes: hasLiked 
            ? task.likes.filter(id => id !== user.id)
            : task.likes,
          dislikes: hasDisliked 
            ? task.dislikes.filter(id => id !== user.id)
            : [...task.dislikes, user.id],
          updatedAt: new Date()
        };
      }
      return task;
    }));
  };

  const handleCommentTask = (taskId: string, content: string) => {
    if (!user) return;
    
    const newComment: Comment = {
      id: Date.now().toString(),
      content,
      userId: user.id,
      taskId,
      createdAt: new Date()
    };

    setTodoTasks(prev => prev.map(task =>
      task.id === taskId
        ? { ...task, comments: [...task.comments, newComment], updatedAt: new Date() }
        : task
    ));
  };

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--accent)] mx-auto mb-4"></div>
          <p className="text-[var(--text-secondary)]">loading...</p>
        </div>
      </div>
    );
  }

  // Show auth screen if not authenticated
  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">tickr</h1>
          <p className="text-[var(--text-secondary)] mb-8">social productivity for everyone</p>
          <button
            onClick={() => setShowAuthModal(true)}
            className="neobrutalist-button px-8 py-3 rounded-lg text-lg font-semibold"
          >
            get started
          </button>
        </div>

        <AuthModal
          isOpen={showAuthModal}
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
          onRegister={handleRegister}
          onSwitchMode={setAuthMode}
        />
      </div>
    );
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'boards':
        return (
          <BoardsView
            lists={todoLists.filter(l => l.userId === user.id)}
            tasks={todoTasks.filter(t => t.userId === user.id)}
            currentUser={user}
            onAddList={handleAddList}
            onUpdateList={handleUpdateList}
            onDeleteList={handleDeleteList}
            onAddTask={handleAddTask}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
            onToggleTask={handleToggleTask}
            onToggleListCollapse={handleToggleListCollapse}
            onLikeTask={handleLikeTask}
            onDislikeTask={handleDislikeTask}
          />
        );
      case 'calendar':
        return (
          <CalendarView 
            tasks={todoTasks.filter(t => t.userId === user.id)} 
            lists={todoLists.filter(l => l.userId === user.id)} 
            events={calendarEvents.filter(e => e.userId === user.id)}
            onAddEvent={handleAddEvent}
            onUpdateEvent={handleUpdateEvent}
            onDeleteEvent={handleDeleteEvent}
          />
        );
      case 'explore':
        return (
          <ExploreView
            timeline={timeline}
            tasks={todoTasks}
            users={appUsers}
            lists={todoLists}
            currentUser={user}
            onLikeTask={handleLikeTask}
            onDislikeTask={handleDislikeTask}
            onCommentTask={handleCommentTask}
            onViewProfile={handleViewProfile}
            onFollowUser={handleFollowUser}
          />
        );
      case 'school':
        return (
          <SchoolView
            schools={userSchools.filter(s => s.userId === user.id)}
            schoolYears={userSchoolYears.filter(y => y.userId === user.id)}
            subjects={userSubjects.filter(s => s.userId === user.id)}
            tasks={todoTasks.filter(t => t.userId === user.id)}
            lists={todoLists.filter(l => l.userId === user.id)}
            onAddSchool={handleAddSchool}
            onUpdateSchool={handleUpdateSchool}
            onDeleteSchool={handleDeleteSchool}
            onAddSchoolYear={handleAddSchoolYear}
            onUpdateSchoolYear={handleUpdateSchoolYear}
            onDeleteSchoolYear={handleDeleteSchoolYear}
            onAddSubject={handleAddSubject}
            onUpdateSubject={handleUpdateSubject}
            onDeleteSubject={handleDeleteSubject}
            onToggleSchoolCollapse={handleToggleSchoolCollapse}
            onToggleYearCollapse={handleToggleYearCollapse}
          />
        );
      case 'experience':
        return (
          <ExperienceView
            experienceItems={experienceItems.filter(item => item.userId === user.id)}
            onAddExperienceItem={handleAddExperienceItem}
            onUpdateExperienceItem={handleUpdateExperienceItem}
            onDeleteExperienceItem={handleDeleteExperienceItem}
            onAddTaskToExperience={handleAddTaskToExperience}
          />
        );
      case 'personal-projects':
        return <PersonalProjectsView />;
      case 'career-center':
        return <CareerCenterView />;
      case 'profile':
        const profileUser = viewingUserId ? appUsers.find(u => u.id === viewingUserId) || user : user;
        const isOwnProfile = !viewingUserId || viewingUserId === user.id;
        const profileLists = todoLists.filter(l => l.userId === profileUser.id);
        const profileTasks = todoTasks.filter(t => t.userId === profileUser.id);
        const profileMediaItems = media.filter(m => m.userId === profileUser.id);
        
        return (
          <ProfileView
            user={profileUser}
            lists={profileLists}
            tasks={profileTasks}
            mediaItems={profileMediaItems}
            isOwnProfile={isOwnProfile}
            onUpdateProfile={isOwnProfile ? handleUpdateProfile : undefined}
            onToggleListCollapse={handleToggleListCollapse}
            onLikeTask={handleLikeTask}
            onDislikeTask={handleDislikeTask}
            onAddMedia={isOwnProfile ? handleAddMedia : undefined}
            onUpdateMedia={isOwnProfile ? handleUpdateMedia : undefined}
            onDeleteMedia={isOwnProfile ? handleDeleteMedia : undefined}
            currentUserId={user.id}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Layout 
      currentView={currentView} 
      onViewChange={(view) => {
        setCurrentView(view);
        if (view !== 'profile') {
          setViewingUserId(null);
        }
      }}
      onLogout={handleLogout}
    >
      {renderCurrentView()}
    </Layout>
  );
}

export default App;