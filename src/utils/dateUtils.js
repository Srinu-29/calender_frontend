import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

/**
 * Get all days to display in the calendar grid for a given month
 * Includes days from previous and next months to fill the grid
 */
export const getCalendarDays = (year, month) => {
  const firstDayOfMonth = dayjs(new Date(year, month, 1));
  const lastDayOfMonth = firstDayOfMonth.endOf('month');
  
  const startDate = firstDayOfMonth.startOf('week');
  const endDate = lastDayOfMonth.endOf('week');
  
  const days = [];
  let currentDate = startDate;
  
  while (currentDate.isBefore(endDate) || currentDate.isSame(endDate, 'day')) {
    days.push({
      date: currentDate.toDate(),
      isCurrentMonth: currentDate.month() === month,
      isToday: currentDate.isSame(dayjs(), 'day'),
      dayNumber: currentDate.date(),
      fullDate: currentDate.format('YYYY-MM-DD')
    });
    currentDate = currentDate.add(1, 'day');
  }
  
  return days;
};

/**
 * Check if two events overlap in time
 */
export const eventsOverlap = (event1, event2) => {
  if (event1.date !== event2.date) return false;
  
  const parseTime = (timeStr) => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  };
  
  const start1 = parseTime(event1.startTime);
  const end1 = parseTime(event1.endTime);
  const start2 = parseTime(event2.startTime);
  const end2 = parseTime(event2.endTime);
  
  return (start1 < end2 && end1 > start2);
};

/**
 * Get events for a specific date
 */
export const getEventsForDate = (events, date) => {
  return events.filter(event => event.date === date);
};

/**
 * Detect overlapping events for a specific date
 */
export const detectOverlappingEvents = (events, date) => {
  const dateEvents = getEventsForDate(events, date);
  const overlapping = [];
  
  for (let i = 0; i < dateEvents.length; i++) {
    for (let j = i + 1; j < dateEvents.length; j++) {
      if (eventsOverlap(dateEvents[i], dateEvents[j])) {
        if (!overlapping.find(e => e.id === dateEvents[i].id)) {
          overlapping.push(dateEvents[i]);
        }
        if (!overlapping.find(e => e.id === dateEvents[j].id)) {
          overlapping.push(dateEvents[j]);
        }
      }
    }
  }
  
  return overlapping;
};

/**
 * Format time for display
 */
export const formatTime = (timeStr) => {
  const [hours, minutes] = timeStr.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
};
