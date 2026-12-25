import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export type CalendarEvent = {
  date: string;
  type: string;
  title: string;
  color?: string;
  details?: string;
};

export type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  events?: CalendarEvent[];
  onEventClick?: (event: CalendarEvent) => void;
  eventColorKey?: string;
};

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  events = [],
  onEventClick,
  eventColorKey = "color",
  ...props
}: CalendarProps) {
  const [selectedDay, setSelectedDay] = React.useState<Date | undefined>();
  const eventsByDate = React.useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    events.forEach((event) => {
      if (!map[event.date]) map[event.date] = [];
      map[event.date].push(event);
    });
    return map;
  }, [events]);

  const modifiers = {
    hasEvent: (date: Date) => {
      const key = date.toISOString().slice(0, 10);
      return Boolean(eventsByDate[key]);
    },
  };

  const renderDay = (dayProps: { date: Date }) => {
    const date = dayProps.date;
    const key = date.toISOString().slice(0, 10);
    const dayEvents = eventsByDate[key] || [];
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center">
        <span>{date.getDate()}</span>
        {dayEvents.length > 0 && (
          <div className="mt-0.5 flex gap-0.5">
            {dayEvents.slice(0, 3).map((event, index) => (
              <span
                key={index}
                className="inline-block h-2 w-2 rounded-full"
                style={{
                  background:
                    eventColorKey === "color"
                      ? event.color || "#6366f1"
                      : "#6366f1",
                }}
                title={event.title}
              />
            ))}
            {dayEvents.length > 3 && (
              <span className="ml-1 text-xs">+{dayEvents.length - 3}</span>
            )}
          </div>
        )}
      </div>
    );
  };

  const handleDayClick: NonNullable<
    React.ComponentProps<typeof DayPicker>["onDayClick"]
  > = (date, selected, event) => {
    setSelectedDay(date);
    props.onDayClick?.(date, selected, event);
  };

  const selectedKey = selectedDay
    ? selectedDay.toISOString().slice(0, 10)
    : undefined;
  const selectedEvents = selectedKey ? eventsByDate[selectedKey] || [] : [];

  return (
    <div>
      <DayPicker
        showOutsideDays={showOutsideDays}
        className={cn("p-3", className)}
        classNames={{
          months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
          month: "space-y-4",
          caption: "flex justify-center pt-1 relative items-center",
          caption_label: "text-sm font-medium",
          nav: "space-x-1 flex items-center",
          nav_button: cn(
            buttonVariants({ variant: "outline" }),
            "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
          ),
          nav_button_previous: "absolute left-1",
          nav_button_next: "absolute right-1",
          table: "w-full border-collapse space-y-1",
          head_row: "flex",
          head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
          row: "flex w-full mt-2",
          cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
          day: cn(
            buttonVariants({ variant: "ghost" }),
            "h-9 w-9 p-0 font-normal aria-selected:opacity-100"
          ),
          day_range_end: "day-range-end",
          day_selected:
            "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
          day_today: "bg-accent text-accent-foreground",
          day_outside:
            "day-outside text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
          day_disabled: "text-muted-foreground opacity-50",
          day_range_middle:
            "aria-selected:bg-accent aria-selected:text-accent-foreground",
          day_hidden: "invisible",
          ...classNames,
        }}
        components={{
          IconLeft: () => <ChevronLeft className="h-4 w-4" />,
          IconRight: () => <ChevronRight className="h-4 w-4" />,
          Day: renderDay,
        }}
        modifiers={modifiers}
        onDayClick={handleDayClick}
        {...props}
      />
      {selectedEvents.length > 0 && (
        <div className="mt-2 rounded border bg-muted/30 p-2">
          <div className="mb-1 font-semibold">Events on {selectedKey}:</div>
          <ul className="space-y-1">
            {selectedEvents.map((event, index) => (
              <li key={index} className="flex items-center gap-2">
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ background: event.color || "#6366f1" }}
                />
                <button
                  type="button"
                  className="cursor-pointer font-medium underline"
                  onClick={() => onEventClick?.(event)}
                >
                  {event.title}
                </button>
                {event.details && (
                  <span className="ml-2 text-xs text-muted-foreground">
                    {event.details}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

Calendar.displayName = "Calendar";

export { Calendar };
