import React, { useState } from 'react';
import { Plus, Briefcase, Calendar, MapPin, Clock, Building, Users, Award, Search, ChevronDown, ChevronUp, ExternalLink, Edit3, Trash2 } from 'lucide-react';
import { ExperienceItem, ExperienceCategoryType, Task, ExperienceStage } from '../types';
import { format } from 'date-fns';

interface ExperienceViewProps {
  experienceItems: ExperienceItem[];
  onAddExperienceItem: (categoryName: ExperienceCategoryType, item: Omit<ExperienceItem, 'id' | 'createdAt' | 'updatedAt' | 'categoryId' | 'userId' | 'tasks'>) => void;
  onUpdateExperienceItem: (id: string, updates: Partial<ExperienceItem>) => void;
  onDeleteExperienceItem: (id: string) => void;
  onAddTaskToExperience: (experienceItemId: string, taskTitle: string) => void;
}

const experienceCategories: { name: ExperienceCategoryType; label: string; icon: React.ReactNode; color: string }[] = [
  { name: 'scholarships', label: 'scholarships', icon: <Award size={16} />, color: 'var(--warning)' },
  { name: 'employment', label: 'employment', icon: <Briefcase size={16} />, color: 'var(--success)' },
  { name: 'research', label: 'research', icon: <Search size={16} />, color: 'var(--info)' },
  { name: 'volunteer-positions', label: 'volunteer positions', icon: <Users size={16} />, color: 'var(--danger)' },
  { name: 'conferences-events', label: 'conferences/events', icon: <Calendar size={16} />, color: 'var(--accent)' },
  { name: 'ambassadorships', label: 'ambassadorships', icon: <Users size={16} />, color: '#F7A8B8' },
  { name: 'student-led', label: 'student-led', icon: <Users size={16} />, color: '#A8DADC' },
  { name: 'startups', label: 'startups', icon: <Building size={16} />, color: '#C7CEEA' }
];

const stageOptions: { value: ExperienceStage; label: string; color: string }[] = [
  { value: 'havent-heard-back', label: 'haven\'t heard back', color: 'bg-gray-100 text-gray-800' },
  { value: 'talking', label: 'talking', color: 'bg-blue-100 text-blue-800' },
  { value: 'scheduled-interview-1', label: 'scheduled interview 1', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'scheduled-interview-2', label: 'scheduled interview 2', color: 'bg-orange-100 text-orange-800' },
  { value: 'scheduled-interview-3', label: 'scheduled interview 3', color: 'bg-purple-100 text-purple-800' },
  { value: 'final-round', label: 'final round', color: 'bg-indigo-100 text-indigo-800' },
  { value: 'waiting-decision', label: 'waiting decision', color: 'bg-cyan-100 text-cyan-800' },
  { value: 'accepted', label: 'accepted', color: 'bg-green-100 text-green-800' },
  { value: 'rejected', label: 'rejected', color: 'bg-red-100 text-red-800' },
  { value: 'withdrawn', label: 'withdrawn', color: 'bg-gray-100 text-gray-800' }
];

// Mock LinkedIn companies for demonstration
const mockLinkedInCompanies = [
  { id: '1', name: 'google', displayName: 'Google' },
  { id: '2', name: 'microsoft', displayName: 'Microsoft' },
  { id: '3', name: 'apple', displayName: 'Apple' },
  { id: '4', name: 'amazon', displayName: 'Amazon' },
  { id: '5', name: 'meta', displayName: 'Meta' },
  { id: '6', name: 'netflix', displayName: 'Netflix' },
  { id: '7', name: 'tesla', displayName: 'Tesla' },
  { id: '8', name: 'spotify', displayName: 'Spotify' },
  { id: '9', name: 'uber', displayName: 'Uber' },
  { id: '10', name: 'airbnb', displayName: 'Airbnb' },
  { id: '11', name: 'stripe', displayName: 'Stripe' },
  { id: '12', name: 'figma', displayName: 'Figma' },
  { id: '13', name: 'notion', displayName: 'Notion' },
  { id: '14', name: 'discord', displayName: 'Discord' },
  { id: '15', name: 'github', displayName: 'GitHub' }
];

