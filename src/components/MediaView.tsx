import React, { useState } from 'react';
import { Plus, Star, Clock, CheckCircle, Play, Pause, Search, Filter, Calendar, Edit3, Trash2, ChevronDown, RotateCcw, ArrowLeft, MessageCircle, User } from 'lucide-react';
import { MediaItem, MediaType, MediaStatus } from '../types';
import { format } from 'date-fns';

interface MediaViewProps {
  mediaItems: MediaItem[];
  isOwnProfile: boolean;
  onAddMedia?: (media: Omit<MediaItem, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateMedia?: (id: string, updates: Partial<MediaItem>) => void;
  onDeleteMedia?: (id: string) => void;
}

const statusLabels = {
  'watching': 'currently watching',
  'completed': 'finished',
  'plan-to-watch': 'on my wishlist / reading list',
  'on-hold': 'paused',
  'dropped': 'dropped'
};

const statusColors = {
  'watching': 'var(--info)',
  'completed': 'var(--success)',
  'plan-to-watch': 'var(--warning)',
  'on-hold': 'var(--accent)',
  'dropped': 'var(--danger)'
};

const streamingPlatforms = [
  'netflix', 'hulu', 'disney+', 'amazon prime', 'hbo max', 'apple tv+', 
  'paramount+', 'peacock', 'crunchyroll', 'funimation', 'youtube', 'other'
];

const mediaSections = [
  { type: 'movies', label: 'movies', color: 'var(--info)', icon: '🎬' },
  { type: 'tv-shows', label: 'tv shows', color: 'var(--danger)', icon: '📺' },
  { type: 'music-artists', label: 'music artists', color: 'var(--accent)', icon: '🎵' },
  { type: 'books', label: 'books', color: 'var(--warning)', icon: '📚' },
  { type: 'podcasts', label: 'podcasts', color: '#E67E22', icon: '🎧' },
  { type: 'video-games', label: 'video games', color: 'var(--success)', icon: '🎮' }
];

export const MediaView: React.FC<MediaViewProps> = ({
  mediaItems,
  isOwnProfile,
  onAddMedia,
  onUpdateMedia,
  onDeleteMedia
}) => {
  const [activeStatus, setActiveStatus] = useState<MediaStatus>('watching'); // Default to 'watching'
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<MediaItem | null>(null);
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set());

  const filteredItems = mediaItems.filter(item => item.status === activeStatus);

  const getItemsByStatus = (status: MediaStatus) => {
    return mediaItems.filter(item => item.status === status);
  };

  const getItemsByType = (type: string) => {
    // Map section types to actual media types
    const typeMapping: { [key: string]: MediaType[] } = {
      'movies': ['movie', 'film'],
      'tv-shows': ['tv-show'],
      'podcasts': ['podcast'],
      'books': ['book']
    };
    
    const mediaTypes = typeMapping[type] || [];
    return mediaItems.filter(item => mediaTypes.includes(item.type));
  };

  const getTypeEmoji = (type: MediaType) => {
    switch (type) {
      case 'movie': return '🎬';
      case 'film': return '🎭';
      case 'podcast': return '🎧';
      case 'tv-show': return '📺';
      case 'book': return '📚';
      default: return '📱';
    }
  };

  const toggleSection = (sectionType: string) => {
    const newCollapsed = new Set(collapsedSections);
    if (newCollapsed.has(sectionType)) {
      newCollapsed.delete(sectionType);
    } else {
      newCollapsed.add(sectionType);
    }
    setCollapsedSections(newCollapsed);
  };

