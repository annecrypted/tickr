import React, { useState } from 'react';
import { Check, ThumbsUp, ThumbsDown, MessageCircle, Calendar, MoreHorizontal } from 'lucide-react';
import { Task, User } from '../types';
import { format } from 'date-fns';

interface TaskCardProps {
  task: Task;
  user: User;
  subtasks?: Task[];
  onToggleComplete: (taskId: string) => void;
  onLike: (taskId: string) => void;
  onDislike: (taskId: string) => void;
  onComment: (taskId: string, comment: string) => void;
  currentUserId: string;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  user,
  subtasks = [],
  onToggleComplete,
  onLike,
  onDislike,
  onComment,
  currentUserId
}) => {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');

  const handleComment = () => {
    if (newComment.trim()) {
      onComment(task.id, newComment);
      setNewComment('');
    }
  };

  const hasLiked = task.likes.includes(currentUserId);
  const hasDisliked = task.dislikes.includes(currentUserId);

  return (
    <div className="neobrutalist-card p-4 rounded-lg mb-4">
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggleComplete(task.id)}
          className={`w-6 h-6 rounded border-2 border-[var(--text-primary)] flex items-center justify-center transition-colors ${
            task.completed 
              ? 'bg-[var(--accent)] text-white' 
              : 'bg-transparent hover:bg-gray-100'
          }`}
        >
          {task.completed && <Check size={16} />}
        </button>

        <div className="flex-1">
          <div className={`font-medium ${task.completed ? 'task-completed' : ''}`}>
            {task.title}
          </div>
          
          {task.description && (
            <p className="text-[var(--text-secondary)] text-sm mt-1">
              {task.description}
            </p>
          )}

          {task.dueDate && (
            <div className="flex items-center gap-1 text-[var(--text-secondary)] text-xs mt-2">
              <Calendar size={12} />
              <span>{format(task.dueDate, 'MMM dd, yyyy')}</span>
            </div>
          )}

          {/* Subtasks */}
          {subtasks.length > 0 && (
            <div className="mt-3 space-y-2">
              {subtasks.map(subtask => (
                <div key={subtask.id} className="subtask flex items-start gap-2">
                  <button
                    onClick={() => onToggleComplete(subtask.id)}
                    className={`w-4 h-4 rounded border border-[var(--text-primary)] flex items-center justify-center transition-colors ${
                      subtask.completed 
                        ? 'bg-[var(--accent)] text-white' 
                        : 'bg-transparent'
                    }`}
                  >
                    {subtask.completed && <Check size={12} />}
                  </button>
                  <span className={`text-sm ${subtask.completed ? 'task-completed' : ''}`}>
                    {subtask.title}
                  </span>
                  {subtask.completed && (
                    <div className="flex items-center gap-1 ml-auto">
                      <button
                        onClick={() => onLike(subtask.id)}
                        className={`p-1 rounded ${hasLiked ? 'text-green-600' : 'text-[var(--text-secondary)]'}`}
                      >
                        <ThumbsUp size={12} />
                      </button>
                      <button
                        onClick={() => onDislike(subtask.id)}
                        className={`p-1 rounded ${hasDisliked ? 'text-red-600' : 'text-[var(--text-secondary)]'}`}
                      >
                        <ThumbsDown size={12} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Actions for completed tasks */}
          {task.completed && (
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--border)]">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onLike(task.id)}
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
                  onClick={() => onDislike(task.id)}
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
                  onClick={() => setShowComments(!showComments)}
                  className="flex items-center gap-1 p-2 rounded-lg hover:bg-gray-100 text-[var(--text-secondary)] transition-colors"
                >
                  <MessageCircle size={16} />
                  <span className="text-sm">{task.comments.length}</span>
                </button>
              </div>

              {task.completedAt && (
                <span className="text-xs text-[var(--text-secondary)]">
                  Completed {format(task.completedAt, 'MMM dd')}
                </span>
              )}
            </div>
          )}

          {/* Comments */}
          {showComments && (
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
                  placeholder="Add a comment..."
                  className="neobrutalist-input flex-1 px-3 py-2 rounded-lg text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && handleComment()}
                />
                <button
                  onClick={handleComment}
                  className="neobrutalist-button px-4 py-2 rounded-lg text-sm"
                >
                  Post
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};