import React from 'react';
import CalendarDay from './CalendarDay';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const CalendarGrid = ({ days, events, onEventClick, onDayClick, onEventDelete }) => {
  return (
    <div className="bg-white shadow-sm rounded-lg overflow-hidden flex-1 flex flex-col min-h-0">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200 flex-shrink-0">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="py-3 px-2 text-center text-sm font-semibold text-gray-700"
          >
            {day}
          </div>
        ))}
      </div>
      
      {/* Calendar days grid */}
      <div className="grid grid-cols-7 flex-1 auto-rows-fr overflow-auto">
        {days.map((day, index) => (
          <CalendarDay
            key={index}
            day={day}
            events={events}
            onEventClick={onEventClick}
            onDayClick={onDayClick}
            onEventDelete={onEventDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default CalendarGrid;
