import React, { useState } from 'react';
import { Heart, MessageCircle, Clock, Search, ThumbsUp, ThumbsDown } from 'lucide-react';
import { TimelineItem, Task, User, TodoList } from '../types';
import { format } from 'date-fns';
import { trendingInterests } from '../data/mockData';

interface ExploreViewProps {
  timeline: TimelineItem[];
  tasks: Task[];
  users: User[];
  lists: TodoList[];
  currentUser: User;
  onLikeTask: (taskId: string) => void;
  onDislikeTask: (taskId: string) => void;
  onCommentTask: (taskId: string, comment: string) => void;
  onViewProfile: (userId: string) => void;
  onFollowUser: (userId: string) => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  timeline,
  tasks,
  users,
  lists,
  currentUser,
  onLikeTask,
  onDislikeTask,
  onCommentTask,
  onViewProfile,
  onFollowUser
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showComments, setShowComments] = useState<string | null>(null);
  const [newComment, setNewComment] = useState('');

  const getTimelineData = (item: TimelineItem) => {
    const task = tasks.find(t => t.id === item.taskId);
    const user = users.find(u => u.id === item.userId);
    const list = task ? lists.find(l => l.id === task.listId) : null;
    
    return { task, user, list };
  };

  const filteredUsers = users.filter(user => 
    user.id !== currentUser.id &&
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const followingUsers = users.filter(user => 
    currentUser.following.includes(user.id)
  );

  const suggestedUsers = users.filter(user => 
    user.id !== currentUser.id && 
    !currentUser.following.includes(user.id) &&
    user.interests.some(interest => currentUser.interests.includes(interest))
  );

  const handleComment = (taskId: string) => {
    if (newComment.trim()) {
      onCommentTask(taskId, newComment);
      setNewComment('');
      setShowComments(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">explore</h2>
        <div className="text-sm text-[var(--text-secondary)]">
          following {followingUsers.length} people
        </div>
      </div>

      <div className="neobrutalist-card p-4 rounded-lg">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--text-secondary)]" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="search users..."
            className="neobrutalist-input w-full pl-10 pr-4 py-3 rounded-lg"
          />
        </div>

        {searchQuery && (
          <div className="mt-4 space-y-2 max-h-60 overflow-y-auto">
            {filteredUsers.length > 0 ? (
              filteredUsers.map(user => (
                <div key={user.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <img
                    src={user.profileImage}
                    alt={user.username}
                    className="w-10 h-10 rounded-full border-2 border-[var(--text-primary)]"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold">{user.username}</h4>
                    <p className="text-sm text-[var(--text-secondary)] line-clamp-1">
                      {user.bio}
                    </p>
                  </div>
                  <button
                    onClick={() => onViewProfile(user.id)}
                    className="neobrutalist-button px-3 py-1 rounded text-sm"
                  >
                    view
                  </button>
                </div>
              ))
            ) : (
              <p className="text-[var(--text-secondary)] text-center py-4">
                no users found matching "{searchQuery}"
              </p>
            )}
          </div>
        )}
      </div>

      <div className="neobrutalist-card p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">trending interests</h3>
        <div className="flex flex-wrap gap-2">
          {trendingInterests.slice(0, 10).map(interest => (
            <span
              key={interest}
              className="px-3 py-1 bg-[var(--accent)]/10 text-[var(--accent)] rounded-full text-sm font-medium border-2 border-[var(--accent)]/20"
            >
              #{interest}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">recent activity</h3>
        
        {timeline.length === 0 ? (
          <div className="neobrutalist-card p-8 rounded-lg text-center">
            <p className="text-[var(--text-secondary)]">
              no recent activity from people you follow.
            </p>
            <p className="text-sm text-[var(--text-secondary)] mt-2">
              follow some users to see their completed tasks here!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {timeline.map(item => {
              const { task, user, list } = getTimelineData(item);
              
              if (!task || !user || !list) return null;
              
              const hasLiked = task.likes.includes(currentUser.id);
              const hasDisliked = task.dislikes.includes(currentUser.id);
              
              return (
                <div key={item.id} className="neobrutalist-card p-4 rounded-lg">
                  <div className="flex items-start gap-3">
                    <img
                      src={user.profileImage}
                      alt={user.username}
                      className="w-10 h-10 rounded-full border-2 border-[var(--text-primary)]"
                    />
                    
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                        <span className="font-semibold">{user.username}</span>
                        <span className="text-[var(--text-secondary)] text-sm">
                          completed the following task:
                        </span>
                        <div className="flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                          <Clock size={12} />
                          {format(item.createdAt, 'MMM dd, HH:mm')}
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 p-3 rounded-lg border-l-4 mb-3" style={{ borderLeftColor: list.color }}>
                        <div className="flex items-center gap-2 mb-1">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: list.color }}
                          />
                          <span className="text-sm font-medium text-[var(--text-secondary)]">
                            {list.title}
                          </span>
                        </div>
                        <div className="font-medium line-through opacity-60">
                          {task.title}
                        </div>
                        {task.description && (
                          <p className="text-sm text-[var(--text-secondary)] mt-1">
                            {task.description}
                          </p>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => onLikeTask(task.id)}
                          className={`flex items-center gap-1 p-2 rounded-lg transition-colors ${
                            hasLiked 
                              ? 'bg-green-100 text-green-600' 
                              : 'hover:bg-gray-100 text-[var(--text-secondary)]'
                          }`}
                        >
                          <ThumbsUp size={16} />
                          <span className="text-sm">{task.likes.length}</span>
                        </button>
                        
                        <button
                          onClick={() => onDislikeTask(task.id)}
                          className={`flex items-center gap-1 p-2 rounded-lg transition-colors ${
                            hasDisliked 
                              ? 'bg-red-100 text-red-600' 
                              : 'hover:bg-gray-100 text-[var(--text-secondary)]'
                          }`}
                        >
                          <ThumbsDown size={16} />
                          <span className="text-sm">{task.dislikes.length}</span>
                        </button>

                        <button
                          onClick={() => setShowComments(showComments === task.id ? null : task.id)}
                          className="flex items-center gap-1 p-2 rounded-lg hover:bg-gray-100 text-[var(--text-secondary)] transition-colors"
                        >
                          <MessageCircle size={16} />
                          <span className="text-sm">{task.comments.length}</span>
                        </button>
                      </div>

                      {showComments === task.id && (
                        <div className="mt-3 pt-3 border-t border-[var(--border)]">
                          <div className="space-y-2 mb-3">
                            {task.comments.map(comment => (
                              <div key={comment.id} className="text-sm">
                                <span className="font-medium">{user.username}</span>
                                <span className="text-[var(--text-secondary)] ml-2">{comment.content}</span>
                              </div>
                            ))}
                          </div>
                          
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={newComment}
                              onChange={(e) => setNewComment(e.target.value)}
                              placeholder="add a comment..."
                              className="neobrutalist-input flex-1 px-3 py-2 rounded-lg text-sm"
                              onKeyPress={(e) => e.key === 'Enter' && handleComment(task.id)}
                            />
                            <button
                              onClick={() => handleComment(task.id)}
                              className="neobrutalist-button px-4 py-2 rounded-lg text-sm"
                            >
                              post
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">people you might like</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {suggestedUsers.slice(0, 4).map(user => (
            <div key={user.id} className="neobrutalist-card p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <img
                  src={user.profileImage}
                  alt={user.username}
                  className="w-12 h-12 rounded-full border-2 border-[var(--text-primary)]"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold truncate">{user.username}</h4>
                  <p className="text-sm text-[var(--text-secondary)] line-clamp-2 mb-2">
                    {user.bio}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {user.interests.slice(0, 3).map(interest => (
                      <span
                        key={interest}
                        className="px-2 py-1 bg-[var(--accent)]/10 text-[var(--accent)] rounded text-xs"
                      >
                        #{interest}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] mb-3">
                    {user.followers.length} followers
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => onFollowUser(user.id)}
                      className="neobrutalist-button px-3 py-1 rounded text-sm flex-1"
                    >
                      follow
                    </button>
                    <button
                      onClick={() => onViewProfile(user.id)}
                      className="px-3 py-1 border-2 border-[var(--text-primary)] rounded text-sm hover:bg-gray-100 transition-colors"
                    >
                      view
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};