export const ExperienceView: React.FC<ExperienceViewProps> = ({
  experienceItems,
  onAddExperienceItem,
  onUpdateExperienceItem,
  onDeleteExperienceItem,
  onAddTaskToExperience
}) => {
  const [collapsedCategories, setCollapsedCategories] = useState<Set<string>>(new Set());
  const [showAddModal, setShowAddModal] = useState<ExperienceCategoryType | null>(null);
  const [showEditModal, setShowEditModal] = useState<string | null>(null);
  const [companySearch, setCompanySearch] = useState('');
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false);
  const [newItem, setNewItem] = useState({
    title: '',
    organization: '',
    linkedinCompanyId: '',
    description: '',
    stage: 'havent-heard-back' as ExperienceStage,
    deadline: '',
    status: 'pending' as const
  });

  const toggleCategory = (categoryName: string) => {
    const newCollapsed = new Set(collapsedCategories);
    if (newCollapsed.has(categoryName)) {
      newCollapsed.delete(categoryName);
    } else {
      newCollapsed.add(categoryName);
    }
    setCollapsedCategories(newCollapsed);
  };

  const getItemsForCategory = (categoryName: ExperienceCategoryType) => {
    return experienceItems.filter(item => item.categoryId === categoryName);
  };

  const getStageColor = (stage: ExperienceStage) => {
    const stageOption = stageOptions.find(option => option.value === stage);
    return stageOption?.color || 'bg-gray-100 text-gray-800';
  };

  const filteredCompanies = mockLinkedInCompanies.filter(company =>
    company.name.toLowerCase().includes(companySearch.toLowerCase()) ||
    company.displayName.toLowerCase().includes(companySearch.toLowerCase())
  );

  const handleAddItem = () => {
    if (newItem.title.trim() && newItem.organization.trim() && showAddModal) {
      onAddExperienceItem(showAddModal, {
        title: newItem.title,
        organization: newItem.organization,
        linkedinCompanyId: newItem.linkedinCompanyId || undefined,
        description: newItem.description || undefined,
        stage: newItem.stage,
        deadline: newItem.deadline ? new Date(newItem.deadline) : undefined,
        status: newItem.status
      });
      
      // Reset form
      setNewItem({
        title: '',
        organization: '',
        linkedinCompanyId: '',
        description: '',
        stage: 'havent-heard-back',
        deadline: '',
        status: 'pending'
      });
      setCompanySearch('');
      setShowAddModal(null);
    }
  };

  const handleEditItem = (item: ExperienceItem, updates: Partial<ExperienceItem>) => {
    onUpdateExperienceItem(item.id, updates);
    setShowEditModal(null);
  };

  const EditItemModal = ({ item }: { item: ExperienceItem }) => {
    const [editData, setEditData] = useState({
      title: item.title,
      organization: item.organization,
      description: item.description || '',
      stage: item.stage,
      deadline: item.deadline ? item.deadline.toISOString().split('T')[0] : '',
      status: item.status
    });

    const handleSave = () => {
      handleEditItem(item, {
        title: editData.title,
        organization: editData.organization,
        description: editData.description,
        stage: editData.stage,
        deadline: editData.deadline ? new Date(editData.deadline) : undefined,
        status: editData.status
      });
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="neobrutalist-card p-4 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold">edit application</h3>
            <button
              onClick={() => setShowEditModal(null)}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              ×
            </button>
          </div>
          
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium mb-1">title</label>
              <input
                type="text"
                value={editData.title}
                onChange={(e) => setEditData(prev => ({ ...prev, title: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">organization</label>
              <input
                type="text"
                value={editData.organization}
                onChange={(e) => setEditData(prev => ({ ...prev, organization: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">description</label>
              <textarea
                value={editData.description}
                onChange={(e) => setEditData(prev => ({ ...prev, description: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg h-16 resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">stage</label>
              <select
                value={editData.stage}
                onChange={(e) => setEditData(prev => ({ ...prev, stage: e.target.value as ExperienceStage }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                {stageOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">deadline</label>
              <input
                type="date"
                value={editData.deadline}
                onChange={(e) => setEditData(prev => ({ ...prev, deadline: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">status</label>
              <select
                value={editData.status}
                onChange={(e) => setEditData(prev => ({ ...prev, status: e.target.value as any }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                <option value="pending">pending</option>
                <option value="applied">applied</option>
                <option value="in-progress">in progress</option>
                <option value="completed">completed</option>
                <option value="rejected">rejected</option>
              </select>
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
              onClick={() => setShowEditModal(null)}
              className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
            >
              cancel
            </button>
            <button
              onClick={() => {
                if (confirm('Are you sure you want to delete this application?')) {
                  onDeleteExperienceItem(item.id);
                  setShowEditModal(null);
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

  const AddItemModal = () => {
    if (!showAddModal) return null;

    const category = experienceCategories.find(cat => cat.name === showAddModal);

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="neobrutalist-card p-4 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            {category?.icon}
            add {category?.label}
          </h3>
          
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium mb-1">title</label>
              <input
                type="text"
                value={newItem.title}
                onChange={(e) => setNewItem(prev => ({ ...prev, title: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                placeholder="position title or opportunity name..."
                autoFocus
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">organization</label>
              <div className="relative">
                <input
                  type="text"
                  value={companySearch || newItem.organization}
                  onChange={(e) => {
                    setCompanySearch(e.target.value);
                    setNewItem(prev => ({ ...prev, organization: e.target.value }));
                    setShowCompanyDropdown(true);
                  }}
                  onFocus={() => setShowCompanyDropdown(true)}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  placeholder="search companies..."
                />
                
                {showCompanyDropdown && filteredCompanies.length > 0 && (
                  <div className="absolute top-full left-0 right-0 bg-[var(--bg-secondary)] border-2 border-[var(--text-primary)] rounded-lg mt-1 max-h-40 overflow-y-auto z-10">
                    {filteredCompanies.slice(0, 5).map(company => (
                      <button
                        key={company.id}
                        onClick={() => {
                          setNewItem(prev => ({ 
                            ...prev, 
                            organization: company.displayName,
                            linkedinCompanyId: company.id
                          }));
                          setCompanySearch('');
                          setShowCompanyDropdown(false);
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-[var(--bg-primary)] transition-colors text-xs flex items-center gap-2"
                      >
                        <Building size={12} />
                        <span>{company.displayName}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">description</label>
              <textarea
                value={newItem.description}
                onChange={(e) => setNewItem(prev => ({ ...prev, description: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg h-16 resize-none"
                placeholder="brief description..."
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">stage</label>
              <select
                value={newItem.stage}
                onChange={(e) => setNewItem(prev => ({ ...prev, stage: e.target.value as ExperienceStage }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                {stageOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {(showAddModal === 'scholarships' || showAddModal === 'employment') && (
              <div>
                <label className="block text-xs font-medium mb-1">deadline</label>
                <input
                  type="date"
                  value={newItem.deadline}
                  onChange={(e) => setNewItem(prev => ({ ...prev, deadline: e.target.value }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium mb-1">status</label>
              <select
                value={newItem.status}
                onChange={(e) => setNewItem(prev => ({ ...prev, status: e.target.value as any }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                <option value="pending">pending</option>
                <option value="applied">applied</option>
                <option value="in-progress">in progress</option>
                <option value="completed">completed</option>
                <option value="rejected">rejected</option>
              </select>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <button
              onClick={handleAddItem}
              className="neobrutalist-button flex-1 py-2 rounded-lg"
              disabled={!newItem.title.trim() || !newItem.organization.trim()}
            >
              add
            </button>
            <button
              onClick={() => {
                setShowAddModal(null);
                setNewItem({
                  title: '',
                  organization: '',
                  linkedinCompanyId: '',
                  description: '',
                  stage: 'havent-heard-back',
                  deadline: '',
                  status: 'pending'
                });
                setCompanySearch('');
              }}
              className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
            >
              cancel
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
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Briefcase size={20} />
          applications
        </h2>
      </div>

      {/* Categories */}
      <div className="space-y-3">
        {experienceCategories.map(category => {
          const isCollapsed = collapsedCategories.has(category.name);
          const items = getItemsForCategory(category.name);
          
          return (
            <div key={category.name} className="neobrutalist-card p-3 rounded-lg">
              {/* Category Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div 
                    className="p-2 rounded-lg text-white"
                    style={{ backgroundColor: category.color }}
                  >
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-sm">{category.label}</h3>
                  <span className="text-xs text-[var(--text-secondary)]">
                    ({items.length})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowAddModal(category.name)}
                    className="neobrutalist-button px-2 py-1 rounded text-xs flex items-center gap-1"
                    style={{ backgroundColor: category.color }}
                  >
                    <Plus size={12} />
                    add
                  </button>
                  <button
                    onClick={() => toggleCategory(category.name)}
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                  >
                    {isCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                  </button>
                </div>
              </div>

              {/* Items */}
              {!isCollapsed && (
                <div className="space-y-2">
                  {items.length === 0 ? (
                    <p className="text-[var(--text-secondary)] text-xs italic text-center py-4">
                      no {category.label} added yet
                    </p>
                  ) : (
                    items.map(item => (
                      <div key={item.id} className="bg-[var(--bg-primary)] p-3 rounded-lg border border-[var(--border)] relative">
                        <button
                          onClick={() => setShowEditModal(item.id)}
                          className="absolute top-2 right-2 p-1 hover:bg-gray-100 rounded transition-colors"
                          title="Edit application"
                        >
                          <Edit3 size={12} />
                        </button>
                        
                        <div className="flex items-start justify-between mb-2 pr-8">
                          <div className="flex-1">
                            <h4 className="font-medium text-sm">{item.title}</h4>
                            <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] mt-1">
                              <Building size={12} />
                              <span>{item.organization}</span>
                              {item.linkedinCompanyId && (
                                <ExternalLink size={10} className="text-blue-500" />
                              )}
                            </div>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStageColor(item.stage)}`}>
                            {stageOptions.find(option => option.value === item.stage)?.label || item.stage}
                          </span>
                        </div>

                        {item.description && (
                          <p className="text-xs text-[var(--text-secondary)] mb-2">
                            {item.description}
                          </p>
                        )}

                        <div className="flex flex-wrap gap-2 text-xs text-[var(--text-secondary)]">
                          {item.deadline && (
                            <div className="flex items-center gap-1">
                              <Clock size={10} />
                              <span>deadline {format(item.deadline, 'MMM dd, yyyy')}</span>
                            </div>
                          )}
                        </div>

                        {/* Tasks for this experience item */}
                        {item.tasks && item.tasks.length > 0 && (
                          <div className="mt-2 pt-2 border-t border-[var(--border)]">
                            <div className="space-y-1">
                              {item.tasks.map(task => (
                                <div key={task.id} className="flex items-center gap-2 text-xs">
                                  <div className={`w-3 h-3 rounded border border-[var(--text-primary)] flex items-center justify-center ${
                                    task.completed ? 'bg-[var(--accent)] text-white' : 'bg-transparent'
                                  }`}>
                                    {task.completed && '✓'}
                                  </div>
                                  <span className={task.completed ? 'line-through opacity-60' : ''}>
                                    {task.title}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <AddItemModal />
      {showEditModal && (
        <EditItemModal item={experienceItems.find(item => item.id === showEditModal)!} />
      )}
    </div>
  );
};