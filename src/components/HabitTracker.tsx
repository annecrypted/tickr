import React, { useState } from 'react';
import { Plus, Target, TrendingUp, Calendar, Clock, CheckCircle, X, Edit3, Trash2, BarChart3, Zap, Award, Flame, Star, Heart, Brain, Dumbbell, Book, Users, Palette, ArrowLeft } from 'lucide-react';
import { Habit, HabitEntry, HabitTemplate, HabitStats, MoodEntry, JournalEntry, HabitType, HabitCategory, HabitFrequency } from '../types';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isToday, subDays, addDays } from 'date-fns';
import { JournalView } from './JournalView';

interface HabitTrackerProps {
  habits: Habit[];
  habitEntries: HabitEntry[];
  moodEntries: MoodEntry[];
  journalEntries: JournalEntry[];
  onAddHabit: (habit: Omit<Habit, 'id' | 'streak' | 'longestStreak' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateHabit: (habitId: string, updates: Partial<Habit>) => void;
  onDeleteHabit: (habitId: string) => void;
  onAddHabitEntry: (entry: Omit<HabitEntry, 'id' | 'createdAt'>) => void;
  onUpdateHabitEntry: (entryId: string, updates: Partial<HabitEntry>) => void;
  onAddMoodEntry: (entry: Omit<MoodEntry, 'id' | 'createdAt'>) => void;
  onAddJournalEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateJournalEntry: (entryId: string, updates: Partial<JournalEntry>) => void;
  onDeleteJournalEntry: (entryId: string) => void;
}

const habitTemplates: HabitTemplate[] = [
  {
    id: '1',
    name: 'drink water',
    description: 'stay hydrated throughout the day',
    category: 'health',
    type: 'numeric',
    targetValue: 8,
    targetUnit: 'glasses',
    frequency: 'daily',
    color: '#3B82F6',
    icon: '💧',
    isPopular: true
  },
  {
    id: '2',
    name: 'exercise',
    description: 'daily physical activity',
    category: 'fitness',
    type: 'duration',
    targetValue: 30,
    targetUnit: 'minutes',
    frequency: 'daily',
    color: '#EF4444',
    icon: '🏃‍♀️',
    isPopular: true
  },
  {
    id: '3',
    name: 'read',
    description: 'daily reading habit',
    category: 'learning',
    type: 'duration',
    targetValue: 30,
    targetUnit: 'minutes',
    frequency: 'daily',
    color: '#10B981',
    icon: '📚',
    isPopular: true
  },
  {
    id: '4',
    name: 'meditate',
    description: 'mindfulness practice',
    category: 'mindfulness',
    type: 'duration',
    targetValue: 10,
    targetUnit: 'minutes',
    frequency: 'daily',
    color: '#8B5CF6',
    icon: '🧘‍♀️',
    isPopular: true
  },
  {
    id: '5',
    name: 'sleep 8 hours',
    description: 'get adequate sleep',
    category: 'health',
    type: 'boolean',
    frequency: 'daily',
    color: '#6366F1',
    icon: '😴',
    isPopular: true
  },
  {
    id: '6',
    name: 'practice gratitude',
    description: 'write down 3 things you\'re grateful for',
    category: 'mindfulness',
    type: 'boolean',
    frequency: 'daily',
    color: '#F59E0B',
    icon: '🙏',
    isPopular: false
  },
  {
    id: '7',
    name: 'learn new skill',
    description: 'spend time learning something new',
    category: 'learning',
    type: 'duration',
    targetValue: 60,
    targetUnit: 'minutes',
    frequency: 'daily',
    color: '#06B6D4',
    icon: '🎯',
    isPopular: false
  },
  {
    id: '8',
    name: 'social connection',
    description: 'meaningful interaction with friends/family',
    category: 'social',
    type: 'boolean',
    frequency: 'daily',
    color: '#EC4899',
    icon: '👥',
    isPopular: false
  }
];

const categoryIcons = {
  health: <Heart size={16} />,
  productivity: <Target size={16} />,
  learning: <Book size={16} />,
  fitness: <Dumbbell size={16} />,
  mindfulness: <Brain size={16} />,
  social: <Users size={16} />,
  creative: <Palette size={16} />,
  other: <Star size={16} />
};

const moodEmojis = {
  1: '😢',
  2: '😕',
  3: '😐',
  4: '😊',
  5: '😄'
};

export const HabitTracker: React.FC<HabitTrackerProps> = ({
  habits,
  habitEntries,
  moodEntries,
  journalEntries,
  onAddHabit,
  onUpdateHabit,
  onDeleteHabit,
  onAddHabitEntry,
  onUpdateHabitEntry,
  onAddMoodEntry,
  onAddJournalEntry,
  onUpdateJournalEntry,
  onDeleteJournalEntry
}) => {
  const [activeView, setActiveView] = useState<'overview' | 'habits' | 'mood' | 'journal'>('overview');
  const [showAddHabit, setShowAddHabit] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showMoodEntry, setShowMoodEntry] = useState(false);
  const [showJournalEntry, setShowJournalEntry] = useState(false);
  const [editingHabit, setEditingHabit] = useState<string | null>(null);

