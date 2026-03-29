import React, { useState } from 'react';
import { Plus, Code, Globe, Github, ExternalLink, Calendar, Star, GitBranch, Users, Folder, Edit3, Trash2, Settings, Building } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  status: 'planning' | 'in-progress' | 'completed' | 'on-hold';
  type: 'web-app' | 'mobile-app' | 'desktop-app' | 'library' | 'api' | 'other';
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  startDate: Date;
  endDate?: Date;
  progress: number; // 0-100
  collaborators?: string[];
  priority: 'low' | 'medium' | 'high';
  icon?: string; // Icon identifier
  institution?: string; // NEW: Institution/organization assignment
  createdAt: Date;
  updatedAt: Date;
}

const mockProjects: Project[] = [
  {
    id: '1',
    title: 'tickr - social todo app',
    description: 'a social productivity app that combines task management with social features, allowing users to share progress and motivate each other.',
    status: 'in-progress',
    type: 'web-app',
    technologies: ['react', 'typescript', 'tailwind css', 'supabase'],
    githubUrl: 'https://github.com/annecrypted/tickr',
    liveUrl: 'https://tickr.app',
    startDate: new Date('2024-01-15'),
    progress: 75,
    priority: 'high',
    icon: 'globe',
    institution: 'University of California, Berkeley',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-03-15')
  },
  {
    id: '2',
    title: 'cybersecurity toolkit',
    description: 'a collection of cybersecurity tools and utilities for penetration testing and security analysis.',
    status: 'planning',
    type: 'library',
    technologies: ['python', 'bash', 'docker'],
    githubUrl: 'https://github.com/annecrypted/cyber-toolkit',
    startDate: new Date('2024-02-01'),
    progress: 15,
    priority: 'medium',
    icon: 'code',
    institution: 'Personal Project',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-03-10')
  },
  {
    id: '3',
    title: 'legal research assistant',
    description: 'an ai-powered tool to help with legal research and case analysis for law students and professionals.',
    status: 'completed',
    type: 'web-app',
    technologies: ['next.js', 'openai api', 'postgresql', 'prisma'],
    githubUrl: 'https://github.com/annecrypted/legal-assistant',
    liveUrl: 'https://legal-assistant.vercel.app',
    startDate: new Date('2023-11-01'),
    endDate: new Date('2024-01-15'),
    progress: 100,
    priority: 'high',
    icon: 'star',
    institution: 'Stanford Law School',
    createdAt: new Date('2023-11-01'),
    updatedAt: new Date('2024-01-15')
  }
];

const iconOptions = [
  { value: 'globe', label: 'Globe', icon: <Globe size={16} /> },
  { value: 'code', label: 'Code', icon: <Code size={16} /> },
  { value: 'star', label: 'Star', icon: <Star size={16} /> },
  { value: 'folder', label: 'Folder', icon: <Folder size={16} /> },
  { value: 'git-branch', label: 'Git Branch', icon: <GitBranch size={16} /> },
  { value: 'users', label: 'Users', icon: <Users size={16} /> },
  { value: 'github', label: 'GitHub', icon: <Github size={16} /> },
  { value: 'settings', label: 'Settings', icon: <Settings size={16} /> }
];

// Common institutions/organizations
const institutionOptions = [
  'Personal Project',
  'University of California, Berkeley',
  'Stanford University',
  'MIT',
  'Harvard University',
  'Google',
  'Microsoft',
  'Apple',
  'Meta',
  'Amazon',
  'Netflix',
  'Spotify',
  'Airbnb',
  'Uber',
  'Stripe',
  'Freelance Client',
  'Open Source Community',
  'Hackathon Project',
  'Startup Incubator',
  'Research Lab'
];

