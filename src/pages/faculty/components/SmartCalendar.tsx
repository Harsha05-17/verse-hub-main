import React, { useState } from 'react';
import { Calendar, CalendarEvent } from '../../../components/ui/calendar';
import { Button } from '../../../components/ui/button';

interface SmartCalendarProps {
  events: CalendarEvent[];
}

const SmartCalendar: React.FC<SmartCalendarProps> = ({ events }) => {
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  return (
    <div className="shadow-lg">
      <div className="font-bold text-lg mb-2">Smart Calendar</div>
      <Calendar
        events={events}
        onEventClick={event => setSelectedEvent(event)}
        eventColorKey="color"
      />
      {selectedEvent && (
        <div className="mt-4 p-3 border rounded bg-muted/30">
          <div className="font-bold mb-1">{selectedEvent.title}</div>
          <div className="text-xs mb-1">{selectedEvent.date} ({selectedEvent.type})</div>
          <div>{selectedEvent.details}</div>
          <Button size="sm" className="mt-2" onClick={() => setSelectedEvent(null)}>Close</Button>
        </div>
      )}
    </div>
  );
};

export default SmartCalendar;
