import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import CalendarHeader from './components/CalendarHeader';
import CalendarGrid from './components/CalendarGrid';
import EventModal from './components/EventModal';
import CreateEventModal from './components/CreateEventModal';
import { getCalendarDays } from './utils/dateUtils';
import eventsData from './data/events.json';

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [events, setEvents] = useState([]);
  const [isCreatingEvent, setIsCreatingEvent] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  
  useEffect(() => {
    // Load events from JSON
    setEvents(eventsData);
  }, []);
  
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const calendarDays = getCalendarDays(year, month);
  
  const handlePrevMonth = () => {
    setCurrentDate(dayjs(currentDate).subtract(1, 'month').toDate());
  };
  
  const handleNextMonth = () => {
    setCurrentDate(dayjs(currentDate).add(1, 'month').toDate());
  };
  
  const handleToday = () => {
    setCurrentDate(new Date());
  };
  
  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };
  
  const handleCloseModal = () => {
    setSelectedEvent(null);
  };
  
  const handleDayClick = (day) => {
    setSelectedDate(day.fullDate);
    setIsCreatingEvent(true);
  };
  
  const handleCloseCreateModal = () => {
    setIsCreatingEvent(false);
    setSelectedDate(null);
  };
  
  const handleSaveEvent = (newEvent) => {
    setEvents(prevEvents => [...prevEvents, newEvent]);
  };
  
  const handleDeleteEvent = (eventId) => {
    setEvents(prevEvents => prevEvents.filter(event => event.id !== eventId));
    
    // Close the event modal if the deleted event is currently being viewed
    if (selectedEvent && selectedEvent.id === eventId) {
      setSelectedEvent(null);
    }
  };
  
  return (
    <div className="h-screen p-2 md:p-4 flex flex-col overflow-hidden">
      <div className="w-full h-full flex flex-col">
        <CalendarHeader
          currentDate={currentDate}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
          onToday={handleToday}
        />
        
        <CalendarGrid
          days={calendarDays}
          events={events}
          onEventClick={handleEventClick}
          onDayClick={handleDayClick}
          onEventDelete={handleDeleteEvent}
        />
        
        {selectedEvent && (
          <EventModal
            event={selectedEvent}
            onClose={handleCloseModal}
          />
        )}
        
        {isCreatingEvent && (
          <CreateEventModal
            date={selectedDate}
            onClose={handleCloseCreateModal}
            onSave={handleSaveEvent}
          />
        )}
      </div>
    </div>
  );
}

export default App;
