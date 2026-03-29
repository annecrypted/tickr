import React, { useState } from 'react';
import { Plus, Lock, MoreHorizontal, Palette } from 'lucide-react';
import { TodoList, Task } from '../types';

interface ListCardProps {
  list: TodoList;
  tasks: Task[];
  onAddTask: (listId: string, title: string) => void;
  onTogglePrivacy: (listId: string) => void;
  onChangeColor: (listId: string, color: string) => void;
}

const colorOptions = [
  '#ef4444', '#f59e0b', '#10b981', '#3b82f6', 
  '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'
];

export const ListCard: React.FC<ListCardProps> = ({
  list,
  tasks,
  onAddTask,
  onTogglePrivacy,
  onChangeColor
}) => {
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [showColorPicker, setShowColorPicker] = useState(false);

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      onAddTask(list.id, newTaskTitle);
      setNewTaskTitle('');
      setShowAddTask(false);
    }
  };

  const completedTasks = tasks.filter(t => t.completed && !t.parentTaskId).length;
  const totalTasks = tasks.filter(t => !t.parentTaskId).length;

  return (
    <div className="neobrutalist-card p-4 rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div 
            className="w-4 h-4 rounded-full border-2 border-[var(--text-primary)]"
            style={{ backgroundColor: list.color }}
          />
          <h3 className="font-semibold text-lg">{list.title}</h3>
          {list.isPrivate && <Lock size={16} className="text-[var(--text-secondary)]" />}
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowColorPicker(!showColorPicker)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Palette size={16} />
          </button>
          <button
            onClick={() => onTogglePrivacy(list.id)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>

      {/* Color Picker */}
      {showColorPicker && (
        <div className="flex gap-2 mb-4 p-2 bg-gray-50 rounded-lg">
          {colorOptions.map(color => (
            <button
              key={color}
              onClick={() => {
                onChangeColor(list.id, color);
                setShowColorPicker(false);
              }}
              className="color-picker"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      )}

      {/* Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-[var(--text-secondary)] mb-1">
          <span>{completedTasks} of {totalTasks} completed</span>
          <span>{totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="h-2 rounded-full transition-all duration-300"
            style={{ 
              backgroundColor: list.color,
              width: `${totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0}%`
            }}
          />
        </div>
      </div>

      {/* Add Task */}
      {showAddTask ? (
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Task name..."
            className="neobrutalist-input flex-1 px-3 py-2 rounded-lg"
            onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
            autoFocus
          />
          <button
            onClick={handleAddTask}
            className="neobrutalist-button px-4 py-2 rounded-lg"
          >
            Add
          </button>
        </div>
      ) : (
        <button
          onClick={() => setShowAddTask(true)}
          className="flex items-center gap-2 w-full p-3 border-2 border-dashed border-[var(--text-secondary)] rounded-lg hover:border-[var(--text-primary)] transition-colors"
        >
          <Plus size={16} />
          <span>Add task</span>
        </button>
      )}
    </div>
  );
};