  const getRecentReviews = () => {
    return mediaItems
      .filter(item => item.review && item.review.trim() !== '')
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 5);
  };

  const MovieDetailPage = ({ movie }: { movie: MediaItem }) => {
    const [newReview, setNewReview] = useState('');
    
    return (
      <div className="space-y-4">
        {/* Header with back button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSelectedMovie(null)}
            className="neobrutalist-button p-2 rounded-lg"
          >
            <ArrowLeft size={16} />
          </button>
          <h3 className="text-lg font-bold">{movie.title}</h3>
        </div>

        {/* Movie poster and details */}
        <div className="neobrutalist-card p-4 rounded-lg">
          <div className="flex gap-4">
            <div className="w-32 h-48 bg-gray-200 rounded border-2 border-[var(--text-primary)] flex items-center justify-center text-4xl">
              {movie.poster ? (
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full h-full object-cover rounded"
                />
              ) : (
                getTypeEmoji(movie.type)
              )}
            </div>
            
            <div className="flex-1 space-y-3">
              <div>
                <h2 className="text-xl font-bold mb-2">{movie.title}</h2>
                <div className="flex flex-wrap gap-2 text-sm text-[var(--text-secondary)]">
                  {movie.year && <span>{movie.year}</span>}
                  {movie.director && <span>• directed by {movie.director}</span>}
                  {movie.runtime && <span>• {movie.runtime} min</span>}
                </div>
              </div>

              {movie.genre && movie.genre.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {movie.genre.map(genre => (
                    <span
                      key={genre}
                      className="px-2 py-1 bg-[var(--accent)]/10 text-[var(--accent)] rounded text-xs"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              )}

              {movie.plot && (
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {movie.plot}
                </p>
              )}

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < (movie.rating || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                    />
                  ))}
                  <span className="text-sm text-[var(--text-secondary)] ml-2">
                    {movie.rating}/10
                  </span>
                </div>
                
                <span 
                  className="px-3 py-1 rounded-full text-xs font-medium text-white"
                  style={{ backgroundColor: statusColors[movie.status] }}
                >
                  {statusLabels[movie.status]}
                </span>
              </div>

              {movie.cast && movie.cast.length > 0 && (
                <div>
                  <h4 className="font-medium text-sm mb-1">cast</h4>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {movie.cast.join(', ')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* User's review */}
        {movie.review && (
          <div className="neobrutalist-card p-4 rounded-lg">
            <h4 className="font-medium text-sm mb-2">my review</h4>
            <blockquote className="text-sm italic text-[var(--text-secondary)] border-l-4 border-[var(--accent)] pl-3">
              "{movie.review}"
            </blockquote>
            <div className="flex items-center gap-2 mt-2 text-xs text-[var(--text-secondary)]">
              <User size={12} />
              <span>thatgirlfromnewyorkcity</span>
              {movie.endDate && (
                <span>• {format(movie.endDate, 'dd MMM yyyy')}</span>
              )}
            </div>
          </div>
        )}

        {/* Reviews section */}
        <div className="neobrutalist-card p-4 rounded-lg">
          <h4 className="font-medium text-sm mb-3">reviews</h4>
          
          {/* Mock review */}
          <div className="space-y-3">
            <div className="border-b border-[var(--border)] pb-3">
              <div className="flex items-start gap-3">
                <img
                  src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="annecrypted"
                  className="w-8 h-8 rounded-full border border-[var(--text-primary)]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">annecrypted</span>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mb-2">
                    lorem ipsum dolor sit amet, consectetur adipiscing elit. mauris nec justo ornare, 
                    molestie nisl quis, dictum mi. sed blandit ligula erat, ut lacinia lectus.
                  </p>
                  <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)]">
                    <span>27 june</span>
                    <button className="flex items-center gap-1 hover:text-[var(--text-primary)]">
                      <MessageCircle size={12} />
                      <span>reply</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Add review form */}
            {isOwnProfile && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newReview}
                  onChange={(e) => setNewReview(e.target.value)}
                  placeholder="leave a review..."
                  className="neobrutalist-input flex-1 px-3 py-2 rounded-lg text-sm"
                />
                <button
                  onClick={() => {
                    if (newReview.trim()) {
                      // Handle adding review
                      setNewReview('');
                    }
                  }}
                  className="neobrutalist-button px-4 py-2 rounded-lg text-sm"
                >
                  post
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Recent activity */}
        <div className="neobrutalist-card p-4 rounded-lg">
          <h4 className="font-medium text-sm mb-3">recent activity</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-2 h-2 bg-[var(--accent)] rounded-full"></div>
              <span className="text-[var(--text-secondary)]">
                rated {movie.rating}/10 stars • {movie.endDate ? format(movie.endDate, 'dd MMM') : 'recently'}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-[var(--text-secondary)]">
                marked as completed • {movie.endDate ? format(movie.endDate, 'dd MMM') : 'recently'}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const AddMediaModal = () => {
    const [formData, setFormData] = useState<Partial<MediaItem & { streamingPlatform: string; isRewatch: boolean }>>({
      title: '',
      type: 'movie',
      status: 'plan-to-watch',
      rating: undefined,
      review: '',
      genre: [],
      streamingPlatform: '',
      isRewatch: false
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (formData.title && onAddMedia) {
        const { streamingPlatform, isRewatch, ...mediaData } = formData;
        onAddMedia({
          ...mediaData,
          userId: '1' // Current user
        } as Omit<MediaItem, 'id' | 'createdAt' | 'updatedAt'>);
        setShowAddModal(false);
        setFormData({
          title: '',
          type: 'movie',
          status: 'plan-to-watch',
          rating: undefined,
          review: '',
          genre: [],
          streamingPlatform: '',
          isRewatch: false
        });
      }
    };

    if (!showAddModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="neobrutalist-card p-4 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold">tracker popup for film/tv shows, books, podcasts & documentaries</h3>
            <button
              onClick={() => setShowAddModal(false)}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              ×
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <select
                value={formData.type || 'movie'}
                onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as MediaType }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                <option value="">select the type of media</option>
                <option value="movie">movie</option>
                <option value="film">film</option>
                <option value="tv-show">tv show</option>
                <option value="podcast">podcast</option>
                <option value="book">book</option>
              </select>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--text-secondary)]" size={16} />
              <input
                type="text"
                value={formData.title || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className="neobrutalist-input w-full pl-10 pr-4 py-2 rounded-lg"
                placeholder=""
                required
              />
            </div>

            <div className="flex gap-2">
              <select
                value={formData.status || 'plan-to-watch'}
                onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as MediaStatus }))}
                className="neobrutalist-input flex-1 px-3 py-2 rounded-lg"
              >
                <option value="">status</option>
                <option value="watching">watching</option>
                <option value="completed">completed</option>
                <option value="plan-to-watch">plan to watch</option>
                <option value="on-hold">on hold</option>
                <option value="dropped">dropped</option>
              </select>
              
              <select
                className="neobrutalist-input flex-1 px-3 py-2 rounded-lg"
                style={{ backgroundColor: 'var(--warning)' }}
              >
                <option>genre</option>
              </select>
              
              <div className="flex items-center gap-1">
                {Array.from({ length: 10 }, (_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={`cursor-pointer ${
                      formData.rating && i < formData.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                    }`}
                    onClick={() => setFormData(prev => ({ ...prev, rating: i + 1 }))}
                  />
                ))}
              </div>
            </div>

            <textarea
              value={formData.review || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, review: e.target.value }))}
              className="neobrutalist-input w-full px-3 py-2 rounded-lg h-20 resize-none"
              placeholder="why did you rate this movie [two] stars? what were are thoughts on this film? what was the part you liked the most? and the least?"
            />

            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="season / episode no."
                className="neobrutalist-input flex-1 px-3 py-2 rounded-lg"
              />
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, isRewatch: !prev.isRewatch }))}
                className={`p-2 rounded-lg border-2 border-[var(--text-primary)] transition-colors ${
                  formData.isRewatch ? 'bg-[var(--accent)] text-white' : 'bg-transparent'
                }`}
                title="toggle rewatch"
              >
                <RotateCcw size={16} />
              </button>
              <select 
                value={formData.streamingPlatform || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, streamingPlatform: e.target.value }))}
                className="neobrutalist-input px-3 py-2 rounded-lg"
              >
                <option value="">how</option>
                {streamingPlatforms.map(platform => (
                  <option key={platform} value={platform}>
                    {platform}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="neobrutalist-button px-4 py-2 rounded-lg"
              >
                save
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // If a movie is selected, show the detail page
  if (selectedMovie) {
    return <MovieDetailPage movie={selectedMovie} />;
  }

  return (
    <div className="space-y-3">
      {/* Header with single Add button */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">logging media consumption (books, films, tv shows, podcasts)</h3>
        {isOwnProfile && (
          <button
            onClick={() => setShowAddModal(true)}
            className="neobrutalist-button px-3 py-2 rounded-lg flex items-center gap-2"
            style={{ backgroundColor: 'var(--warning)' }}
          >
            track
          </button>
        )}
      </div>

      {/* Status Filter Buttons - Responsive and compact */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(statusLabels).map(([status, label]) => {
          const count = getItemsByStatus(status as MediaStatus).length;
          return (
            <button
              key={status}
              onClick={() => setActiveStatus(status as MediaStatus)}
              className={`media-status-filter ${activeStatus === status ? 'active' : ''}`}
              style={{
                backgroundColor: activeStatus === status ? statusColors[status as MediaStatus] : undefined,
                borderColor: activeStatus === status ? statusColors[status as MediaStatus] : undefined
              }}
            >
              {label} ({count})
            </button>
          );
        })}
      </div>

      {/* Media Gallery - Poster only view */}
      <div className="media-gallery-grid">
        {filteredItems.length === 0 ? (
          <div className="col-span-full neobrutalist-card p-6 rounded-lg text-center">
            <p className="text-[var(--text-secondary)] text-xs">
              no {statusLabels[activeStatus]} items.
            </p>
            {isOwnProfile && (
              <button
                onClick={() => setShowAddModal(true)}
                className="neobrutalist-button px-3 py-2 rounded-lg mt-3"
              >
                add your first item
              </button>
            )}
          </div>
        ) : (
          filteredItems.map(item => (
            <div
              key={item.id}
              className="media-item-card media-item-poster-only"
              onClick={() => setSelectedMovie(item)}
            >
              {item.poster ? (
                <img
                  src={item.poster}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl bg-gray-100">
                  {getTypeEmoji(item.type)}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Recent Reviews Section */}
      <div className="neobrutalist-card p-4 rounded-lg">
        <h3 className="text-sm font-semibold mb-3">recent reviews</h3>
        <div className="space-y-3">
          {getRecentReviews().length === 0 ? (
            <p className="text-[var(--text-secondary)] text-xs italic text-center py-4">
              no reviews written yet
            </p>
          ) : (
            getRecentReviews().map(item => (
              <div key={item.id} className="border-b border-[var(--border)] pb-3 last:border-b-0">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-16 bg-gray-200 rounded border border-[var(--text-primary)] flex items-center justify-center text-lg flex-shrink-0">
                    {item.poster ? (
                      <img
                        src={item.poster}
                        alt={item.title}
                        className="w-full h-full object-cover rounded"
                      />
                    ) : (
                      getTypeEmoji(item.type)
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-sm truncate">{item.title}</h4>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className={i < (item.rating || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                      {item.review}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-[var(--text-secondary)]">
                      <span>{item.type}</span>
                      {item.endDate && (
                        <span>• {format(item.endDate, 'MMM dd, yyyy')}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Media Sections */}
      <div className="space-y-3">
        {mediaSections.map(section => {
          const isCollapsed = collapsedSections.has(section.type);
          const sectionItems = getItemsByType(section.type);
          
          return (
            <div key={section.type} className="media-section-container">
              <div 
                className={`media-section-header`}
                style={{ backgroundColor: section.color }}
                onClick={() => toggleSection(section.type)}
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{section.icon}</span>
                  <span>{section.label} ({sectionItems.length})</span>
                </div>
                <ChevronDown 
                  size={20} 
                  className={`transform transition-transform ${isCollapsed ? '' : 'rotate-180'}`}
                />
              </div>
              
              {!isCollapsed && (
                <div className="media-section-content">
                  {sectionItems.length === 0 ? (
                    <p className="text-xs text-[var(--text-secondary)] italic text-center py-4">
                      no {section.label} tracked yet
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                      {sectionItems.map(item => (
                        <div
                          key={item.id}
                          className="media-item-card cursor-pointer"
                          onClick={() => setSelectedMovie(item)}
                        >
                          {item.poster ? (
                            <img
                              src={item.poster}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-2xl bg-gray-100">
                              {getTypeEmoji(item.type)}
                            </div>
                          )}
                          <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white p-1">
                            <p className="text-xs font-medium truncate">{item.title}</p>
                            {item.rating && (
                              <div className="flex items-center gap-1">
                                <Star size={8} className="text-yellow-400 fill-current" />
                                <span className="text-xs">{item.rating}/10</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <AddMediaModal />
    </div>
  );
};