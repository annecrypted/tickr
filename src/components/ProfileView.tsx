import React, { useState } from 'react';
import { Settings, Link as LinkIcon, Calendar, Lock, Globe, ChevronUp, ChevronDown, ThumbsUp, ThumbsDown, Edit3, Camera } from 'lucide-react';
import { User, TodoList, Task, ProfileTab, MediaItem, Habit, HabitEntry, MoodEntry, JournalEntry } from '../types';
import { format } from 'date-fns';
import { EditProfileModal } from './EditProfileModal';
import { MediaView } from './MediaView';
import { HabitTracker } from './HabitTracker';

interface ProfileViewProps {
  user: User;
  lists: TodoList[];
  tasks: Task[];
  mediaItems: MediaItem[];
  isOwnProfile: boolean;
  onUpdateProfile?: (updatedUser: Partial<User>) => void;
  onToggleListCollapse?: (listId: string) => void;
  onLikeTask?: (taskId: string) => void;
  onDislikeTask?: (taskId: string) => void;
  onAddMedia?: (media: Omit<MediaItem, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateMedia?: (id: string, updates: Partial<MediaItem>) => void;
  onDeleteMedia?: (id: string) => void;
  currentUserId?: string;
}

// Mock data for habit tracker - in a real app this would come from props
const mockHabits: Habit[] = [
  {
    id: '1',
    name: 'drink water',
    description: 'stay hydrated',
    category: 'health',
    type: 'numeric',
    targetValue: 8,
    targetUnit: 'glasses',
    frequency: 'daily',
    isActive: true,
    color: '#3B82F6',
    icon: '💧',
    streak: 5,
    longestStreak: 12,
    userId: '1',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    name: 'exercise',
    description: 'daily workout',
    category: 'fitness',
    type: 'duration',
    targetValue: 30,
    targetUnit: 'minutes',
    frequency: 'daily',
    isActive: true,
    color: '#EF4444',
    icon: '🏃‍♀️',
    streak: 3,
    longestStreak: 8,
    userId: '1',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

const mockHabitEntries: HabitEntry[] = [];
const mockMoodEntries: MoodEntry[] = [];
const mockJournalEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'reflection on today',
    content: 'had a productive day working on my projects. feeling grateful for the progress i\'ve made.',
    mood: 4,
    tags: ['productivity', 'gratitude'],
    isPrivate: false,
    isLocked: false,
    date: new Date(),
    userId: '1',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    title: 'private thoughts',
    content: 'some personal reflections that i want to keep private...',
    mood: 3,
    tags: ['personal'],
    isPrivate: true,
    isLocked: true,
    password: 'secret123',
    date: new Date(Date.now() - 86400000), // yesterday
    userId: '1',
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(Date.now() - 86400000)
  }
];

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  lists,
  tasks,
  mediaItems,
  isOwnProfile,
  onUpdateProfile,
  onToggleListCollapse,
  onLikeTask,
  onDislikeTask,
  onAddMedia,
  onUpdateMedia,
  onDeleteMedia,
  currentUserId
}) => {
  const [activeTab, setActiveTab] = useState<ProfileTab>('lists');
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [collapsedCategories, setCollapsedCategories] = useState<Set<string>>(new Set());

  const publicLists = lists.filter(list => !list.isPrivate);
  const displayLists = isOwnProfile ? lists : publicLists;

  const getTasksForList = (listId: string) => {
    return tasks.filter(task => task.listId === listId);
  };

  const getListColor = (listId: string) => {
    const list = lists.find(l => l.id === listId);
    return list?.color || '#B39CD0';
  };

  const handleSaveProfile = (updatedUser: Partial<User>) => {
    if (onUpdateProfile) {
      onUpdateProfile(updatedUser);
    }
  };

  const toggleCategory = (category: string) => {
    const newCollapsed = new Set(collapsedCategories);
    if (newCollapsed.has(category)) {
      newCollapsed.delete(category);
    } else {
      newCollapsed.add(category);
    }
    setCollapsedCategories(newCollapsed);
  };

  // Mock handlers for habit tracker
  const handleAddHabit = (habit: Omit<Habit, 'id' | 'streak' | 'longestStreak' | 'createdAt' | 'updatedAt'>) => {
    console.log('Add habit:', habit);
  };

  const handleUpdateHabit = (habitId: string, updates: Partial<Habit>) => {
    console.log('Update habit:', habitId, updates);
  };

  const handleDeleteHabit = (habitId: string) => {
    console.log('Delete habit:', habitId);
  };

  const handleAddHabitEntry = (entry: Omit<HabitEntry, 'id' | 'createdAt'>) => {
    console.log('Add habit entry:', entry);
  };

  const handleUpdateHabitEntry = (entryId: string, updates: Partial<HabitEntry>) => {
    console.log('Update habit entry:', entryId, updates);
  };

  const handleAddMoodEntry = (entry: Omit<MoodEntry, 'id' | 'createdAt'>) => {
    console.log('Add mood entry:', entry);
  };

  const handleAddJournalEntry = (entry: Omit<JournalEntry, 'id' | 'createdAt' | 'updatedAt'>) => {
    console.log('Add journal entry:', entry);
  };

  const handleUpdateJournalEntry = (entryId: string, updates: Partial<JournalEntry>) => {
    console.log('Update journal entry:', entryId, updates);
  };

  const handleDeleteJournalEntry = (entryId: string) => {
    console.log('Delete journal entry:', entryId);
  };

  // Group lists by category
  const listCategories = [
    { 
      name: 'completed tasks', 
      color: 'var(--success)', 
      lists: displayLists.filter(l => l.category === 'completed'),
      tasks: tasks.filter(t => t.category === 'completed' && t.userId === user.id)
    },
    { 
      name: 'pending', 
      color: 'var(--warning)', 
      lists: displayLists.filter(l => l.category === 'pending'),
      tasks: tasks.filter(t => t.category === 'pending' && t.userId === user.id)
    },
    { 
      name: 'home / dorm stuff', 
      color: 'var(--info)', 
      lists: displayLists.filter(l => l.category === 'home-dorm'),
      tasks: tasks.filter(t => t.category === 'home-dorm' && t.userId === user.id)
    },
    { 
      name: 'school stuff', 
      color: 'var(--accent)', 
      lists: displayLists.filter(l => l.category === 'general' || !l.category),
      tasks: tasks.filter(t => (t.category === 'general' || !t.category) && t.userId === user.id)
    },
    { 
      name: 'crafts', 
      color: 'var(--danger)', 
      lists: displayLists.filter(l => l.category === 'crafts'),
      tasks: tasks.filter(t => t.category === 'crafts' && t.userId === user.id)
    },
    { 
      name: 'upcoming soon', 
      color: '#E67E22', 
      lists: displayLists.filter(l => l.category === 'upcoming-soon'),
      tasks: tasks.filter(t => t.category === 'upcoming-soon' && t.userId === user.id)
    },
    { 
      name: 'upcoming later (1 month+)', 
      color: '#9B59B6', 
      lists: displayLists.filter(l => l.category === 'upcoming-later'),
      tasks: tasks.filter(t => t.category === 'upcoming-later' && t.userId === user.id)
    },
    { 
      name: 'overdue', 
      color: '#E74C3C', 
      lists: displayLists.filter(l => l.category === 'overdue'),
      tasks: tasks.filter(t => t.category === 'overdue' && t.userId === user.id)
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'view':
        return (
          <MediaView
            mediaItems={mediaItems}
            isOwnProfile={isOwnProfile}
            onAddMedia={onAddMedia}
            onUpdateMedia={onUpdateMedia}
            onDeleteMedia={onDeleteMedia}
          />
        );

      case 'personal-logs':
        return (
          <HabitTracker
            habits={mockHabits}
            habitEntries={mockHabitEntries}
            moodEntries={mockMoodEntries}
            journalEntries={mockJournalEntries}
            onAddHabit={handleAddHabit}
            onUpdateHabit={handleUpdateHabit}
            onDeleteHabit={handleDeleteHabit}
            onAddHabitEntry={handleAddHabitEntry}
            onUpdateHabitEntry={handleUpdateHabitEntry}
            onAddMoodEntry={handleAddMoodEntry}
            onAddJournalEntry={handleAddJournalEntry}
            onUpdateJournalEntry={handleUpdateJournalEntry}
            onDeleteJournalEntry={handleDeleteJournalEntry}
          />
        );

      case 'involvement':
        return (
          <div className="space-y-4">
            <div className="neobrutalist-card p-6 rounded-lg text-center">
              <h3 className="text-lg font-semibold mb-2">involvement</h3>
              <p className="text-[var(--text-secondary)]">
                this section will showcase community involvement, volunteer work, and extracurricular activities.
              </p>
            </div>
          </div>
        );

      case 'interest':
        return (
          <div className="space-y-4">
            <div className="neobrutalist-card p-6 rounded-lg text-center">
              <h3 className="text-lg font-semibold mb-2">interest</h3>
              <p className="text-[var(--text-secondary)]">
                this section will display detailed interests, hobbies, and personal passions.
              </p>
            </div>
          </div>
        );

      case 'immigration':
        return (
          <div className="space-y-4">
            <div className="neobrutalist-card p-6 rounded-lg text-center">
              <h3 className="text-lg font-semibold mb-2">immigration</h3>
              <p className="text-[var(--text-secondary)]">
                this section will track immigration status, visa information, and related documentation.
              </p>
            </div>
          </div>
        );

      case 'planning':
        return (
          <div className="space-y-4">
            <div className="neobrutalist-card p-6 rounded-lg text-center">
              <h3 className="text-lg font-semibold mb-2">planning</h3>
              <p className="text-[var(--text-secondary)]">
                this section will contain future goals, career planning, and long-term objectives.
              </p>
            </div>
          </div>
        );

      case 'digital':
        return (
          <div className="space-y-4">
            <div className="neobrutalist-card p-6 rounded-lg text-center">
              <h3 className="text-lg font-semibold mb-2">digital wellness</h3>
              <p className="text-[var(--text-secondary)]">
                this section will track digital usage, screen time, and online habits.
              </p>
            </div>
          </div>
        );

      case 'health':
        return (
          <div className="space-y-4">
            <div className="neobrutalist-card p-6 rounded-lg text-center">
              <h3 className="text-lg font-semibold mb-2">health tracking</h3>
              <p className="text-[var(--text-secondary)]">
                this section will monitor physical health, fitness goals, and wellness metrics.
              </p>
            </div>
          </div>
        );

      case 'lists':
      default:
        return (
          <div className="space-y-3">
            {listCategories.map(category => {
              const isCollapsed = collapsedCategories.has(category.name);
              const categoryTasks = category.tasks;
              const categoryLists = category.lists;
              
              return (
                <div key={category.name} className="media-section-container">
                  <div 
                    className="media-section-header"
                    style={{ backgroundColor: category.color }}
                    onClick={() => toggleCategory(category.name)}
                  >
                    <span className="text-sm">{category.name}</span>
                    <ChevronDown 
                      size={20} 
                      className={`transform transition-transform ${isCollapsed ? '' : 'rotate-180'}`}
                    />
                  </div>
                  
                  {!isCollapsed && (
                    <div className="media-section-content">
                      {/* Tasks in this category */}
                      {categoryTasks.length > 0 && (
                        <div className="space-y-2 mb-4">
                          {categoryTasks.map(task => {
                            const hasLiked = currentUserId && task.likes.includes(currentUserId);
                            const hasDisliked = currentUserId && task.dislikes.includes(currentUserId);
                            
                            return (
                              <div key={task.id} className="neobrutalist-card p-3 rounded-lg">
                                <div className="flex items-start gap-2">
                                  <div className={`w-4 h-4 rounded border border-[var(--text-primary)] flex items-center justify-center ${
                                    task.completed ? 'bg-[var(--accent)] text-white' : 'bg-transparent'
                                  }`}>
                                    {task.completed && '✓'}
                                  </div>
                                  
                                  <div className="flex-1">
                                    <div className={`font-medium mb-1 text-sm ${task.completed ? 'line-through opacity-60' : ''}`}>
                                      {task.title}
                                    </div>
                                    
                                    {/* Task Tags */}
                                    {task.tags && task.tags.length > 0 && (
                                      <div className="flex flex-wrap gap-1 mb-2">
                                        {task.tags.map(tag => (
                                          <span
                                            key={tag}
                                            className="px-2 py-1 rounded text-xs font-medium text-white"
                                            style={{ backgroundColor: category.color }}
                                          >
                                            {tag}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                    
                                    {task.description && (
                                      <p className="text-xs text-[var(--text-secondary)] mb-2">
                                        {task.description}
                                      </p>
                                    )}
                                    
                                    {/* Due date and time */}
                                    {task.dueDate && (
                                      <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] mb-2">
                                        <Calendar size={12} />
                                        <span>due {format(task.dueDate, 'MMM dd, yyyy')}</span>
                                        {task.dueTime && <span>at {task.dueTime}</span>}
                                      </div>
                                    )}
                                    
                                    <div className="flex items-center gap-3">
                                      {onLikeTask && onDislikeTask && (
                                        <>
                                          <button
                                            onClick={() => onLikeTask(task.id)}
                                            className={`flex items-center gap-1 p-1 rounded-lg transition-colors ${
                                              hasLiked 
                                                ? 'bg-green-100 text-green-600' 
                                                : 'hover:bg-gray-100 text-[var(--text-secondary)]'
                                            }`}
                                          >
                                            <ThumbsUp size={12} />
                                            <span className="text-xs">{task.likes.length}</span>
                                          </button>
                                          <button
                                            onClick={() => onDislikeTask(task.id)}
                                            className={`flex items-center gap-1 p-1 rounded-lg transition-colors ${
                                              hasDisliked 
                                                ? 'bg-red-100 text-red-600' 
                                                : 'hover:bg-gray-100 text-[var(--text-secondary)]'
                                            }`}
                                          >
                                            <ThumbsDown size={12} />
                                            <span className="text-xs">{task.dislikes.length}</span>
                                          </button>
                                        </>
                                      )}
                                      <span className="text-xs text-[var(--text-secondary)]">
                                        {task.comments.length} comments
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                      
                      {/* Lists in this category */}
                      {categoryLists.length > 0 && (
                        <div className="space-y-2">
                          
                          <h4 className="text-sm font-medium text-[var(--text-secondary)]">Lists:</h4>
                          {categoryLists.map(list => {
                            const listTasks = getTasksForList(list.id);
                            const completedCount = listTasks.filter(t => t.completed && !t.parentTaskId).length;
                            const totalCount = listTasks.filter(t => !t.parentTaskId).length;
                            
                            return (
                              <div key={list.id} className="p-2 bg-gray-50 rounded-lg border-l-4" style={{ borderLeftColor: list.color }}>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <div
                                      className="w-3 h-3 rounded-full"
                                      style={{ backgroundColor: list.color }}
                                    />
                                    <span className="font-medium text-sm">{list.title}</span>
                                  </div>
                                  <span className="text-xs text-[var(--text-secondary)]">
                                    {completedCount}/{totalCount} completed
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                      
                      {categoryTasks.length === 0 && categoryLists.length === 0 && (
                        <p className="text-[var(--text-secondary)] text-xs italic text-center py-4">
                          no {category.name} items yet.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );
    }
  };

  return (
    <div className="space-y-4">
      {/* Profile Header */}
      <div className="neobrutalist-card p-3 rounded-lg">
        <div className="flex items-start gap-3">
          {/* Left Column - Image and Button */}
          <div className="flex flex-col items-center gap-2">
            <div className="relative">
              <img
                src={user.profileImage}
                alt={user.username}
                className="w-16 h-16 rounded-full border-2 border-[var(--text-primary)]"
              />
              {isOwnProfile && (
                <button
                  className="absolute -bottom-1 -right-1 neobrutalist-button p-1 rounded-full"
                  title="change profile picture"
                  onClick={() => alert('profile picture change coming soon!')}
                >
                  <Camera size={10} />
                </button>
              )}
            </div>
            {isOwnProfile && (
              <button 
                onClick={() => setShowEditProfile(true)}
                className="neobrutalist-button px-2 py-1 rounded-lg text-xs flex items-center gap-1"
              >
                <Settings size={10} />
                edit
              </button>
            )}
          </div>
          
          {/* Right Column - Text Content */}
          <div className="flex-1">
            <h1 className="text-lg font-bold mb-1">{user.username}</h1>
            
            <p className="text-[var(--text-secondary)] mb-2 text-sm leading-relaxed">
              {user.bio}
            </p>

            {/* Interests - only show for other profiles when viewing from explore */}
            {!isOwnProfile && user.interests.length > 0 && (
              <div className="mb-2">
                <div className="flex flex-wrap gap-1">
                  {user.interests.map(interest => (
                    <span
                      key={interest}
                      className="px-2 py-1 bg-[var(--accent)]/10 text-[var(--accent)] rounded-full text-xs font-medium border border-[var(--accent)]/20"
                    >
                      #{interest}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            <div className="flex flex-col gap-1 text-xs text-[var(--text-secondary)]">
              {user.link && (
                <div className="flex items-center gap-1">
                  <LinkIcon size={10} />
                  <a 
                    href={`https://${user.link}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {user.link}
                  </a>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Calendar size={10} />
                <span>joined {format(user.createdAt, 'MMM yyyy')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b-2 border-[var(--border)] overflow-x-auto">
        <button
          onClick={() => setActiveTab('lists')}
          className={`px-4 py-2 font-bold border-b-2 transition-colors whitespace-nowrap text-base ${
            activeTab === 'lists'
              ? 'border-[var(--accent)] text-[var(--accent)]'
              : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          task list
        </button>
        <button
          onClick={() => setActiveTab('view')}
          className={`px-4 py-2 font-bold border-b-2 transition-colors whitespace-nowrap text-base ${
            activeTab === 'view'
              ? 'border-[var(--accent)] text-[var(--accent)]'
              : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          media
        </button>
        <button
          onClick={() => setActiveTab('personal-logs')}
          className={`px-4 py-2 font-bold border-b-2 transition-colors whitespace-nowrap text-base ${
            activeTab === 'personal-logs'
              ? 'border-[var(--accent)] text-[var(--accent)]'
              : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          personal logs
        </button>
        <button
          onClick={() => setActiveTab('involvement')}
          className={`px-4 py-2 font-bold border-b-2 transition-colors whitespace-nowrap text-base ${
            activeTab === 'involvement'
              ? 'border-[var(--accent)] text-[var(--accent)]'
              : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          involvement
        </button>
        <button
          onClick={() => setActiveTab('interest')}
          className={`px-4 py-2 font-bold border-b-2 transition-colors whitespace-nowrap text-base ${
            activeTab === 'interest'
              ? 'border-[var(--accent)] text-[var(--accent)]'
              : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          interest
        </button>
        <button
          onClick={() => setActiveTab('immigration')}
          className={`px-4 py-2 font-bold border-b-2 transition-colors whitespace-nowrap text-base ${
            activeTab === 'immigration'
              ? 'border-[var(--accent)] text-[var(--accent)]'
              : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          immigration
        </button>
        <button
          onClick={() => setActiveTab('planning')}
          className={`px-4 py-2 font-bold border-b-2 transition-colors whitespace-nowrap text-base ${
            activeTab === 'planning'
              ? 'border-[var(--accent)] text-[var(--accent)]'
              : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          planning
        </button>
      </div>

      {/* Tab Content */}
      {renderTabContent()}

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={showEditProfile}
        user={user}
        onClose={() => setShowEditProfile(false)}
        onSave={handleSaveProfile}
      />
    </div>
  );
};