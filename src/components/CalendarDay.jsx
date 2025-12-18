import React from 'react';
import { getEventsForDate, detectOverlappingEvents } from '../utils/dateUtils';
import EventCard from './EventCard';

const CalendarDay = ({ day, events, onEventClick, onDayClick, onEventDelete }) => {
  const dayEvents = getEventsForDate(events, day.fullDate);
  const overlappingEvents = detectOverlappingEvents(events, day.fullDate);
  const hasOverlap = overlappingEvents.length > 0;
  
  const dayClasses = `
    calendar-day
    ${day.isToday ? 'current-day ring-2 ring-primary-500' : ''}
    ${!day.isCurrentMonth ? 'other-month' : ''}
  `;
  
  const handleDayClick = (e) => {
    // Only trigger day click if not clicking on an event
    if (e.target.closest('.event-card')) {
      return;
    }
    onDayClick(day);
  };
  
  return (
    <div className={dayClasses} onClick={handleDayClick} style={{ cursor: 'pointer' }}>
      <div className="flex items-center justify-between mb-2">
        <span className={`
          text-sm font-semibold
          ${day.isToday ? 'bg-blue-600 text-white w-7 h-7 rounded-full flex items-center justify-center' : ''}
          ${!day.isCurrentMonth ? 'text-gray-400' : 'text-gray-900'}
        `}>
          {day.dayNumber}
        </span>
        
        {hasOverlap && (
          <div className="relative group">
            <svg 
              className="w-4 h-4 text-amber-500 cursor-help" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <div className="absolute right-0 top-6 hidden group-hover:block z-10 w-48 p-2 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded shadow-lg">
              Overlapping events detected
            </div>
          </div>
        )}
      </div>
      
      <div className="space-y-1 flex-1">
        {dayEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            isOverlapping={overlappingEvents.some(e => e.id === event.id)}
            onClick={() => onEventClick(event)}
            onDelete={onEventDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default CalendarDay;
