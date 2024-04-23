import {v4 as uuidv4} from 'uuid';
import { WORKOUT_DUMP } from './Workout';

class Schedule {
    constructor(name, intervalDays, workouts, beginningDay) {
        this.id = uuidv4();
        this.name = name;
        this.intervalDays = Number(intervalDays);
        this.beginningDay = isNaN(Number(beginningDay)) ? undefined : Number(beginningDay);
        this.workouts = workouts ?? [];
    }

    static add(user, item) {
        const updatedSchedules = [...user.schedules, item]
        const updatedUser = {...user, schedules: updatedSchedules}
        return updatedUser
    }

    static update(user, id, properties) {
        const updatedSchedules = user.schedules.map(s => s.id === id ? {...s, ...properties} : s);
        const updatedUser = { ...user, schedules: updatedSchedules };
        return updatedUser
    }

    static destroy(user, item) {
        const updatedSchedules = user.schedules.filter(s => s.id !== item.id)
        const updatedUser = {...user, schedules: updatedSchedules}
        return updatedUser
    }
}

const SCHEDULE_DUMP = [
    new Schedule("Dreier-Split", 7, [0,1,2].map(i => WORKOUT_DUMP[i]), 0),
    new Schedule("Oberkörper-Unterkörper-Split", 4, [3,4].map(i => WORKOUT_DUMP[i])),
]

function clearISOTime(dateObj) {
    dateObj.setHours(14)
    dateObj.setMinutes(0)
    dateObj.setSeconds(0)
}

function max(a, b) {
    if (a>b) 
        return a
    return b
}

// wenn dienstag ist und das workout am montag beginnt, will ich trd die do, sa termine schon sehen
function nextWorkouts(schedule, from, to) {
    if(!schedule || schedule.workouts.length === 0)
        return []

    const today = new Date();
    from = from || new Date(today.getFullYear(), today.getMonth(), 1, 14);
    if(!to) {
        to = new Date(from)
        to.setDate(from.getDate() + 41)
    }
    from = max(from, today)
    if(schedule.beginningDay !== undefined) {
        const start = schedule.beginningDay
        const todayDayBeginningWithMonday = (today.getDay() +6) % 7
        
        if(todayDayBeginningWithMonday < start)
            from.setDate(today.getDate() + (start-todayDayBeginningWithMonday))
        else if(start < todayDayBeginningWithMonday)
            from.setDate(today.getDate() + (start-(todayDayBeginningWithMonday-7)))
    }
    clearISOTime(from)
    clearISOTime(to)

    return schedule.workouts.map(element => {
        let days = []
        let loopDate = new Date(from)
        // let foo = beginningWeekDay + element.pointOfTimeInInterval;
        let foo = element.pointOfTimeInInterval;
        loopDate.setDate(from.getDate() + foo);
        while(loopDate < to) {
            days = [...days, {date: loopDate, workout: element}]
            loopDate = new Date(loopDate)
            loopDate.setDate(loopDate.getDate() + schedule.intervalDays)
        }
        return days
    })
    .reduce((a,b) => [...a, ...b])
    .sort((a,b) => a.date > b.date);
}

export {Schedule, SCHEDULE_DUMP, nextWorkouts};