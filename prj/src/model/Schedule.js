import {v4 as uuidv4} from 'uuid';
import { WORKOUT_DUMP } from './Workout';

class Schedule {
    constructor(name, intervalDays, workouts, beginningDay) {
        this.id = uuidv4();
        this.name = name;
        this.intervalDays = intervalDays;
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

function nextWorkouts(schedule, from, to) {
    const today = new Date();
    from = from || new Date(today.getFullYear(), today.getMonth(), 1, 14);
    to = to || new Date(today.getFullYear(), (today.getMonth() + 1) % 12, 1, 14);
    from.setHours(14)
    to.setHours(14)
    
    // let beginningWeekDay = schedule.beginningDay
    // if(!beginningWeekDay) {
    //     beginningWeekDay = (new Date().getDay()+6) % 7

        return schedule.workouts.map(element => {
            let days = []
            let loopDate = new Date(from)
            // let foo = beginningWeekDay + element.pointOfTimeInInterval;
            let foo = element.pointOfTimeInInterval;
            loopDate.setDate(from.getDate() + foo);
            while(loopDate < to) {
                days = [...days, {date: loopDate, workout: element}]
                // days = [...days, loopDate]
                loopDate = new Date(loopDate)
                loopDate.setDate(loopDate.getDate() + schedule.intervalDays)
            }
            return days
        }).reduce((a,b) => [...a, ...b])
        .sort((a,b) => a.date > b.date);
    // }
}

export {Schedule, SCHEDULE_DUMP, nextWorkouts};