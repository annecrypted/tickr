import React, { useState } from 'react';
import { Plus, Search, Filter, Calendar, Lock, Unlock, Eye, EyeOff, Edit3, Trash2, X, Key, Shield, Heart, Star, Tag, BookOpen } from 'lucide-react';
import { JournalEntry, MoodEntry } from '../types';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday, subMonths, addMonths } from 'date-fns';

interface JournalViewProps {
  journalEntries: JournalEntry[];
  moodEntries: MoodEntry[];
  onAddJournalEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateJournalEntry: (entryId: string, updates: Partial<JournalEntry>) => void;
  onDeleteJournalEntry: (entryId: string) => void;
}

const moodEmojis = {
  1: '😢',
  2: '😕',
  3: '😐',
  4: '😊',
  5: '😄'
};

const journalPrompts = [
  "What are three things you're grateful for today?",
  "Describe a moment that made you smile recently.",
  "What challenge did you overcome this week?",
  "What's something new you learned today?",
  "How did you take care of yourself today?",
  "What's one thing you want to improve tomorrow?",
  "Describe your ideal day. What would it look like?",
  "What's a goal you're working towards right now?",
  "Who made a positive impact on your day?",
  "What's something you're looking forward to?"
];

export const JournalView: React.FC<JournalViewProps> = ({
  journalEntries,
  moodEntries,
  onAddJournalEntry,
  onUpdateJournalEntry,
  onDeleteJournalEntry
}) => {
  const [showAddEntry, setShowAddEntry] = useState(false);
  const [showEditEntry, setShowEditEntry] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMood, setFilterMood] = useState<number | null>(null);
  const [filterPrivacy, setFilterPrivacy] = useState<'all' | 'public' | 'private' | 'locked'>('all');
  const [showPrompts, setShowPrompts] = useState(false);
  const [unlockedEntries, setUnlockedEntries] = useState<Set<string>>(new Set());
  const [passwordAttempts, setPasswordAttempts] = useState<{ [key: string]: string }>({});

  const [newEntry, setNewEntry] = useState({
    title: '',
    content: '',
    mood: undefined as (1 | 2 | 3 | 4 | 5) | undefined,
    tags: [] as string[],
    isPrivate: true,
    isLocked: false,
    password: ''
  });

  const [editEntry, setEditEntry] = useState({
    title: '',
    content: '',
    mood: undefined as (1 | 2 | 3 | 4 | 5) | undefined,
    tags: [] as string[],
    isPrivate: true,
    isLocked: false,
    password: ''
  });

  // Get current month for calendar view
  const monthStart = startOfMonth(selectedDate);
  const monthEnd = endOfMonth(selectedDate);
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Filter entries based on search and filters
  const filteredEntries = journalEntries.filter(entry => {
    const matchesSearch = !searchQuery || 
      entry.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesMood = !filterMood || entry.mood === filterMood;

    const matchesPrivacy = filterPrivacy === 'all' || 
      (filterPrivacy === 'public' && !entry.isPrivate) ||
      (filterPrivacy === 'private' && entry.isPrivate && !entry.isLocked) ||
      (filterPrivacy === 'locked' && entry.isLocked);

    return matchesSearch && matchesMood && matchesPrivacy;
  });

  const getEntriesForDate = (date: Date) => {
    return journalEntries.filter(entry => isSameDay(entry.date, date));
  };

  const getMoodForDate = (date: Date) => {
    return moodEntries.find(entry => isSameDay(entry.date, date));
  };

  const handleAddEntry = () => {
    if (newEntry.content.trim()) {
      onAddJournalEntry({
        ...newEntry,
        date: selectedDate,
        userId: '1'
      });
      
      setNewEntry({
        title: '',
        content: '',
        mood: undefined,
        tags: [],
        isPrivate: true,
        isLocked: false,
        password: ''
      });
      setShowAddEntry(false);
    }
  };

  const handleEditEntry = (entry: JournalEntry) => {
    setEditEntry({
      title: entry.title || '',
      content: entry.content,
      mood: entry.mood,
      tags: entry.tags || [],
      isPrivate: entry.isPrivate,
      isLocked: entry.isLocked || false,
      password: entry.password || ''
    });
    setShowEditEntry(entry.id);
  };

  const handleUpdateEntry = () => {
    if (showEditEntry && editEntry.content.trim()) {
      onUpdateJournalEntry(showEditEntry, editEntry);
      setShowEditEntry(null);
    }
  };

  const handleDeleteEntry = (entryId: string) => {
    if (confirm('Are you sure you want to delete this journal entry? This action cannot be undone.')) {
      onDeleteJournalEntry(entryId);
      setUnlockedEntries(prev => {
        const newSet = new Set(prev);
        newSet.delete(entryId);
        return newSet;
      });
    }
  };

  const handleUnlockEntry = (entryId: string, password: string) => {
    const entry = journalEntries.find(e => e.id === entryId);
    if (entry && entry.password === password) {
      setUnlockedEntries(prev => new Set(prev).add(entryId));
      setPasswordAttempts(prev => ({ ...prev, [entryId]: '' }));
    } else {
      alert('Incorrect password. Please try again.');
    }
  };

  const handleLockEntry = (entryId: string) => {
    setUnlockedEntries(prev => {
      const newSet = new Set(prev);
      newSet.delete(entryId);
      return newSet;
    });
  };

  const addTag = (tag: string, isEdit = false) => {
    const trimmedTag = tag.trim().toLowerCase();
    if (trimmedTag) {
      if (isEdit) {
        if (!editEntry.tags.includes(trimmedTag)) {
          setEditEntry(prev => ({ ...prev, tags: [...prev.tags, trimmedTag] }));
        }
      } else {
        if (!newEntry.tags.includes(trimmedTag)) {
          setNewEntry(prev => ({ ...prev, tags: [...prev.tags, trimmedTag] }));
        }
      }
    }
  };

  const removeTag = (tagToRemove: string, isEdit = false) => {
    if (isEdit) {
      setEditEntry(prev => ({ ...prev, tags: prev.tags.filter(tag => tag !== tagToRemove) }));
    } else {
      setNewEntry(prev => ({ ...prev, tags: prev.tags.filter(tag => tag !== tagToRemove) }));
    }
  };

  const usePrompt = (prompt: string) => {
    setNewEntry(prev => ({ ...prev, content: prompt + '\n\n' }));
    setShowPrompts(false);
    setShowAddEntry(true);
  };

  const isEntryVisible = (entry: JournalEntry) => {
    if (!entry.isLocked) return true;
    return unlockedEntries.has(entry.id);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <BookOpen size={20} />
            journal
          </h3>
          <div className="text-sm text-[var(--text-secondary)]">
            {journalEntries.length} entries
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowPrompts(true)}
            className="neobrutalist-button px-3 py-2 rounded-lg text-sm flex items-center gap-2"
          >
            <Star size={16} />
            prompts
          </button>
          <button
            onClick={() => setShowAddEntry(true)}
            className="neobrutalist-button px-3 py-2 rounded-lg text-sm flex items-center gap-2"
          >
            <Plus size={16} />
            new entry
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="neobrutalist-card p-4 rounded-lg">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--text-secondary)]" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="search entries..."
              className="neobrutalist-input w-full pl-10 pr-4 py-2 rounded-lg"
            />
          </div>
          
          <div className="flex gap-2">
            <select
              value={filterMood || ''}
              onChange={(e) => setFilterMood(e.target.value ? parseInt(e.target.value) : null)}
              className="neobrutalist-input px-3 py-2 rounded-lg"
            >
              <option value="">all moods</option>
              <option value="1">😢 very sad</option>
              <option value="2">😕 sad</option>
              <option value="3">😐 neutral</option>
              <option value="4">😊 happy</option>
              <option value="5">😄 very happy</option>
            </select>
            
            <select
              value={filterPrivacy}
              onChange={(e) => setFilterPrivacy(e.target.value as any)}
              className="neobrutalist-input px-3 py-2 rounded-lg"
            >
              <option value="all">all entries</option>
              <option value="public">public only</option>
              <option value="private">private only</option>
              <option value="locked">locked only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Calendar View */}
      <div className="neobrutalist-card p-4 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setSelectedDate(subMonths(selectedDate, 1))}
            className="neobrutalist-button p-2 rounded-lg"
          >
            ←
          </button>
          <h4 className="font-semibold">
            {format(selectedDate, 'MMMM yyyy')}
          </h4>
          <button
            onClick={() => setSelectedDate(addMonths(selectedDate, 1))}
            className="neobrutalist-button p-2 rounded-lg"
          >
            →
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-sm font-medium text-[var(--text-secondary)] p-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {monthDays.map(day => {
            const dayEntries = getEntriesForDate(day);
            const dayMood = getMoodForDate(day);
            const hasEntries = dayEntries.length > 0;
            const hasLockedEntries = dayEntries.some(entry => entry.isLocked);
            
            return (
              <div
                key={day.toISOString()}
                className={`p-2 min-h-[60px] border border-[var(--border)] rounded cursor-pointer transition-colors ${
                  isToday(day) 
                    ? 'bg-[var(--accent)]/10 border-[var(--accent)]' 
                    : hasEntries 
                      ? 'bg-green-50 hover:bg-green-100' 
                      : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedDate(day)}
              >
                <div className="text-sm font-medium mb-1">
                  {format(day, 'd')}
                </div>
                
                {dayMood && (
                  <div className="text-lg mb-1">
                    {moodEmojis[dayMood.mood]}
                  </div>
                )}
                
                {hasEntries && (
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-xs text-[var(--text-secondary)]">
                      {dayEntries.length}
                    </span>
                    {hasLockedEntries && (
                      <Lock size={8} className="text-[var(--text-secondary)]" />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Journal Entries */}
      <div className="space-y-4">
        {filteredEntries.length === 0 ? (
          <div className="neobrutalist-card p-8 rounded-lg text-center">
            <BookOpen size={48} className="mx-auto text-[var(--text-secondary)] mb-4" />
            <h4 className="text-lg font-semibold mb-2">no entries found</h4>
            <p className="text-[var(--text-secondary)] mb-4">
              {searchQuery || filterMood || filterPrivacy !== 'all' 
                ? 'try adjusting your search or filters.'
                : 'start writing to capture your thoughts and experiences!'
              }
            </p>
            <button
              onClick={() => setShowAddEntry(true)}
              className="neobrutalist-button px-4 py-2 rounded-lg"
            >
              write your first entry
            </button>
          </div>
        ) : (
          filteredEntries
            .sort((a, b) => b.date.getTime() - a.date.getTime())
            .map(entry => (
              <div key={entry.id} className="neobrutalist-card p-4 rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold">
                        {entry.title || format(entry.date, 'EEEE, MMMM dd, yyyy')}
                      </h4>
                      
                      {/* Privacy indicators */}
                      <div className="flex items-center gap-1">
                        {entry.isLocked ? (
                          <div className="flex items-center gap-1">
                            <Lock size={14} className="text-red-500" />
                            <span className="text-xs text-red-500 font-medium">locked</span>
                          </div>
                        ) : entry.isPrivate ? (
                          <div className="flex items-center gap-1">
                            <EyeOff size={14} className="text-orange-500" />
                            <span className="text-xs text-orange-500 font-medium">private</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1">
                            <Eye size={14} className="text-green-500" />
                            <span className="text-xs text-green-500 font-medium">public</span>
                          </div>
                        )}
                      </div>
                      
                      {entry.mood && (
                        <span className="text-lg">{moodEmojis[entry.mood]}</span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)] mb-3">
                      <Calendar size={12} />
                      <span>{format(entry.date, 'MMM dd, yyyy')}</span>
                      <span>•</span>
                      <span>{format(entry.createdAt, 'h:mm a')}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {entry.isLocked && !isEntryVisible(entry) && (
                      <button
                        onClick={() => {
                          const password = prompt('Enter password to unlock this entry:');
                          if (password) {
                            handleUnlockEntry(entry.id, password);
                          }
                        }}
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                        title="Unlock entry"
                      >
                        <Key size={14} className="text-red-500" />
                      </button>
                    )}
                    
                    {entry.isLocked && isEntryVisible(entry) && (
                      <button
                        onClick={() => handleLockEntry(entry.id)}
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                        title="Lock entry"
                      >
                        <Unlock size={14} className="text-green-500" />
                      </button>
                    )}
                    
                    <button
                      onClick={() => handleEditEntry(entry)}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                      title="Edit entry"
                    >
                      <Edit3 size={14} />
                    </button>
                    
                    <button
                      onClick={() => handleDeleteEntry(entry.id)}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                      title="Delete entry"
                    >
                      <Trash2 size={14} className="text-red-500" />
                    </button>
                  </div>
                </div>

                {/* Entry Content */}
                {isEntryVisible(entry) ? (
                  <>
                    <div className="prose prose-sm max-w-none mb-3">
                      <p className="text-[var(--text-primary)] whitespace-pre-wrap leading-relaxed">
                        {entry.content}
                      </p>
                    </div>
                    
                    {/* Tags */}
                    {entry.tags && entry.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {entry.tags.map(tag => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-[var(--accent)]/10 text-[var(--accent)] rounded-full text-xs font-medium flex items-center gap-1"
                          >
                            <Tag size={8} />
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex items-center justify-center py-8 text-[var(--text-secondary)]">
                    <div className="text-center">
                      <Shield size={32} className="mx-auto mb-2 opacity-50" />
                      <p className="text-sm">this entry is locked</p>
                      <p className="text-xs">enter password to view content</p>
                    </div>
                  </div>
                )}
              </div>
            ))
        )}
      </div>

      {/* Writing Prompts Modal */}
      {showPrompts && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="neobrutalist-card p-4 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold flex items-center gap-2">
                <Star size={20} />
                writing prompts
              </h3>
              <button
                onClick={() => setShowPrompts(false)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-sm text-[var(--text-secondary)] mb-4">
              feeling stuck? try one of these prompts to get your thoughts flowing.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {journalPrompts.map((prompt, index) => (
                <div
                  key={index}
                  className="p-3 border-2 border-[var(--border)] rounded-lg hover:border-[var(--accent)] transition-colors cursor-pointer"
                  onClick={() => usePrompt(prompt)}
                >
                  <p className="text-sm">{prompt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Add Entry Modal */}
      {showAddEntry && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="neobrutalist-card p-4 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">new journal entry</h3>
              <button
                onClick={() => setShowAddEntry(false)}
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
                  value={newEntry.title}
                  onChange={(e) => setNewEntry(prev => ({ ...prev, title: e.target.value }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  placeholder="give your entry a title..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">content</label>
                <textarea
                  value={newEntry.content}
                  onChange={(e) => setNewEntry(prev => ({ ...prev, content: e.target.value }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg h-40 resize-none"
                  placeholder="what's on your mind today?"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">mood (optional)</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setNewEntry(prev => ({ ...prev, mood: undefined }))}
                    className={`px-3 py-2 rounded-lg border-2 transition-colors ${
                      newEntry.mood === undefined
                        ? 'border-[var(--accent)] bg-[var(--accent)]/10'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    none
                  </button>
                  {[1, 2, 3, 4, 5].map(value => (
                    <button
                      key={value}
                      onClick={() => setNewEntry(prev => ({ ...prev, mood: value as any }))}
                      className={`p-2 rounded-lg border-2 transition-colors ${
                        newEntry.mood === value
                          ? 'border-[var(--accent)] bg-[var(--accent)]/10'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-xl">{moodEmojis[value as keyof typeof moodEmojis]}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">tags</label>
                <div className="flex flex-wrap gap-1 mb-2">
                  {newEntry.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-[var(--accent)] text-white rounded-full text-xs cursor-pointer flex items-center gap-1"
                      onClick={() => removeTag(tag)}
                    >
                      {tag} ×
                    </span>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="add tags (press Enter)..."
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addTag(e.currentTarget.value);
                      e.currentTarget.value = '';
                    }
                  }}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isPrivate"
                    checked={newEntry.isPrivate}
                    onChange={(e) => setNewEntry(prev => ({ ...prev, isPrivate: e.target.checked }))}
                    className="w-4 h-4"
                  />
                  <label htmlFor="isPrivate" className="text-sm font-medium">
                    keep this entry private
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isLocked"
                    checked={newEntry.isLocked}
                    onChange={(e) => setNewEntry(prev => ({ ...prev, isLocked: e.target.checked }))}
                    className="w-4 h-4"
                  />
                  <label htmlFor="isLocked" className="text-sm font-medium flex items-center gap-1">
                    <Lock size={14} />
                    lock with password (extra security)
                  </label>
                </div>

                {newEntry.isLocked && (
                  <div>
                    <label className="block text-sm font-medium mb-2">password</label>
                    <input
                      type="password"
                      value={newEntry.password}
                      onChange={(e) => setNewEntry(prev => ({ ...prev, password: e.target.value }))}
                      className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                      placeholder="enter a password to protect this entry..."
                      required={newEntry.isLocked}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={handleAddEntry}
                className="neobrutalist-button flex-1 py-2 rounded-lg"
                disabled={!newEntry.content.trim() || (newEntry.isLocked && !newEntry.password.trim())}
              >
                save entry
              </button>
              <button
                onClick={() => setShowAddEntry(false)}
                className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
              >
                cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Entry Modal */}
      {showEditEntry && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="neobrutalist-card p-4 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">edit journal entry</h3>
              <button
                onClick={() => setShowEditEntry(null)}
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
                  value={editEntry.title}
                  onChange={(e) => setEditEntry(prev => ({ ...prev, title: e.target.value }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  placeholder="give your entry a title..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">content</label>
                <textarea
                  value={editEntry.content}
                  onChange={(e) => setEditEntry(prev => ({ ...prev, content: e.target.value }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg h-40 resize-none"
                  placeholder="what's on your mind today?"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">mood (optional)</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditEntry(prev => ({ ...prev, mood: undefined }))}
                    className={`px-3 py-2 rounded-lg border-2 transition-colors ${
                      editEntry.mood === undefined
                        ? 'border-[var(--accent)] bg-[var(--accent)]/10'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    none
                  </button>
                  {[1, 2, 3, 4, 5].map(value => (
                    <button
                      key={value}
                      onClick={() => setEditEntry(prev => ({ ...prev, mood: value as any }))}
                      className={`p-2 rounded-lg border-2 transition-colors ${
                        editEntry.mood === value
                          ? 'border-[var(--accent)] bg-[var(--accent)]/10'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-xl">{moodEmojis[value as keyof typeof moodEmojis]}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">tags</label>
                <div className="flex flex-wrap gap-1 mb-2">
                  {editEntry.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-[var(--accent)] text-white rounded-full text-xs cursor-pointer flex items-center gap-1"
                      onClick={() => removeTag(tag, true)}
                    >
                      {tag} ×
                    </span>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="add tags (press Enter)..."
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addTag(e.currentTarget.value, true);
                      e.currentTarget.value = '';
                    }
                  }}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="editIsPrivate"
                    checked={editEntry.isPrivate}
                    onChange={(e) => setEditEntry(prev => ({ ...prev, isPrivate: e.target.checked }))}
                    className="w-4 h-4"
                  />
                  <label htmlFor="editIsPrivate" className="text-sm font-medium">
                    keep this entry private
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="editIsLocked"
                    checked={editEntry.isLocked}
                    onChange={(e) => setEditEntry(prev => ({ ...prev, isLocked: e.target.checked }))}
                    className="w-4 h-4"
                  />
                  <label htmlFor="editIsLocked" className="text-sm font-medium flex items-center gap-1">
                    <Lock size={14} />
                    lock with password (extra security)
                  </label>
                </div>

                {editEntry.isLocked && (
                  <div>
                    <label className="block text-sm font-medium mb-2">password</label>
                    <input
                      type="password"
                      value={editEntry.password}
                      onChange={(e) => setEditEntry(prev => ({ ...prev, password: e.target.value }))}
                      className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                      placeholder="enter a password to protect this entry..."
                      required={editEntry.isLocked}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={handleUpdateEntry}
                className="neobrutalist-button flex-1 py-2 rounded-lg"
                disabled={!editEntry.content.trim() || (editEntry.isLocked && !editEntry.password.trim())}
              >
                save changes
              </button>
              <button
                onClick={() => setShowEditEntry(null)}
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