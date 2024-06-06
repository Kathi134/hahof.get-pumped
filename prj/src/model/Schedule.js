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


function getDaysPassedBetweenDates(since, to) {
    const timeDiff = since.getTime() - to.getTime();
    const daysDiff = Math.round(timeDiff / (1000 * 3600 * 24));
    return Math.abs(daysDiff)
}


function nextWorkouts(scheduleStart, schedule, from, to) {
    const today = new Date();
    if(!schedule || schedule.workouts.length === 0)
        return []
    
    from = from || new Date(today.getFullYear(), today.getMonth(), 1, 14); 
    clearISOTime(from)
    to = to || new Date(from.getFullYear(), from.getMonth(), from.getDate() + 41, 14);
    clearISOTime(to)

    let indexOfFromInCycle
    if(Number(schedule.intervalDays) === 7) {
        const beginningDay = schedule.beginningDay ?? 0
        indexOfFromInCycle = (7 - beginningDay) % 7
    } 
    else {
        const daysPassedSinceScheduleStart = getDaysPassedBetweenDates(from, scheduleStart)
        indexOfFromInCycle = daysPassedSinceScheduleStart % schedule.intervalDays
    }

    return schedule.workouts.map(w => {        
        const day = from.getDate() + (((w.pointOfTimeInInterval + schedule.intervalDays) - indexOfFromInCycle) % schedule.intervalDays)
        let firstAffectedDateInRange = new Date(from.getFullYear(), from.getMonth(), day, 14);
        clearISOTime(firstAffectedDateInRange)

        let days = []
        let loopDate = new Date(firstAffectedDateInRange)
        while(loopDate < to) {
            if(loopDate >= today) {
                days = [...days, {date: loopDate, workout: w}]  
            }
            loopDate = new Date(loopDate)
            loopDate.setDate(loopDate.getDate() + Number(schedule.intervalDays))
        }
        return days
    })
    .reduce((a,b) => [...a, ...b])
    .sort((a,b) => a.date > b.date);
}


export {Schedule, SCHEDULE_DUMP, nextWorkouts};