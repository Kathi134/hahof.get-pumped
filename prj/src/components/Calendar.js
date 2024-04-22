

import { Eventcalendar, setOptions, localeDe  } from '@mobiscroll/react';
import { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
// import '@mobiscroll/react/dist/css/mobiscroll.min.css';
import '../styles/custom-calendar.css';
import { nextWorkouts } from '../model/Schedule';
import { useUser } from '../context/UserContext';
import { secondsToHumanReadable } from '../extentions';
import { lazy } from 'react';
import { Loading } from './Loading';


setOptions({
  locale: localeDe,
  theme: 'ios',
  themeVariant: 'light'
});

export default function Calendar({className, schedule}) {
  const {user} = useUser();
  const [events, setEvents] = useState(nextWorkouts(schedule).map(convertToDisplayableEvent));

  useEffect(() => {
    setEvents(nextWorkouts(schedule).map(convertToDisplayableEvent))
  }, [schedule])

  const myView = useMemo(() => ({
    calendar: {
      labels: true,
      popover: true,
    },
  }), []);

  const customEventContent = useCallback((data) => (
      <>
        <div className='royalblue'>{data.title}</div>
        <div className="md-custom-event-cont">
          Dauer: {secondsToHumanReadable(data.original.time)} Stunden
        </div>
      </>
  ), []);

  function convertToDisplayableEvent(n) {
    return { // toISOString convertion shifts 1 date back because of timezones
      "id": `${n.workout.id}-${n.date.getDate()}`,
      "start": n.date.toISOString(),
      "end": n.date.toISOString(),
      "allDay": true,
      "title": n.workout.name,
      "time": n.workout.usedTime,
      "color": "var(--orange)"
    }
  };

  const handleMonthChange = useCallback((data) => {
    const nexts = nextWorkouts(user.activeSchedule, data.firstDay, data.lastDay)
    setEvents(nexts.map(convertToDisplayableEvent));
  }, [setEvents, user.activeSchedule])

  const Eventcalendar = lazy(() => import('@mobiscroll/react').then(module => ({ default: module.Eventcalendar })));

  return (
    <Suspense fallback={<Loading className={className} />}>
      <Eventcalendar
        clickToCreate={false} dragToCreate={false} dragToMove={false} dragToResize={false} eventDelete={false} 
        renderEventContent={customEventContent} data={events} view={myView} onPageChange={handleMonthChange}
        className={className} 
      />
    </Suspense>
  );
}