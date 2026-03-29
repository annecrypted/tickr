import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Plus, ThumbsUp, ThumbsDown, Edit3, Calendar, Tag } from 'lucide-react';
import { TodoList, Task, User } from '../types';
import { format } from 'date-fns';

interface CollapsibleListProps {
  list: TodoList;
  tasks: Task[];
  currentUser: User;
  onAddTask: (listId: string, title: string) => void;
  onToggleTask: (taskId: string) => void;
  onToggleCollapse: (listId: string) => void;
  onLikeTask: (taskId: string) => void;
  onDislikeTask: (taskId: string) => void;
  onEditTask?: (taskId: string) => void;
}

export const CollapsibleList: React.FC<CollapsibleListProps> = ({
  list,
  tasks,
  currentUser,
  onAddTask,
  onToggleTask,
  onToggleCollapse,
  onLikeTask,
  onDislikeTask,
  onEditTask
}) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [showAddTask, setShowAddTask] = useState(false);
  const [showAddSubtask, setShowAddSubtask] = useState<string | null>(null);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

  const completedTasks = tasks.filter(t => t.completed && !t.parentTaskId).length;
  const totalTasks = tasks.filter(t => !t.parentTaskId).length;

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      onAddTask(list.id, newTaskTitle);
      setNewTaskTitle('');
      setShowAddTask(false);
    }
  };

  const handleAddSubtask = (parentTaskId: string) => {
    if (newSubtaskTitle.trim()) {
      // Create subtask by calling onAddTask with parentTaskId logic
      // This would need to be handled in the parent component
      // For now, we'll use the existing onAddTask and modify it
      onAddTask(list.id, newSubtaskTitle);
      setNewSubtaskTitle('');
      setShowAddSubtask(null);
    }
  };

  const getSubtasks = (parentTaskId: string) => {
    return tasks.filter(task => task.parentTaskId === parentTaskId);
  };

  return (
    <div className="mb-2">
      {/* List Header */}
      <div 
        className="neobrutalist-card p-2 rounded-lg mb-1"
        style={{ 
          backgroundColor: `${list.color}40`,
          borderColor: list.color
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 flex-1">
            <div 
              className="w-3 h-3 rounded-full border border-[var(--text-primary)]"
              style={{ backgroundColor: list.color }}
            />
            <h3 className="font-semibold text-sm" style={{ fontSize: '1.5em' }}>{list.title}</h3>
            
            {/* Add Task Button - Same Line */}
            {showAddTask ? (
              <div className="flex gap-2 flex-1 ml-2">
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="task name..."
                  className="neobrutalist-input flex-1 px-2 py-1 rounded-lg text-xs"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
                  autoFocus
                />
                <button
                  onClick={handleAddTask}
                  className="neobrutalist-button px-3 py-1 rounded-lg text-xs"
                  style={{ backgroundColor: list.color }}
                >
                  add
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAddTask(true)}
                className="neobrutalist-button px-3 py-1 rounded-lg flex items-center gap-1 text-xs ml-2"
                style={{ backgroundColor: list.color }}
              >
                <Plus size={12} />
                add task
              </button>
            )}
          </div>
          
          <button
            onClick={() => onToggleCollapse(list.id)}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors"
          >
            {list.isCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </button>
        </div>
      </div>

      {/* Progress Bar - Compact */}
      <div className="mb-1">
        <div className="w-full bg-gray-200 rounded-full h-2 border border-[var(--text-primary)]">
          <div 
            className="h-full rounded-full transition-all duration-300"
            style={{ 
              backgroundColor: list.color,
              width: `${totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0}%`
            }}
          />
        </div>
      </div>

      {/* Tasks */}
      {!list.isCollapsed && (
        <div className="space-y-1">
          {tasks
            .filter(task => !task.parentTaskId)
            .map(task => {
              const subtasks = getSubtasks(task.id);
              const hasLiked = task.likes.includes(currentUser.id);
              const hasDisliked = task.dislikes.includes(currentUser.id);

              return (
                <div key={task.id} className="space-y-1">
                  {/* Main Task */}
                  <div className="neobrutalist-card p-2 rounded-lg flex items-start gap-2 relative">
                    <button
                      onClick={() => onToggleTask(task.id)}
                      className={`w-4 h-4 rounded border border-[var(--text-primary)] flex items-center justify-center transition-colors mt-0.5 ${
                        task.completed 
                          ? 'text-white' 
                          : 'bg-transparent hover:bg-gray-100'
                      }`}
                      style={{ 
                        backgroundColor: task.completed ? list.color : 'transparent'
                      }}
                    >
                      {task.completed && '✓'}
                    </button>
                    
                    <div className="flex-1 min-w-0">
                      <span className={`text-xs block ${task.completed ? 'line-through opacity-60' : ''}`}>
                        {task.title}
                      </span>

                      {/* Task Tags */}
                      {task.tags && task.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {task.tags.map(tag => (
                            <span
                              key={tag}
                              className="px-1 py-0.5 bg-[var(--accent)]/20 text-[var(--accent)] rounded text-xs font-medium flex items-center gap-1"
                            >
                              <Tag size={8} />
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Due date and time */}
                      {task.dueDate && (
                        <div className="flex items-center gap-1 text-xs text-[var(--text-secondary)] mt-1">
                          <Calendar size={10} />
                          <span>due {format(task.dueDate, 'MMM dd')}</span>
                          {task.dueTime && <span>at {task.dueTime}</span>}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      {/* Edit Task Button */}
                      {onEditTask && (
                        <button
                          onClick={() => onEditTask(task.id)}
                          className="p-1 hover:bg-gray-100 rounded transition-colors"
                          title="Edit task"
                        >
                          <Edit3 size={10} />
                        </button>
                      )}

                      {/* Add Subtask Button */}
                      {!task.completed && (
                        <button
                          onClick={() => setShowAddSubtask(showAddSubtask === task.id ? null : task.id)}
                          className="p-1 hover:bg-gray-100 rounded transition-colors"
                          title="Add subtask"
                        >
                          <Plus size={12} />
                        </button>
                      )}

                      {task.completed && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => onLikeTask(task.id)}
                            className={`p-1 rounded transition-colors ${
                              hasLiked ? 'text-green-600' : 'text-[var(--text-secondary)] hover:text-green-600'
                            }`}
                          >
                            <ThumbsUp size={12} />
                          </button>
                          <button
                            onClick={() => onDislikeTask(task.id)}
                            className={`p-1 rounded transition-colors ${
                              hasDisliked ? 'text-red-600' : 'text-[var(--text-secondary)] hover:text-red-600'
                            }`}
                          >
                            <ThumbsDown size={12} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Add Subtask Input */}
                  {showAddSubtask === task.id && (
                    <div className="ml-6">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newSubtaskTitle}
                          onChange={(e) => setNewSubtaskTitle(e.target.value)}
                          placeholder="subtask name..."
                          className="neobrutalist-input flex-1 px-2 py-1 rounded-lg text-xs"
                          onKeyPress={(e) => e.key === 'Enter' && handleAddSubtask(task.id)}
                          autoFocus
                        />
                        <button
                          onClick={() => handleAddSubtask(task.id)}
                          className="neobrutalist-button px-2 py-1 rounded-lg text-xs"
                          style={{ backgroundColor: list.color }}
                        >
                          add
                        </button>
                        <button
                          onClick={() => setShowAddSubtask(null)}
                          className="px-2 py-1 border border-[var(--text-primary)] rounded-lg text-xs hover:bg-gray-100 transition-colors"
                        >
                          cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Subtasks */}
                  {subtasks.map(subtask => {
                    const subtaskHasLiked = subtask.likes.includes(currentUser.id);
                    const subtaskHasDisliked = subtask.dislikes.includes(currentUser.id);

                    return (
                      <div key={subtask.id} className="ml-6">
                        <div className="neobrutalist-card p-2 rounded-lg flex items-center gap-2">
                          <button
                            onClick={() => onToggleTask(subtask.id)}
                            className={`w-3 h-3 rounded border border-[var(--text-primary)] flex items-center justify-center transition-colors ${
                              subtask.completed 
                                ? 'text-white' 
                                : 'bg-transparent hover:bg-gray-100'
                            }`}
                            style={{ 
                              backgroundColor: subtask.completed ? list.color : 'transparent'
                            }}
                          >
                            {subtask.completed && '✓'}
                          </button>
                          
                          <span className={`flex-1 text-xs ${subtask.completed ? 'line-through opacity-60' : ''}`}>
                            {subtask.title}
                          </span>

                          {onEditTask && (
                            <button
                              onClick={() => onEditTask(subtask.id)}
                              className="p-1 hover:bg-gray-100 rounded transition-colors"
                              title="Edit subtask"
                            >
                              <Edit3 size={8} />
                            </button>
                          )}

                          {subtask.completed && (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => onLikeTask(subtask.id)}
                                className={`p-1 rounded transition-colors ${
                                  subtaskHasLiked ? 'text-green-600' : 'text-[var(--text-secondary)] hover:text-green-600'
                                }`}
                              >
                                <ThumbsUp size={10} />
                              </button>
                              <button
                                onClick={() => onDislikeTask(subtask.id)}
                                className={`p-1 rounded transition-colors ${
                                  subtaskHasDisliked ? 'text-red-600' : 'text-[var(--text-secondary)] hover:text-red-600'
                                }`}
                              >
                                <ThumbsDown size={10} />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
};