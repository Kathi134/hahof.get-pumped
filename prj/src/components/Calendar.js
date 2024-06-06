

import { setOptions, localeDe  } from '@mobiscroll/react';
import { Suspense, useCallback, useMemo, useState, lazy, useEffect } from 'react';
import { nextWorkouts } from '../model/Schedule';
import { secondsToHumanReadable } from '../extentions';
import { Loading } from './Loading';
import '../styles/custom-calendar.css';
import { useUser } from '../context/UserContext';


setOptions({
  locale: localeDe,
  theme: 'ios',
  themeVariant: 'light'
});

export default function Calendar({className, schedule}) {
  const [timespan, setTimespan] = useState({from: undefined, to: undefined})
  const {user} = useUser();

  const events = useMemo(
    () => nextWorkouts(user.activeScheduleBegin, schedule, timespan.from, timespan.to).map(convertToDisplayableEvent),
    [schedule, timespan, user.activeScheduleBegin]
  );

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
          Dauer: {secondsToHumanReadable(data.original.time)}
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
    setTimespan({from: data.firstDay, to: data.lastDay});
  }, [])

  const Eventcalendar = lazy(() => import('@mobiscroll/react').then(module => ({ default: module.Eventcalendar })));

  return (
    <Suspense fallback={<Loading className={className} />}>
      <Eventcalendar
        clickToCreate={false} dragToCreate={false} dragToMove={false} dragToResize={false} eventDelete={false} 
        renderEventContent={customEventContent} data={events} view={myView} 
        onPageChange={handleMonthChange} onPageLoading={handleMonthChange}
        className={className} 
      />
    </Suspense>
  );
}