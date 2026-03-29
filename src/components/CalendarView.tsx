import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Clock, MapPin, Bell, Users, Calendar as CalendarIcon, Edit3, Trash2, X } from 'lucide-react';
import { Task, TodoList, Event, CalendarView as CalendarViewType } from '../types';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isToday, addWeeks, subWeeks, startOfDay, endOfDay, addHours, setHours, setMinutes } from 'date-fns';

interface CalendarViewProps {
  tasks: Task[];
  lists: TodoList[];
  events: Event[];
  onAddEvent?: (event: Omit<Event, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateEvent?: (eventId: string, updates: Partial<Event>) => void;
  onDeleteEvent?: (eventId: string) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ 
  tasks, 
  lists, 
  events = [],
  onAddEvent,
  onUpdateEvent,
  onDeleteEvent
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewType, setViewType] = useState<CalendarViewType>('week');
  const [showEventModal, setShowEventModal] = useState(false);
  const [showEditEventModal, setShowEditEventModal] = useState<string | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<Date | null>(null);

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 0 });
  const weekEnd = endOfWeek(currentDate, { weekStartsOn: 0 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const timeSlots = Array.from({ length: 24 }, (_, i) => i);

  const getTasksForDay = (date: Date) => {
    return tasks.filter(task => 
      task.dueDate && isSameDay(task.dueDate, date)
    );
  };

  const getEventsForDay = (date: Date) => {
    return events.filter(event => 
      isSameDay(event.startTime, date)
    );
  };

  const getEventsForTimeSlot = (date: Date, hour: number) => {
    const slotStart = setHours(setMinutes(date, 0), hour);
    const slotEnd = addHours(slotStart, 1);
    
    return events.filter(event => {
      const eventStart = event.startTime;
      const eventEnd = event.endTime;
      
      return (
        isSameDay(eventStart, date) &&
        ((eventStart >= slotStart && eventStart < slotEnd) ||
         (eventEnd > slotStart && eventEnd <= slotEnd) ||
         (eventStart <= slotStart && eventEnd >= slotEnd))
      );
    });
  };

  const getListColor = (listId: string) => {
    const list = lists.find(l => l.id === listId);
    return list?.color || '#10b981';
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      return direction === 'prev' ? subWeeks(prev, 1) : addWeeks(prev, 1);
    });
  };

  const handleTimeSlotClick = (date: Date, hour: number) => {
    const timeSlot = setHours(setMinutes(date, 0), hour);
    setSelectedTimeSlot(timeSlot);
    setShowEventModal(true);
  };

  const handleEditEvent = (eventId: string, updates: Partial<Event>) => {
    if (onUpdateEvent) {
      onUpdateEvent(eventId, updates);
    }
    setShowEditEventModal(null);
  };

  const handleDeleteEvent = (eventId: string) => {
    if (onDeleteEvent) {
      onDeleteEvent(eventId);
    }
    setShowEditEventModal(null);
  };

  const EditEventModal = ({ event }: { event: Event }) => {
    const [editData, setEditData] = useState({
      title: event.title,
      description: event.description || '',
      startTime: event.startTime,
      endTime: event.endTime,
      type: event.type,
      color: event.color || '#3b82f6',
      location: event.location || '',
      hasAlarm: event.hasAlarm,
      alarmMinutes: event.alarmMinutes || 15
    });

    const handleSave = () => {
      handleEditEvent(event.id, editData);
    };

    return (
      <div className="calendar-edit-modal">
        <div className="neobrutalist-card p-4 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold">edit event</h3>
            <button
              onClick={() => setShowEditEventModal(null)}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              <X size={16} />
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
              <label className="block text-xs font-medium mb-1">description</label>
              <textarea
                value={editData.description}
                onChange={(e) => setEditData(prev => ({ ...prev, description: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg h-16 resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">start time</label>
                <input
                  type="datetime-local"
                  value={format(editData.startTime, "yyyy-MM-dd'T'HH:mm")}
                  onChange={(e) => setEditData(prev => ({ ...prev, startTime: new Date(e.target.value) }))}
                  className="neobrutalist-input w-full px-2 py-2 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">end time</label>
                <input
                  type="datetime-local"
                  value={format(editData.endTime, "yyyy-MM-dd'T'HH:mm")}
                  onChange={(e) => setEditData(prev => ({ ...prev, endTime: new Date(e.target.value) }))}
                  className="neobrutalist-input w-full px-2 py-2 rounded-lg text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">type</label>
              <select
                value={editData.type}
                onChange={(e) => setEditData(prev => ({ ...prev, type: e.target.value as 'meeting' | 'task' | 'reminder' }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                <option value="meeting">meeting</option>
                <option value="task">task</option>
                <option value="reminder">reminder</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">location</label>
              <input
                type="text"
                value={editData.location}
                onChange={(e) => setEditData(prev => ({ ...prev, location: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="editHasAlarm"
                checked={editData.hasAlarm}
                onChange={(e) => setEditData(prev => ({ ...prev, hasAlarm: e.target.checked }))}
                className="w-3 h-3"
              />
              <label htmlFor="editHasAlarm" className="text-xs font-medium">enable alarm</label>
              {editData.hasAlarm && (
                <select
                  value={editData.alarmMinutes}
                  onChange={(e) => setEditData(prev => ({ ...prev, alarmMinutes: parseInt(e.target.value) }))}
                  className="neobrutalist-input px-2 py-1 rounded text-xs"
                >
                  <option value={5}>5 min before</option>
                  <option value={10}>10 min before</option>
                  <option value={15}>15 min before</option>
                  <option value={30}>30 min before</option>
                  <option value={60}>1 hour before</option>
                </select>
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
              onClick={() => setShowEditEventModal(null)}
              className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors"
            >
              cancel
            </button>
            <button
              onClick={() => {
                if (confirm('Are you sure you want to delete this event?')) {
                  handleDeleteEvent(event.id);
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

  const EventModal = () => {
    const [eventData, setEventData] = useState({
      title: '',
      description: '',
      startTime: selectedTimeSlot || new Date(),
      endTime: selectedTimeSlot ? addHours(selectedTimeSlot, 1) : addHours(new Date(), 1),
      type: 'meeting' as const,
      color: '#3b82f6',
      location: '',
      hasAlarm: true,
      alarmMinutes: 15
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (onAddEvent && eventData.title.trim()) {
        onAddEvent({
          ...eventData,
          userId: '1' // Current user
        });
        setShowEventModal(false);
        setEventData({
          title: '',
          description: '',
          startTime: selectedTimeSlot || new Date(),
          endTime: selectedTimeSlot ? addHours(selectedTimeSlot, 1) : addHours(new Date(), 1),
          type: 'meeting',
          color: '#3b82f6',
          location: '',
          hasAlarm: true,
          alarmMinutes: 15
        });
      }
    };

    if (!showEventModal) return null;

    return (
      <div className="calendar-event-modal">
        <div className="neobrutalist-card p-4 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
          <h3 className="text-sm font-semibold mb-3">schedule event</h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-medium mb-1">title</label>
              <input
                type="text"
                value={eventData.title}
                onChange={(e) => setEventData(prev => ({ ...prev, title: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                placeholder="event title..."
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">description</label>
              <textarea
                value={eventData.description}
                onChange={(e) => setEventData(prev => ({ ...prev, description: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg h-16 resize-none"
                placeholder="event description..."
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">start time</label>
                <input
                  type="datetime-local"
                  value={format(eventData.startTime, "yyyy-MM-dd'T'HH:mm")}
                  onChange={(e) => setEventData(prev => ({ ...prev, startTime: new Date(e.target.value) }))}
                  className="neobrutalist-input w-full px-2 py-2 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">end time</label>
                <input
                  type="datetime-local"
                  value={format(eventData.endTime, "yyyy-MM-dd'T'HH:mm")}
                  onChange={(e) => setEventData(prev => ({ ...prev, endTime: new Date(e.target.value) }))}
                  className="neobrutalist-input w-full px-2 py-2 rounded-lg text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">type</label>
              <select
                value={eventData.type}
                onChange={(e) => setEventData(prev => ({ ...prev, type: e.target.value as 'meeting' | 'task' | 'reminder' }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
              >
                <option value="meeting">meeting</option>
                <option value="task">task</option>
                <option value="reminder">reminder</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">location</label>
              <input
                type="text"
                value={eventData.location}
                onChange={(e) => setEventData(prev => ({ ...prev, location: e.target.value }))}
                className="neobrutalist-input w-full px-3 py-2 rounded-lg"
                placeholder="meeting location or link..."
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="hasAlarm"
                checked={eventData.hasAlarm}
                onChange={(e) => setEventData(prev => ({ ...prev, hasAlarm: e.target.checked }))}
                className="w-3 h-3"
              />
              <label htmlFor="hasAlarm" className="text-xs font-medium">enable alarm</label>
              {eventData.hasAlarm && (
                <select
                  value={eventData.alarmMinutes}
                  onChange={(e) => setEventData(prev => ({ ...prev, alarmMinutes: parseInt(e.target.value) }))}
                  className="neobrutalist-input px-2 py-1 rounded text-xs"
                >
                  <option value={5}>5 min before</option>
                  <option value={10}>10 min before</option>
                  <option value={15}>15 min before</option>
                  <option value={30}>30 min before</option>
                  <option value={60}>1 hour before</option>
                </select>
              )}
            </div>

            <div className="flex gap-2 pt-3">
              <button
                type="submit"
                className="neobrutalist-button flex-1 py-2 rounded-lg font-semibold"
              >
                schedule event
              </button>
              <button
                type="button"
                onClick={() => setShowEventModal(false)}
                className="flex-1 py-2 border-2 border-[var(--text-primary)] rounded-lg hover:bg-gray-100 transition-colors font-semibold"
              >
                cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <h2 className="text-lg font-bold">calendar</h2>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setViewType('week')}
              className={`px-2 py-1 rounded-lg text-xs font-medium transition-colors ${
                viewType === 'week' 
                  ? 'bg-[var(--accent)] text-white' 
                  : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
              }`}
            >
              week
            </button>
            <button
              onClick={() => setViewType('month')}
              className={`px-2 py-1 rounded-lg text-xs font-medium transition-colors ${
                viewType === 'month' 
                  ? 'bg-[var(--accent)] text-white' 
                  : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
              }`}
            >
              month
            </button>
          </div>
          <button
            onClick={() => setShowEventModal(true)}
            className="neobrutalist-button px-3 py-2 rounded-lg flex items-center gap-1"
          >
            <Plus size={12} />
            <span className="hidden sm:inline text-xs">new event</span>
          </button>
        </div>
      </div>

      {/* Week Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigateWeek('prev')}
          className="neobrutalist-button p-2 rounded-lg"
        >
          <ChevronLeft size={16} />
        </button>
        <h3 className="text-sm font-semibold">
          {format(weekStart, 'MMM dd')} - {format(weekEnd, 'MMM dd, yyyy')}
        </h3>
        <button
          onClick={() => navigateWeek('next')}
          className="neobrutalist-button p-2 rounded-lg"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Responsive Weekly Calendar Grid */}
      <div className="neobrutalist-card p-2 rounded-lg overflow-x-auto">
        <div className="min-w-[600px]">
          {/* Day Headers */}
          <div className="grid grid-cols-8 gap-1 mb-3">
            <div className="text-center font-semibold text-[var(--text-secondary)] py-2 text-xs">
              time
            </div>
            {weekDays.map(day => (
              <div key={day.toISOString()} className={`text-center font-semibold py-2 rounded-lg ${
                isToday(day) ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-primary)]'
              }`}>
                <div className="text-xs">{format(day, 'EEE')}</div>
                <div className={`text-sm ${isToday(day) ? 'font-bold' : ''}`}>
                  {format(day, 'd')}
                </div>
              </div>
            ))}
          </div>

          {/* Time Grid */}
          <div className="space-y-1">
            {timeSlots.map(hour => (
              <div key={hour} className="grid grid-cols-8 gap-1">
                <div className="text-xs text-[var(--text-secondary)] py-2 text-center">
                  {format(setHours(new Date(), hour), 'HH:mm')}
                </div>
                {weekDays.map(day => {
                  const dayEvents = getEventsForTimeSlot(day, hour);
                  return (
                    <div
                      key={`${day.toISOString()}-${hour}`}
                      className="calendar-time-slot border border-[var(--border)] rounded cursor-pointer hover:bg-gray-50 transition-colors relative p-1"
                      onClick={() => handleTimeSlotClick(day, hour)}
                    >
                      {dayEvents.map(event => (
                        <div
                          key={event.id}
                          className="text-xs p-1 rounded mb-1 text-white font-medium truncate cursor-pointer relative group"
                          style={{ backgroundColor: event.color }}
                          title={`${event.title} - ${format(event.startTime, 'HH:mm')} to ${format(event.endTime, 'HH:mm')}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowEditEventModal(event.id);
                          }}
                        >
                          <div className="flex items-center gap-1">
                            {event.hasAlarm && <Bell size={8} />}
                            <span className="truncate">{event.title}</span>
                          </div>
                          <button
                            className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-black bg-opacity-50 rounded-full p-0.5"
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowEditEventModal(event.id);
                            }}
                          >
                            <Edit3 size={8} />
                          </button>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Today's Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Today's Events */}
        <div className="neobrutalist-card p-4 rounded-lg">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <CalendarIcon size={16} />
            today's events
          </h3>
          <div className="space-y-2">
            {getEventsForDay(new Date()).length === 0 ? (
              <p className="text-[var(--text-secondary)] text-center py-3 text-xs">
                no events scheduled for today
              </p>
            ) : (
              getEventsForDay(new Date())
                .sort((a, b) => a.startTime.getTime() - b.startTime.getTime())
                .map(event => (
                  <div key={event.id} className="p-2 bg-gray-50 rounded-lg border-l-4 relative group" style={{ borderLeftColor: event.color }}>
                    <button
                      onClick={() => setShowEditEventModal(event.id)}
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-200 rounded"
                    >
                      <Edit3 size={12} />
                    </button>
                    <div className="flex items-start justify-between pr-8">
                      <div className="flex-1">
                        <h4 className="font-medium text-xs">{event.title}</h4>
                        {event.description && (
                          <p className="text-xs text-[var(--text-secondary)] mt-1">
                            {event.description}
                          </p>
                        )}
                        <div className="flex items-center gap-3 mt-1 text-xs text-[var(--text-secondary)]">
                          <div className="flex items-center gap-1">
                            <Clock size={10} />
                            {format(event.startTime, 'HH:mm')} - {format(event.endTime, 'HH:mm')}
                          </div>
                          {event.location && (
                            <div className="flex items-center gap-1">
                              <MapPin size={10} />
                              {event.location}
                            </div>
                          )}
                          {event.hasAlarm && (
                            <div className="flex items-center gap-1">
                              <Bell size={10} />
                              {event.alarmMinutes}min
                            </div>
                          )}
                        </div>
                      </div>
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: event.color }}
                      />
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>

        {/* Today's Tasks */}
        <div className="neobrutalist-card p-4 rounded-lg">
          <h3 className="text-sm font-semibold mb-3">today's tasks</h3>
          <div className="space-y-2">
            {getTasksForDay(new Date()).length === 0 ? (
              <p className="text-[var(--text-secondary)] text-center py-3 text-xs">
                no tasks due today
              </p>
            ) : (
              getTasksForDay(new Date()).map(task => {
                const list = lists.find(l => l.id === task.listId);
                return (
                  <div key={task.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: getListColor(task.listId) }}
                    />
                    <div className="flex-1">
                      <span className={`text-xs ${task.completed ? 'line-through opacity-60' : ''}`}>
                        {task.title}
                      </span>
                      <div className="text-xs text-[var(--text-secondary)]">
                        {list?.title}
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded border border-[var(--text-primary)] flex items-center justify-center ${
                      task.completed ? 'bg-[var(--accent)] text-white' : 'bg-transparent'
                    }`}>
                      {task.completed && '✓'}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      <EventModal />
      {showEditEventModal && (
        <EditEventModal event={events.find(e => e.id === showEditEventModal)!} />
      )}
    </div>
  );
};