export const PersonalProjectsView: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [showAddProject, setShowAddProject] = useState(false);
  const [showEditProject, setShowEditProject] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedInstitution, setSelectedInstitution] = useState<string>('all');
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    status: 'planning' as const,
    type: 'web-app' as const,
    technologies: [] as string[],
    githubUrl: '',
    liveUrl: '',
    priority: 'medium' as const,
    icon: 'globe',
    institution: 'Personal Project'
  });

  const statusOptions = [
    { value: 'all', label: 'all projects', color: 'var(--text-secondary)' },
    { value: 'planning', label: 'planning', color: 'var(--warning)' },
    { value: 'in-progress', label: 'in progress', color: 'var(--info)' },
    { value: 'completed', label: 'completed', color: 'var(--success)' },
    { value: 'on-hold', label: 'on hold', color: 'var(--danger)' }
  ];

  const typeOptions = [
    { value: 'web-app', label: 'web app', icon: <Globe size={16} /> },
    { value: 'mobile-app', label: 'mobile app', icon: <Code size={16} /> },
    { value: 'desktop-app', label: 'desktop app', icon: <Code size={16} /> },
    { value: 'library', label: 'library', icon: <Folder size={16} /> },
    { value: 'api', label: 'api', icon: <GitBranch size={16} /> },
    { value: 'other', label: 'other', icon: <Star size={16} /> }
  ];

  const commonTechnologies = [
    'react', 'typescript', 'javascript', 'python', 'node.js', 'next.js',
    'tailwind css', 'css', 'html', 'supabase', 'postgresql', 'mongodb',
    'express', 'fastapi', 'docker', 'aws', 'vercel', 'github actions'
  ];

  // Get unique institutions from projects
  const getUniqueInstitutions = () => {
    const institutions = new Set(projects.map(p => p.institution).filter(Boolean));
    return Array.from(institutions);
  };

  const filteredProjects = projects.filter(project => {
    const statusMatch = selectedStatus === 'all' || project.status === selectedStatus;
    const institutionMatch = selectedInstitution === 'all' || project.institution === selectedInstitution;
    return statusMatch && institutionMatch;
  });

  const getStatusColor = (status: string) => {
    const statusOption = statusOptions.find(option => option.value === status);
    return statusOption?.color || 'var(--text-secondary)';
  };

  const getProjectIcon = (iconName: string) => {
    const iconOption = iconOptions.find(option => option.value === iconName);
    return iconOption?.icon || <Code size={16} />;
  };

  const handleAddProject = () => {
    if (newProject.title.trim() && newProject.description.trim()) {
      const project: Project = {
        id: Date.now().toString(),
        ...newProject,
        startDate: new Date(),
        progress: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setProjects(prev => [...prev, project]);
      setNewProject({
        title: '',
        description: '',
        status: 'planning',
        type: 'web-app',
        technologies: [],
        githubUrl: '',
        liveUrl: '',
        priority: 'medium',
        icon: 'globe',
        institution: 'Personal Project'
      });
      setShowAddProject(false);
    }
  };

  const handleEditProject = (projectId: string, updates: Partial<Project>) => {
    setProjects(prev => prev.map(project => 
      project.id === projectId 
        ? { ...project, ...updates, updatedAt: new Date() }
        : project
    ));
    setShowEditProject(null);
  };

  const handleDeleteProject = (projectId: string) => {
    setProjects(prev => prev.filter(project => project.id !== projectId));
    setShowEditProject(null);
  };

  const toggleTechnology = (tech: string) => {
    setNewProject(prev => ({
      ...prev,
      technologies: prev.technologies.includes(tech)
        ? prev.technologies.filter(t => t !== tech)
        : [...prev.technologies, tech]
    }));
  };

  const EditProjectModal = ({ project }: { project: Project }) => {
    const [editData, setEditData] = useState({
      title: project.title,
      description: project.description,
      status: project.status,
      type: project.type,
      technologies: project.technologies,
      githubUrl: project.githubUrl || '',
      liveUrl: project.liveUrl || '',
      priority: project.priority,
      icon: project.icon || 'globe',
      institution: project.institution || 'Personal Project',
      progress: project.progress
    });

    const toggleEditTechnology = (tech: string) => {
      setEditData(prev => ({
        ...prev,
        technologies: prev.technologies.includes(tech)
          ? prev.technologies.filter(t => t !== tech)
          : [...prev.technologies, tech]
      }));
    };

    const handleSave = () => {
      handleEditProject(project.id, editData);
    };

    return (
      <div className="project-edit-modal">
        <div className="modal-content p-4 max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold">edit project</h3>
            <button
              onClick={() => setShowEditProject(null)}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              ×
            </button>
          </div>
          
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium mb-1">project title</label>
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
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">institution / organization</label>
              <select
                value={editData.institution}
                onChange={(e) => setEditData(prev => ({ ...prev, institution: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                {institutionOptions.map(institution => (
                  <option key={institution} value={institution}>
                    {institution}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">type</label>
                <select
                  value={editData.type}
                  onChange={(e) => setEditData(prev => ({ ...prev, type: e.target.value as any }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                >
                  {typeOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">icon</label>
                <select
                  value={editData.icon}
                  onChange={(e) => setEditData(prev => ({ ...prev, icon: e.target.value }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                >
                  {iconOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">progress ({editData.progress}%)</label>
              <input
                type="range"
                min="0"
                max="100"
                value={editData.progress}
                onChange={(e) => setEditData(prev => ({ ...prev, progress: parseInt(e.target.value) }))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">technologies</label>
              <div className="max-h-32 overflow-y-auto border-2 border-[var(--border)] rounded-lg p-2">
                <div className="flex flex-wrap gap-1">
                  {commonTechnologies.map(tech => (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => toggleEditTechnology(tech)}
                      className={`px-2 py-1 rounded text-xs transition-colors ${
                        editData.technologies.includes(tech)
                          ? 'bg-[var(--accent)] text-white'
                          : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
                      }`}
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">github url</label>
              <input
                type="url"
                value={editData.githubUrl}
                onChange={(e) => setEditData(prev => ({ ...prev, githubUrl: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">live url</label>
              <input
                type="url"
                value={editData.liveUrl}
                onChange={(e) => setEditData(prev => ({ ...prev, liveUrl: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              />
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
              onClick={() => setShowEditProject(null)}
              className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
            >
              cancel
            </button>
            <button
              onClick={() => {
                if (confirm('Are you sure you want to delete this project?')) {
                  handleDeleteProject(project.id);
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
        <h2 className="text-lg font-bold">personal projects</h2>
        <button
          onClick={() => setShowAddProject(true)}
          className="neobrutalist-button px-3 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={16} />
          new project
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {/* Status Filter */}
        <div className="flex flex-wrap gap-2">
          {statusOptions.map(status => {
            const count = status.value === 'all' 
              ? projects.length 
              : projects.filter(p => p.status === status.value).length;
            
            return (
              <button
                key={status.value}
                onClick={() => setSelectedStatus(status.value)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors border-2 ${
                  selectedStatus === status.value
                    ? 'text-white border-transparent'
                    : 'text-[var(--text-primary)] border-[var(--border)] bg-[var(--bg-secondary)] hover:bg-[var(--bg-primary)]'
                }`}
                style={{
                  backgroundColor: selectedStatus === status.value ? status.color : undefined
                }}
              >
                {status.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Institution Filter */}
        <select
          value={selectedInstitution}
          onChange={(e) => setSelectedInstitution(e.target.value)}
          className="neobrutalist-input px-3 py-2 rounded-lg text-xs"
        >
          <option value="all">All Institutions ({projects.length})</option>
          {getUniqueInstitutions().map(institution => {
            const count = projects.filter(p => p.institution === institution).length;
            return (
              <option key={institution} value={institution}>
                {institution} ({count})
              </option>
            );
          })}
        </select>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProjects.map(project => (
          <div key={project.id} className="neobrutalist-card p-4 rounded-lg relative">
            <button
              onClick={() => setShowEditProject(project.id)}
              className="absolute top-2 right-2 p-1 hover:bg-gray-100 rounded transition-colors"
              title="Edit project"
            >
              <Edit3 size={12} />
            </button>

            {/* Project Header */}
            <div className="flex items-start justify-between mb-3 pr-8">
              <div className="flex items-center gap-2">
                {getProjectIcon(project.icon || 'code')}
                <h3 className="font-semibold text-sm">{project.title}</h3>
              </div>
              <span
                className="px-2 py-1 rounded-full text-xs font-medium text-white"
                style={{ backgroundColor: getStatusColor(project.status) }}
              >
                {project.status.replace('-', ' ')}
              </span>
            </div>

            {/* Institution */}
            {project.institution && (
              <div className="flex items-center gap-1 mb-2">
                <Building size={12} className="text-[var(--text-secondary)]" />
                <span className="text-xs text-[var(--text-secondary)]">{project.institution}</span>
              </div>
            )}

            {/* Description */}
            <p className="text-xs text-[var(--text-secondary)] mb-3 line-clamp-2">
              {project.description}
            </p>

            {/* Progress Bar */}
            <div className="mb-3">
              <div className="flex justify-between text-xs text-[var(--text-secondary)] mb-1">
                <span>progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 border border-[var(--text-primary)]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: getStatusColor(project.status),
                    width: `${project.progress}%`
                  }}
                />
              </div>
            </div>

            {/* Technologies */}
            <div className="mb-3">
              <div className="flex flex-wrap gap-1">
                {project.technologies.slice(0, 3).map(tech => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-[var(--accent)]/10 text-[var(--accent)] rounded text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-[var(--text-secondary)] rounded text-xs">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>
            </div>

            {/* Links and Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                    title="view on github"
                  >
                    <Github size={14} />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                    title="view live site"
                  >
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
              
              <div className="flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                <Calendar size={12} />
                <span>{project.startDate.toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="neobrutalist-card p-8 rounded-lg text-center">
          <Code size={48} className="mx-auto text-[var(--text-secondary)] mb-4" />
          <h3 className="text-lg font-semibold mb-2">no projects found</h3>
          <p className="text-[var(--text-secondary)] mb-4">
            {selectedStatus !== 'all' || selectedInstitution !== 'all' 
              ? 'Try adjusting your filters or add a new project.'
              : 'Start building something amazing! Add your first project to track your progress.'
            }
          </p>
          <button
            onClick={() => setShowAddProject(true)}
            className="neobrutalist-button px-4 py-2 rounded-lg"
          >
            create project
          </button>
        </div>
      )}

      {/* Add Project Modal */}
      {showAddProject && (
        <div className="project-creation-modal">
          <div className="modal-content p-4 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-sm font-semibold mb-3">create new project</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium mb-1">project title</label>
                <input
                  type="text"
                  value={newProject.title}
                  onChange={(e) => setNewProject(prev => ({ ...prev, title: e.target.value }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  placeholder="my awesome project..."
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">description</label>
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg h-20 resize-none"
                  placeholder="describe what your project does..."
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">institution / organization</label>
                <select
                  value={newProject.institution}
                  onChange={(e) => setNewProject(prev => ({ ...prev, institution: e.target.value }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                >
                  {institutionOptions.map(institution => (
                    <option key={institution} value={institution}>
                      {institution}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">type</label>
                  <select
                    value={newProject.type}
                    onChange={(e) => setNewProject(prev => ({ ...prev, type: e.target.value as any }))}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  >
                    {typeOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1">icon</label>
                  <select
                    value={newProject.icon}
                    onChange={(e) => setNewProject(prev => ({ ...prev, icon: e.target.value }))}
                    className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  >
                    {iconOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">priority</label>
                <select
                  value={newProject.priority}
                  onChange={(e) => setNewProject(prev => ({ ...prev, priority: e.target.value as any }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                >
                  <option value="low">low</option>
                  <option value="medium">medium</option>
                  <option value="high">high</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">technologies</label>
                <div className="max-h-32 overflow-y-auto border-2 border-[var(--border)] rounded-lg p-2">
                  <div className="flex flex-wrap gap-1">
                    {commonTechnologies.map(tech => (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => toggleTechnology(tech)}
                        className={`px-2 py-1 rounded text-xs transition-colors ${
                          newProject.technologies.includes(tech)
                            ? 'bg-[var(--accent)] text-white'
                            : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
                        }`}
                      >
                        {tech}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">github url (optional)</label>
                <input
                  type="url"
                  value={newProject.githubUrl}
                  onChange={(e) => setNewProject(prev => ({ ...prev, githubUrl: e.target.value }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  placeholder="https://github.com/username/repo"
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">live url (optional)</label>
                <input
                  type="url"
                  value={newProject.liveUrl}
                  onChange={(e) => setNewProject(prev => ({ ...prev, liveUrl: e.target.value }))}
                  className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                  placeholder="https://myproject.com"
                />
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={handleAddProject}
                className="neobrutalist-button flex-1 py-2 rounded-lg"
                disabled={!newProject.title.trim() || !newProject.description.trim()}
              >
                create project
              </button>
              <button
                onClick={() => setShowAddProject(false)}
                className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
              >
                cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Project Modal */}
      {showEditProject && (
        <EditProjectModal project={projects.find(p => p.id === showEditProject)!} />
      )}
    </div>
  );
};