  const [newHabit, setNewHabit] = useState({
    name: '',
    description: '',
    category: 'health' as HabitCategory,
    type: 'boolean' as HabitType,
    targetValue: 1,
    targetUnit: '',
    frequency: 'daily' as HabitFrequency,
    reminderTime: '',
    color: '#3B82F6',
    icon: '✅'
  });

  const [newMoodEntry, setNewMoodEntry] = useState({
    mood: 3 as 1 | 2 | 3 | 4 | 5,
    energy: 3 as 1 | 2 | 3 | 4 | 5,
    stress: 3 as 1 | 2 | 3 | 4 | 5,
    notes: '',
    tags: [] as string[]
  });

  const [newJournalEntry, setNewJournalEntry] = useState({
    title: '',
    content: '',
    mood: undefined as (1 | 2 | 3 | 4 | 5) | undefined,
    tags: [] as string[],
    isPrivate: true
  });

  // Get current week for habit tracking
  const weekStart = startOfWeek(selectedDate, { weekStartsOn: 1 }); // Monday start
  const weekEnd = endOfWeek(selectedDate, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  // Calculate habit statistics
  const getHabitStats = (habit: Habit): HabitStats => {
    const entries = habitEntries.filter(entry => entry.habitId === habit.id);
    const last30Days = eachDayOfInterval({ 
      start: subDays(new Date(), 29), 
      end: new Date() 
    });
    
    const completedDays = last30Days.filter(day => 
      entries.some(entry => isSameDay(entry.date, day) && entry.completed)
    ).length;

    return {
      habitId: habit.id,
      totalEntries: entries.length,
      completionRate: last30Days.length > 0 ? (completedDays / last30Days.length) * 100 : 0,
      currentStreak: habit.streak,
      longestStreak: habit.longestStreak,
      averageValue: entries.length > 0 ? entries.reduce((sum, entry) => sum + (entry.value || 0), 0) / entries.length : 0,
      weeklyProgress: weekDays.map(day => 
        entries.some(entry => isSameDay(entry.date, day) && entry.completed) ? 1 : 0
      ),
      monthlyProgress: last30Days.map(day => 
        entries.some(entry => isSameDay(entry.date, day) && entry.completed) ? 1 : 0
      ),
      lastCompleted: entries
        .filter(entry => entry.completed)
        .sort((a, b) => b.date.getTime() - a.date.getTime())[0]?.date
    };
  };

  const getHabitEntryForDate = (habitId: string, date: Date) => {
    return habitEntries.find(entry => 
      entry.habitId === habitId && isSameDay(entry.date, date)
    );
  };

  const toggleHabitCompletion = (habitId: string, date: Date) => {
    const existingEntry = getHabitEntryForDate(habitId, date);
    
    if (existingEntry) {
      onUpdateHabitEntry(existingEntry.id, {
        completed: !existingEntry.completed
      });
    } else {
      onAddHabitEntry({
        habitId,
        date,
        completed: true,
        userId: '1' // Current user
      });
    }
  };

  const updateHabitValue = (habitId: string, date: Date, value: number) => {
    const existingEntry = getHabitEntryForDate(habitId, date);
    
    if (existingEntry) {
      onUpdateHabitEntry(existingEntry.id, { value, completed: value > 0 });
    } else {
      onAddHabitEntry({
        habitId,
        date,
        completed: value > 0,
        value,
        userId: '1'
      });
    }
  };

  const handleAddHabit = () => {
    if (newHabit.name.trim()) {
      onAddHabit({
        ...newHabit,
        isActive: true,
        userId: '1'
      });
      
      setNewHabit({
        name: '',
        description: '',
        category: 'health',
        type: 'boolean',
        targetValue: 1,
        targetUnit: '',
        frequency: 'daily',
        reminderTime: '',
        color: '#3B82F6',
        icon: '✅'
      });
      setShowAddHabit(false);
    }
  };

  const handleAddFromTemplate = (template: HabitTemplate) => {
    onAddHabit({
      name: template.name,
      description: template.description,
      category: template.category,
      type: template.type,
      targetValue: template.targetValue,
      targetUnit: template.targetUnit,
      frequency: template.frequency,
      color: template.color,
      icon: template.icon,
      isActive: true,
      userId: '1'
    });
    setShowTemplates(false);
  };

  const handleAddMoodEntry = () => {
    onAddMoodEntry({
      ...newMoodEntry,
      date: selectedDate,
      userId: '1'
    });
    
    setNewMoodEntry({
      mood: 3,
      energy: 3,
      stress: 3,
      notes: '',
      tags: []
    });
    setShowMoodEntry(false);
  };

  const handleAddJournalEntry = () => {
    if (newJournalEntry.content.trim()) {
      onAddJournalEntry({
        ...newJournalEntry,
        date: selectedDate,
        userId: '1'
      });
      
      setNewJournalEntry({
        title: '',
        content: '',
        mood: undefined,
        tags: [],
        isPrivate: true
      });
      setShowJournalEntry(false);
    }
  };

  const getTodaysMood = () => {
    return moodEntries.find(entry => isSameDay(entry.date, new Date()));
  };

  const getRecentJournalEntries = () => {
    return journalEntries
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .slice(0, 3);
  };

  const colorOptions = [
    '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', 
    '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1'
  ];

  // Journal View
  if (activeView === 'journal') {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setActiveView('overview')}
            className="text-sm text-[var(--accent)] hover:underline flex items-center gap-1"
          >
            <ArrowLeft size={16} />
            back to overview
          </button>
        </div>
        
        <JournalView
          journalEntries={journalEntries}
          moodEntries={moodEntries}
          onAddJournalEntry={onAddJournalEntry}
          onUpdateJournalEntry={onUpdateJournalEntry}
          onDeleteJournalEntry={onDeleteJournalEntry}
        />
      </div>
    );
  }

  // Overview View
  if (activeView === 'overview') {
    const todaysMood = getTodaysMood();
    const recentJournals = getRecentJournalEntries();
    const activeHabits = habits.filter(h => h.isActive);
    const todaysCompletions = activeHabits.filter(habit => {
      const entry = getHabitEntryForDate(habit.id, new Date());
      return entry?.completed;
    }).length;

    return (
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">personal logs</h3>
          <div className="flex gap-2">
            <button
              onClick={() => setShowMoodEntry(true)}
              className="neobrutalist-button px-3 py-2 rounded-lg text-sm"
            >
              log mood
            </button>
            <button
              onClick={() => setShowJournalEntry(true)}
              className="neobrutalist-button px-3 py-2 rounded-lg text-sm"
            >
              new entry
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="neobrutalist-card p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle size={20} className="text-green-600" />
              </div>
              <div>
                <p className="text-sm text-[var(--text-secondary)]">today's habits</p>
                <p className="text-xl font-bold">{todaysCompletions}/{activeHabits.length}</p>
              </div>
            </div>
          </div>

          <div className="neobrutalist-card p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Flame size={20} className="text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-[var(--text-secondary)]">longest streak</p>
                <p className="text-xl font-bold">
                  {Math.max(...habits.map(h => h.longestStreak), 0)} days
                </p>
              </div>
            </div>
          </div>

          <div className="neobrutalist-card p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Heart size={20} className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-[var(--text-secondary)]">today's mood</p>
                <p className="text-xl font-bold">
                  {todaysMood ? moodEmojis[todaysMood.mood] : '—'}
                </p>
              </div>
            </div>
          </div>

          <div className="neobrutalist-card p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Book size={20} className="text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-[var(--text-secondary)]">journal entries</p>
                <p className="text-xl font-bold">{journalEntries.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div 
            className="neobrutalist-card p-6 rounded-lg cursor-pointer hover:transform hover:translate-x-1 hover:translate-y-1 transition-transform"
            onClick={() => setActiveView('habits')}
          >
            <div className="flex items-center gap-3 mb-3">
              <Target size={24} className="text-[var(--accent)]" />
              <h4 className="font-semibold text-lg">habit tracker</h4>
            </div>
            <p className="text-[var(--text-secondary)] text-sm mb-3">
              track daily habits and build positive routines
            </p>
            <div className="text-sm">
              <span className="font-medium">{activeHabits.length}</span> active habits
            </div>
          </div>

          <div 
            className="neobrutalist-card p-6 rounded-lg cursor-pointer hover:transform hover:translate-x-1 hover:translate-y-1 transition-transform"
            onClick={() => setActiveView('journal')}
          >
            <div className="flex items-center gap-3 mb-3">
              <Book size={24} className="text-[var(--accent)]" />
              <h4 className="font-semibold text-lg">journal</h4>
            </div>
            <p className="text-[var(--text-secondary)] text-sm mb-3">
              capture thoughts, experiences, and reflections
            </p>
            <div className="text-sm">
              <span className="font-medium">{journalEntries.length}</span> total entries
            </div>
          </div>

          <div 
            className="neobrutalist-card p-6 rounded-lg cursor-pointer hover:transform hover:translate-x-1 hover:translate-y-1 transition-transform"
            onClick={() => setActiveView('mood')}
          >
            <div className="flex items-center gap-3 mb-3">
              <Heart size={24} className="text-[var(--accent)]" />
              <h4 className="font-semibold text-lg">mood tracking</h4>
            </div>
            <p className="text-[var(--text-secondary)] text-sm mb-3">
              monitor emotional well-being and patterns
            </p>
            <div className="text-sm">
              <span className="font-medium">{moodEntries.length}</span> mood logs
            </div>
          </div>
        </div>

        {/* Today's Habits Quick View */}
        <div className="neobrutalist-card p-4 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold">today's habits</h4>
            <button
              onClick={() => setActiveView('habits')}
              className="text-sm text-[var(--accent)] hover:underline"
            >
              view all
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {activeHabits.slice(0, 6).map(habit => {
              const entry = getHabitEntryForDate(habit.id, new Date());
              const isCompleted = entry?.completed || false;
              
              return (
                <div
                  key={habit.id}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    isCompleted 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => toggleHabitCompletion(habit.id, new Date())}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-lg">{habit.icon}</div>
                    <div className="flex-1">
                      <p className={`font-medium text-sm ${isCompleted ? 'line-through' : ''}`}>
                        {habit.name}
                      </p>
                      {habit.type !== 'boolean' && (
                        <p className="text-xs text-[var(--text-secondary)]">
                          {entry?.value || 0}/{habit.targetValue} {habit.targetUnit}
                        </p>
                      )}
                    </div>
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                      isCompleted 
                        ? 'bg-green-500 border-green-500 text-white' 
                        : 'border-gray-300'
                    }`}>
                      {isCompleted && '✓'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Journal Entries */}
        <div className="neobrutalist-card p-4 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold">recent journal entries</h4>
            <button
              onClick={() => setActiveView('journal')}
              className="text-sm text-[var(--accent)] hover:underline"
            >
              view all
            </button>
          </div>
          
          {recentJournals.length === 0 ? (
            <p className="text-[var(--text-secondary)] text-center py-4 text-sm">
              no journal entries yet. start writing to track your thoughts and progress!
            </p>
          ) : (
            <div className="space-y-3">
              {recentJournals.map(entry => (
                <div key={entry.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-medium text-sm">
                      {entry.title || format(entry.date, 'MMMM dd, yyyy')}
                    </h5>
                    <div className="flex items-center gap-2">
                      {entry.mood && (
                        <span className="text-lg">{moodEmojis[entry.mood]}</span>
                      )}
                      <span className="text-xs text-[var(--text-secondary)]">
                        {format(entry.date, 'MMM dd')}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] line-clamp-2">
                    {entry.content}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Mood Entry Modal */}
        {showMoodEntry && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="neobrutalist-card p-4 rounded-lg max-w-md w-full">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">log today's mood</h3>
                <button
                  onClick={() => setShowMoodEntry(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">mood</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(value => (
                      <button
                        key={value}
                        onClick={() => setNewMoodEntry(prev => ({ ...prev, mood: value as any }))}
                        className={`p-3 rounded-lg border-2 transition-colors ${
                          newMoodEntry.mood === value
                            ? 'border-[var(--accent)] bg-[var(--accent)]/10'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="text-2xl">{moodEmojis[value as keyof typeof moodEmojis]}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">energy level</label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={newMoodEntry.energy}
                    onChange={(e) => setNewMoodEntry(prev => ({ ...prev, energy: parseInt(e.target.value) as any }))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-[var(--text-secondary)] mt-1">
                    <span>low</span>
                    <span>high</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">stress level</label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={newMoodEntry.stress}
                    onChange={(e) => setNewMoodEntry(prev => ({ ...prev, stress: parseInt(e.target.value) as any }))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-[var(--text-secondary)] mt-1">
                    <span>low</span>
                    <span>high</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">notes (optional)</label>
                  <textarea
                    value={newMoodEntry.notes}
                    onChange={(e) => setNewMoodEntry(prev => ({ ...prev, notes: e.target.value }))}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg h-20 resize-none"
                    placeholder="how are you feeling today?"
                  />
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={handleAddMoodEntry}
                  className="neobrutalist-button flex-1 py-2 rounded-lg"
                >
                  save mood
                </button>
                <button
                  onClick={() => setShowMoodEntry(false)}
                  className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
                >
                  cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Journal Entry Modal */}
        {showJournalEntry && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="neobrutalist-card p-4 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">new journal entry</h3>
                <button
                  onClick={() => setShowJournalEntry(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">title (optional)</label>
                  <input
                    type="text"
                    value={newJournalEntry.title}
                    onChange={(e) => setNewJournalEntry(prev => ({ ...prev, title: e.target.value }))}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                    placeholder="give your entry a title..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">content</label>
                  <textarea
                    value={newJournalEntry.content}
                    onChange={(e) => setNewJournalEntry(prev => ({ ...prev, content: e.target.value }))}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg h-40 resize-none"
                    placeholder="what's on your mind today?"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">mood (optional)</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setNewJournalEntry(prev => ({ ...prev, mood: undefined }))}
                      className={`px-3 py-2 rounded-lg border-2 transition-colors ${
                        newJournalEntry.mood === undefined
                          ? 'border-[var(--accent)] bg-[var(--accent)]/10'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      none
                    </button>
                    {[1, 2, 3, 4, 5].map(value => (
                      <button
                        key={value}
                        onClick={() => setNewJournalEntry(prev => ({ ...prev, mood: value as any }))}
                        className={`p-2 rounded-lg border-2 transition-colors ${
                          newJournalEntry.mood === value
                            ? 'border-[var(--accent)] bg-[var(--accent)]/10'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="text-xl">{moodEmojis[value as keyof typeof moodEmojis]}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isPrivate"
                    checked={newJournalEntry.isPrivate}
                    onChange={(e) => setNewJournalEntry(prev => ({ ...prev, isPrivate: e.target.checked }))}
                    className="w-4 h-4"
                  />
                  <label htmlFor="isPrivate" className="text-sm font-medium">
                    keep this entry private
                  </label>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={handleAddJournalEntry}
                  className="neobrutalist-button flex-1 py-2 rounded-lg"
                  disabled={!newJournalEntry.content.trim()}
                >
                  save entry
                </button>
                <button
                  onClick={() => setShowJournalEntry(false)}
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
  }

  // Habits View
  if (activeView === 'habits') {
    return (
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveView('overview')}
              className="text-sm text-[var(--accent)] hover:underline flex items-center gap-1"
            >
              <ArrowLeft size={16} />
              back to overview
            </button>
            <h3 className="text-lg font-bold">habit tracker</h3>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowTemplates(true)}
              className="neobrutalist-button px-3 py-2 rounded-lg text-sm"
            >
              browse templates
            </button>
            <button
              onClick={() => setShowAddHabit(true)}
              className="neobrutalist-button px-3 py-2 rounded-lg text-sm flex items-center gap-2"
            >
              <Plus size={16} />
              add habit
            </button>
          </div>
        </div>

        {/* Week Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSelectedDate(subDays(selectedDate, 7))}
            className="neobrutalist-button p-2 rounded-lg"
          >
            ←
          </button>
          <h4 className="font-semibold">
            {format(weekStart, 'MMM dd')} - {format(weekEnd, 'MMM dd, yyyy')}
          </h4>
          <button
            onClick={() => setSelectedDate(addDays(selectedDate, 7))}
            className="neobrutalist-button p-2 rounded-lg"
          >
            →
          </button>
        </div>

        {/* Habits Grid */}
        <div className="neobrutalist-card p-4 rounded-lg overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Header Row */}
            <div className="grid grid-cols-8 gap-2 mb-4">
              <div className="font-semibold text-sm">habit</div>
              {weekDays.map(day => (
                <div key={day.toISOString()} className={`text-center font-semibold text-sm ${
                  isToday(day) ? 'text-[var(--accent)]' : ''
                }`}>
                  <div>{format(day, 'EEE')}</div>
                  <div className="text-xs">{format(day, 'd')}</div>
                </div>
              ))}
            </div>

            {/* Habit Rows */}
            {habits.filter(h => h.isActive).map(habit => (
              <div key={habit.id} className="grid grid-cols-8 gap-2 mb-3 p-2 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{habit.icon}</span>
                  <div>
                    <p className="font-medium text-sm">{habit.name}</p>
                    {habit.type !== 'boolean' && (
                      <p className="text-xs text-[var(--text-secondary)]">
                        {habit.targetValue} {habit.targetUnit}
                      </p>
                    )}
                  </div>
                </div>
                
                {weekDays.map(day => {
                  const entry = getHabitEntryForDate(habit.id, day);
                  const isCompleted = entry?.completed || false;
                  
                  return (
                    <div key={day.toISOString()} className="flex justify-center">
                      {habit.type === 'boolean' ? (
                        <button
                          onClick={() => toggleHabitCompletion(habit.id, day)}
                          className={`w-8 h-8 rounded border-2 flex items-center justify-center transition-colors ${
                            isCompleted
                              ? 'bg-green-500 border-green-500 text-white'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          {isCompleted && '✓'}
                        </button>
                      ) : (
                        <input
                          type="number"
                          min="0"
                          max={habit.targetValue ? habit.targetValue * 2 : 100}
                          value={entry?.value || 0}
                          onChange={(e) => updateHabitValue(habit.id, day, parseInt(e.target.value) || 0)}
                          className="w-12 h-8 text-center text-xs border rounded"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Habit Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {habits.filter(h => h.isActive).map(habit => {
            const stats = getHabitStats(habit);
            
            return (
              <div key={habit.id} className="neobrutalist-card p-4 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{habit.icon}</span>
                    <h4 className="font-semibold text-sm">{habit.name}</h4>
                  </div>
                  <button
                    onClick={() => setEditingHabit(habit.id)}
                    className="p-1 hover:bg-gray-100 rounded"
                  >
                    <Edit3 size={12} />
                  </button>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>completion rate</span>
                    <span className="font-medium">{stats.completionRate.toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>current streak</span>
                    <span className="font-medium">{stats.currentStreak} days</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>longest streak</span>
                    <span className="font-medium">{stats.longestStreak} days</span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mt-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all duration-300"
                        style={{
                          backgroundColor: habit.color,
                          width: `${stats.completionRate}%`
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add Habit Modal */}
        {showAddHabit && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="neobrutalist-card p-4 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">create new habit</h3>
                <button
                  onClick={() => setShowAddHabit(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">habit name</label>
                  <input
                    type="text"
                    value={newHabit.name}
                    onChange={(e) => setNewHabit(prev => ({ ...prev, name: e.target.value }))}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                    placeholder="e.g., drink water, exercise, read..."
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">description</label>
                  <textarea
                    value={newHabit.description}
                    onChange={(e) => setNewHabit(prev => ({ ...prev, description: e.target.value }))}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg h-20 resize-none"
                    placeholder="describe your habit..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">category</label>
                  <select
                    value={newHabit.category}
                    onChange={(e) => setNewHabit(prev => ({ ...prev, category: e.target.value as HabitCategory }))}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  >
                    <option value="health">health</option>
                    <option value="fitness">fitness</option>
                    <option value="productivity">productivity</option>
                    <option value="learning">learning</option>
                    <option value="mindfulness">mindfulness</option>
                    <option value="social">social</option>
                    <option value="creative">creative</option>
                    <option value="other">other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">tracking type</label>
                  <select
                    value={newHabit.type}
                    onChange={(e) => setNewHabit(prev => ({ ...prev, type: e.target.value as HabitType }))}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  >
                    <option value="boolean">yes/no (did it or didn't)</option>
                    <option value="numeric">number (count something)</option>
                    <option value="duration">time (track duration)</option>
                  </select>
                </div>

                {newHabit.type !== 'boolean' && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium mb-2">target</label>
                      <input
                        type="number"
                        min="1"
                        value={newHabit.targetValue}
                        onChange={(e) => setNewHabit(prev => ({ ...prev, targetValue: parseInt(e.target.value) || 1 }))}
                        className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">unit</label>
                      <input
                        type="text"
                        value={newHabit.targetUnit}
                        onChange={(e) => setNewHabit(prev => ({ ...prev, targetUnit: e.target.value }))}
                        className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                        placeholder="minutes, pages, glasses..."
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-2">color</label>
                  <div className="flex gap-2 flex-wrap">
                    {colorOptions.map(color => (
                      <button
                        key={color}
                        onClick={() => setNewHabit(prev => ({ ...prev, color }))}
                        className={`w-8 h-8 rounded border-2 ${
                          newHabit.color === color ? 'border-[var(--text-primary)]' : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">icon</label>
                  <input
                    type="text"
                    value={newHabit.icon}
                    onChange={(e) => setNewHabit(prev => ({ ...prev, icon: e.target.value }))}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                    placeholder="choose an emoji..."
                  />
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={handleAddHabit}
                  className="neobrutalist-button flex-1 py-2 rounded-lg"
                  disabled={!newHabit.name.trim()}
                >
                  create habit
                </button>
                <button
                  onClick={() => setShowAddHabit(false)}
                  className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
                >
                  cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Templates Modal */}
        {showTemplates && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="neobrutalist-card p-4 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">habit templates</h3>
                <button
                  onClick={() => setShowTemplates(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {habitTemplates.map(template => (
                  <div key={template.id} className="neobrutalist-card p-4 rounded-lg">
                    <div className="flex items-start gap-3 mb-3">
                      <span className="text-2xl">{template.icon}</span>
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm">{template.name}</h4>
                        <p className="text-xs text-[var(--text-secondary)] mb-2">
                          {template.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-1 bg-gray-100 rounded text-xs">
                            {template.category}
                          </span>
                          {template.isPopular && (
                            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">
                              popular
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleAddFromTemplate(template)}
                      className="neobrutalist-button w-full py-2 rounded-lg text-sm"
                    >
                      add this habit
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Return placeholder for other views
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setActiveView('overview')}
          className="text-sm text-[var(--accent)] hover:underline flex items-center gap-1"
        >
          <ArrowLeft size={16} />
          back to overview
        </button>
        <h3 className="text-lg font-bold">{activeView}</h3>
      </div>
      
      <div className="neobrutalist-card p-8 rounded-lg text-center">
        <h4 className="text-lg font-semibold mb-2">{activeView} coming soon</h4>
        <p className="text-[var(--text-secondary)]">
          this feature is under development and will be available soon.
        </p>
      </div>
    </div>
  );
};