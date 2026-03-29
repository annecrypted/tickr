import React, { useState } from 'react';
import { Plus, Calendar, Clock, Tag, ChevronDown, X, Edit3, Trash2 } from 'lucide-react';
import { TodoList, Task, User } from '../types';
import { CollapsibleList } from './CollapsibleList';
import { subjectOptions } from '../data/mockData';

interface BoardsViewProps {
  lists: TodoList[];
  tasks: Task[];
  currentUser: User;
  onAddList: (title: string, color: string) => void;
  onUpdateList: (listId: string, updates: Partial<TodoList>) => void;
  onDeleteList: (listId: string) => void;
  onAddTask: (listId: string, title: string, parentTaskId?: string) => void;
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void;
  onDeleteTask: (taskId: string) => void;
  onToggleTask: (taskId: string) => void;
  onToggleListCollapse: (listId: string) => void;
  onLikeTask: (taskId: string) => void;
  onDislikeTask: (taskId: string) => void;
}

export const BoardsView: React.FC<BoardsViewProps> = ({
  lists,
  tasks,
  currentUser,
  onAddList,
  onUpdateList,
  onDeleteList,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onToggleTask,
  onToggleListCollapse,
  onLikeTask,
  onDislikeTask
}) => {
  const [showAddList, setShowAddList] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const [showEditTask, setShowEditTask] = useState<string | null>(null);
  const [showEditList, setShowEditList] = useState<string | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [newListTitle, setNewListTitle] = useState('');
  const [selectedColor, setSelectedColor] = useState('#3b82f6');
  const [showTagsDropdown, setShowTagsDropdown] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const [newTaskData, setNewTaskData] = useState({
    title: '',
    description: '',
    listId: '',
    dueDate: '',
    dueTime: '',
    tags: [] as string[],
    category: 'pending' as const
  });

  const handleAddList = () => {
    if (newListTitle.trim()) {
      onAddList(newListTitle, selectedColor);
      setNewListTitle('');
      setShowAddList(false);
    }
  };

  const handleAddTask = () => {
    if (newTaskData.title.trim() && newTaskData.listId) {
      // Create task with all the data
      const taskId = Date.now().toString();
      onUpdateTask(taskId, {
        id: taskId,
        title: newTaskData.title,
        description: newTaskData.description,
        listId: newTaskData.listId,
        userId: currentUser.id,
        completed: false,
        dueDate: newTaskData.dueDate ? new Date(newTaskData.dueDate) : undefined,
        dueTime: newTaskData.dueTime,
        tags: newTaskData.tags,
        category: newTaskData.category,
        likes: [],
        dislikes: [],
        comments: [],
        createdAt: new Date(),
        updatedAt: new Date()
      });
      
      setNewTaskData({
        title: '',
        description: '',
        listId: '',
        dueDate: '',
        dueTime: '',
        tags: [],
        category: 'pending'
      });
      setShowAddTask(false);
    }
  };

  const handleEditTask = (taskId: string, updates: Partial<Task>) => {
    onUpdateTask(taskId, updates);
    setShowEditTask(null);
  };

  const handleEditList = (listId: string, updates: Partial<TodoList>) => {
    onUpdateList(listId, updates);
    setShowEditList(null);
  };

  const getTasksForList = (listId: string) => {
    return tasks.filter(task => task.listId === listId);
  };

  const colorOptions = [
    '#3b82f6', '#10b981', '#f59e0b', '#ec4899', 
    '#8b5cf6', '#ef4444', '#06b6d4', '#84cc16'
  ];

  const statusOptions = [
    { value: 'pending', label: 'pending' },
    { value: 'completed', label: 'completed' },
    { value: 'upcoming-soon', label: 'upcoming soon' },
    { value: 'upcoming-later', label: 'upcoming later (1 month+)' },
    { value: 'overdue', label: 'overdue' },
    { value: 'home-dorm', label: 'home / dorm stuff' },
    { value: 'crafts', label: 'crafts' }
  ];

  // Get all existing tags from tasks
  const getAllTags = () => {
    const existingTags = new Set<string>();
    tasks.forEach(task => {
      if (task.tags) {
        task.tags.forEach(tag => existingTags.add(tag));
      }
    });
    
    // Add predefined tags
    Object.keys(subjectOptions).forEach(key => existingTags.add(key));
    ['university of california berkeley', 'community college', 'college preparation', 'sat'].forEach(tag => 
      existingTags.add(tag)
    );
    
    return Array.from(existingTags);
  };

  const handleTagInput = (value: string) => {
    setTagInput(value);
    setShowTagsDropdown(true);
  };

  const addTag = (tag: string) => {
    if (!newTaskData.tags.includes(tag)) {
      setNewTaskData(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
    }
    setTagInput('');
    setShowTagsDropdown(false);
  };

  const removeTag = (tagToRemove: string) => {
    setNewTaskData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const filteredTags = getAllTags().filter(tag =>
    tag.toLowerCase().includes(tagInput.toLowerCase())
  );

  const EditTaskModal = ({ task }: { task: Task }) => {
    const [editData, setEditData] = useState({
      title: task.title,
      description: task.description || '',
      dueDate: task.dueDate ? task.dueDate.toISOString().split('T')[0] : '',
      dueTime: task.dueTime || '',
      tags: task.tags || [],
      category: task.category || 'pending'
    });

    const handleSave = () => {
      handleEditTask(task.id, {
        title: editData.title,
        description: editData.description,
        dueDate: editData.dueDate ? new Date(editData.dueDate) : undefined,
        dueTime: editData.dueTime,
        tags: editData.tags,
        category: editData.category as any
      });
    };

    return (
      <div className="task-edit-modal">
        <div className="modal-content p-4 max-w-md w-full">
          <button
            onClick={() => setShowEditTask(null)}
            className="modal-close-button"
          >
            <X size={16} />
          </button>
          
          <h3 className="text-sm font-semibold mb-3 pr-8">edit task</h3>
          
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium mb-1">task title</label>
              <input
                type="text"
                value={editData.title}
                onChange={(e) => setEditData(prev => ({ ...prev, title: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">description</label>
              <textarea
                value={editData.description}
                onChange={(e) => setEditData(prev => ({ ...prev, description: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg h-20 resize-none"
                placeholder="task description..."
              />
            </div>

            <div className="flex gap-2">
              <div className="flex-1">
                <label className="block text-xs font-medium mb-1">due date</label>
                <input
                  type="date"
                  value={editData.dueDate}
                  onChange={(e) => setEditData(prev => ({ ...prev, dueDate: e.target.value }))}
                  className="neobrutalist-input w-full px-2 py-2 rounded-lg text-xs"
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs font-medium mb-1">due time</label>
                <input
                  type="time"
                  value={editData.dueTime}
                  onChange={(e) => setEditData(prev => ({ ...prev, dueTime: e.target.value }))}
                  className="neobrutalist-input w-full px-2 py-2 rounded-lg text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">status</label>
              <select
                value={editData.category}
                onChange={(e) => setEditData(prev => ({ ...prev, category: e.target.value as any }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-xs font-medium mb-1">tags</label>
              {editData.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-2">
                  {editData.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-[var(--accent)] text-white rounded text-xs cursor-pointer"
                      onClick={() => setEditData(prev => ({
                        ...prev,
                        tags: prev.tags.filter(t => t !== tag)
                      }))}
                    >
                      {tag} ×
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <button
              onClick={handleSave}
              className="neobrutalist-button flex-1 py-2 rounded-lg"
            >
              save changes
            </button>
            <button
              onClick={() => setShowEditTask(null)}
              className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
            >
              cancel
            </button>
            <button
              onClick={() => {
                if (confirm('Are you sure you want to delete this task?')) {
                  onDeleteTask(task.id);
                  setShowEditTask(null);
                }
              }}
              className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  const EditListModal = ({ list }: { list: TodoList }) => {
    const [editData, setEditData] = useState({
      title: list.title,
      color: list.color,
      category: list.category || 'pending',
      isPrivate: list.isPrivate
    });

    const handleSave = () => {
      handleEditList(list.id, editData);
    };

    return (
      <div className="list-edit-modal">
        <div className="modal-content p-4 max-w-md w-full">
          <button
            onClick={() => setShowEditList(null)}
            className="modal-close-button"
          >
            <X size={16} />
          </button>
          
          <h3 className="text-sm font-semibold mb-3 pr-8">edit list</h3>
          
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium mb-1">list title</label>
              <input
                type="text"
                value={editData.title}
                onChange={(e) => setEditData(prev => ({ ...prev, title: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">color</label>
              <div className="flex gap-2 flex-wrap">
                {colorOptions.map(color => (
                  <button
                    key={color}
                    onClick={() => setEditData(prev => ({ ...prev, color }))}
                    className={`w-6 h-6 rounded-full border-2 ${
                      editData.color === color ? 'border-[var(--text-primary)]' : 'border-gray-300'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">category</label>
              <select
                value={editData.category}
                onChange={(e) => setEditData(prev => ({ ...prev, category: e.target.value as any }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="isPrivate"
                checked={editData.isPrivate}
                onChange={(e) => setEditData(prev => ({ ...prev, isPrivate: e.target.checked }))}
                className="w-4 h-4"
              />
              <label htmlFor="isPrivate" className="text-xs font-medium">make list private</label>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <button
              onClick={handleSave}
              className="neobrutalist-button flex-1 py-2 rounded-lg"
            >
              save changes
            </button>
            <button
              onClick={() => setShowEditList(null)}
              className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
            >
              cancel
            </button>
            <button
              onClick={() => {
                if (confirm('Are you sure you want to delete this list and all its tasks?')) {
                  onDeleteList(list.id);
                  setShowEditList(null);
                }
              }}
              className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold">my lists</h2>
          <button
            onClick={() => setIsEditMode(!isEditMode)}
            className={`p-2 rounded-lg transition-colors ${
              isEditMode 
                ? 'bg-[var(--accent)] text-white' 
                : 'hover:bg-gray-100 text-[var(--text-secondary)]'
            }`}
            title="Toggle edit mode"
          >
            <Edit3 size={16} />
          </button>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowAddTask(true)}
            className="neobrutalist-button px-3 py-2 rounded-lg flex items-center gap-2"
          >
            <Plus size={16} />
            new task
          </button>
          <button
            onClick={() => setShowAddList(true)}
            className="neobrutalist-button px-3 py-2 rounded-lg flex items-center gap-2"
          >
            <Plus size={16} />
            new list
          </button>
        </div>
      </div>

      {/* Add Task Modal */}
      {showAddTask && (
        <div className="task-creation-modal">
          <div className="modal-content p-4 max-w-md w-full">
            <button
              onClick={() => {
                setShowAddTask(false);
                setShowTagsDropdown(false);
              }}
              className="modal-close-button"
            >
              <X size={16} />
            </button>
            
            <h3 className="text-sm font-semibold mb-3 pr-8">create new task</h3>
            
            <div className="space-y-3">
              {/* Status and Tags Row */}
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="block text-xs font-medium mb-1">status</label>
                  <select
                    value={newTaskData.category}
                    onChange={(e) => setNewTaskData(prev => ({ ...prev, category: e.target.value as any }))}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  >
                    {statusOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="flex-1">
                  <label className="block text-xs font-medium mb-1">tags</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => handleTagInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && tagInput.trim()) {
                          addTag(tagInput.trim());
                        }
                      }}
                      className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                      placeholder="type to add tags..."
                    />
                    
                    {showTagsDropdown && tagInput && (
                      <div className="absolute top-full left-0 right-0 neobrutalist-dropdown mt-1 max-h-32 overflow-y-auto">
                        <div className="p-2">
                          {filteredTags.length > 0 ? (
                            filteredTags.slice(0, 5).map(tag => (
                              <button
                                key={tag}
                                type="button"
                                onClick={() => addTag(tag)}
                                className="neobrutalist-dropdown-item w-full text-left rounded"
                              >
                                {tag}
                              </button>
                            ))
                          ) : (
                            <button
                              type="button"
                              onClick={() => addTag(tagInput.trim())}
                              className="neobrutalist-dropdown-item w-full text-left rounded text-[var(--accent)]"
                            >
                              Add "{tagInput.trim()}" as new tag
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Selected Tags Display */}
              {newTaskData.tags.length > 0 && (
                <div>
                  <label className="block text-xs font-medium mb-1">selected tags</label>
                  <div className="flex flex-wrap gap-1">
                    {newTaskData.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-[var(--accent)] text-white rounded text-xs cursor-pointer"
                        onClick={() => removeTag(tag)}
                      >
                        {tag} ×
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Task Description */}
              <div>
                <label className="block text-xs font-medium mb-1">describe your task here (you can edit it anytime you want)</label>
                <textarea
                  value={newTaskData.title}
                  onChange={(e) => setNewTaskData(prev => ({ ...prev, title: e.target.value }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg h-20 resize-none"
                  placeholder="task description..."
                />
              </div>

              {/* Deadline and Add Subtasks */}
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="block text-xs font-medium mb-1">set deadline (time/date)</label>
                  <div className="flex gap-1">
                    <input
                      type="date"
                      value={newTaskData.dueDate}
                      onChange={(e) => setNewTaskData(prev => ({ ...prev, dueDate: e.target.value }))}
                      className="neobrutalist-input flex-1 px-2 py-2 rounded-lg text-xs"
                    />
                    <input
                      type="time"
                      value={newTaskData.dueTime}
                      onChange={(e) => setNewTaskData(prev => ({ ...prev, dueTime: e.target.value }))}
                      className="neobrutalist-input flex-1 px-2 py-2 rounded-lg text-xs"
                    />
                  </div>
                </div>
                
                <div className="flex items-end">
                  <button
                    type="button"
                    className="neobrutalist-button px-3 py-2 rounded-lg text-xs"
                  >
                    + add any subtasks
                  </button>
                </div>
                
                <div className="flex items-end">
                  <button
                    onClick={handleAddTask}
                    className="neobrutalist-button px-4 py-2 rounded-lg text-xs font-semibold"
                    style={{ backgroundColor: 'var(--warning)' }}
                  >
                    save
                  </button>
                </div>
              </div>

              {/* List Selection */}
              <div>
                <label className="block text-xs font-medium mb-1">add to list</label>
                <select
                  value={newTaskData.listId}
                  onChange={(e) => setNewTaskData(prev => ({ ...prev, listId: e.target.value }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  required
                >
                  <option value="">select a list...</option>
                  {lists.map(list => (
                    <option key={list.id} value={list.id}>
                      {list.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => {
                  setShowAddTask(false);
                  setShowTagsDropdown(false);
                }}
                className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
              >
                cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add List Modal */}
      {showAddList && (
        <div className="list-creation-modal">
          <div className="modal-content p-4 max-w-md w-full">
            <button
              onClick={() => setShowAddList(false)}
              className="modal-close-button"
            >
              <X size={16} />
            </button>
            
            <h3 className="text-sm font-semibold mb-3 pr-8">create new list</h3>
            <input
              type="text"
              value={newListTitle}
              onChange={(e) => setNewListTitle(e.target.value)}
              placeholder="list title..."
              className="neobrutalist-input w-full px-3 py-2 rounded-lg mb-3"
              autoFocus
            />
            <div className="flex gap-2 mb-3">
              {colorOptions.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-6 h-6 rounded-full border-2 ${
                    selectedColor === color ? 'border-[var(--text-primary)]' : 'border-gray-300'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleAddList}
                className="neobrutalist-button flex-1 py-2 rounded-lg"
              >
                create
              </button>
              <button
                onClick={() => setShowAddList(false)}
                className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
              >
                cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lists */}
      <div className="space-y-3">
        {lists.map(list => (
          <div key={list.id} className="relative">
            {isEditMode && (
              <button
                onClick={() => setShowEditList(list.id)}
                className="absolute top-2 right-2 p-1 hover:bg-gray-100 rounded transition-colors z-10 bg-white border border-[var(--text-primary)]"
                title="Edit list"
              >
                <Edit3 size={12} />
              </button>
            )}
            <CollapsibleList
              list={list}
              tasks={getTasksForList(list.id)}
              currentUser={currentUser}
              onAddTask={onAddTask}
              onToggleTask={onToggleTask}
              onToggleCollapse={onToggleListCollapse}
              onLikeTask={onLikeTask}
              onDislikeTask={onDislikeTask}
              onEditTask={isEditMode ? (taskId) => setShowEditTask(taskId) : undefined}
            />
          </div>
        ))}
      </div>

      {/* Edit Modals */}
      {showEditTask && (
        <EditTaskModal task={tasks.find(t => t.id === showEditTask)!} />
      )}
      {showEditList && (
        <EditListModal list={lists.find(l => l.id === showEditList)!} />
      )}
    </div>
  );
};