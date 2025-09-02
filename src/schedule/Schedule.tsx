import { type ReactElement, useEffect } from 'react';
import { useRef } from 'react';
import { createCalendar, destroyCalendar, DayGrid } from '@event-calendar/core';
import type { Calendar } from '@event-calendar/core';
import { mockEventData } from './mockEventData.s.ts';
import '@event-calendar/core/index.css';

export const Schedule = (): ReactElement => {
  const calendarTargetRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<Calendar>(null);

  useEffect(() => {
    if (!calendarTargetRef.current) {
      throw new Error('calendarTargetRef is not defined');
    }

    calendarRef.current = createCalendar(calendarTargetRef.current, [DayGrid], {
      view: 'dayGridMonth',
      events: mockEventData,
    });

    return () => {
      if (calendarRef.current) {
        // eslint-disable-next-line @typescript-eslint/no-floating-promises
        destroyCalendar(calendarRef.current);
      }
    };
  }, []);

  return <div ref={calendarTargetRef} className='schedule-component' />;
};
