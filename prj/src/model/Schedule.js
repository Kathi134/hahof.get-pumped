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

export {Schedule, SCHEDULE_DUMP};