import React from 'react';

const EventCard = ({ event, isOverlapping, onClick, onDelete }) => {
  const handleDeleteClick = (e) => {
    e.stopPropagation();
    if (window.confirm(`Delete "${event.title}"?`)) {
      onDelete(event.id);
    }
  };

  return (
    <div
      className={`event-card p-1 rounded text-xs cursor-pointer ${isOverlapping ? 'ring-1 ring-amber-400' : ''}`}
      style={{ backgroundColor: event.color, color: '#fff' }}
      onClick={onClick}
    >
      <div className="flex justify-between items-center">
        <span className="truncate">{event.title}</span>
        <button 
          onClick={handleDeleteClick}
          className="opacity-70 hover:opacity-100 ml-1"
          title="Delete event"
        >
          ×
        </button>
      </div>
      <div className="text-[10px] opacity-80">{event.startTime}</div>
    </div>
  );
};

export default EventCard;
