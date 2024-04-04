import { nanoid } from 'nanoid'
import { WORKOUT_DUMP } from './Workout';

class Schedule {
    constructor(name, intervalDays, workouts, beginningDay) {
        this.id = nanoid()
        this.name = name;
        this.intervalDays = intervalDays;
        this.beginningDay = Number(beginningDay)===-1 ? undefined : Number(beginningDay);
        this.workouts = workouts ?? [];
    }
}


const SCHEDULE_DUMP = [
    new Schedule("Dreier-Split", 7, [0,1,2].map(i => WORKOUT_DUMP[i]), 0),
    new Schedule("Oberkörper-Unterkörper-Split", 4, [3,4].map(i => WORKOUT_DUMP[i])),
]

export {Schedule, SCHEDULE_DUMP};