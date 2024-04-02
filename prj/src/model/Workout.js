import { nanoid } from 'nanoid'
import { WORKOUT_ITEM_DUMP } from './WorkoutItem';

class Workout {
    constructor(name, pointOfTimeInInterval, workoutItems) {
        this.id = nanoid()
        this.name = name;
        this.pointOfTimeInInterval = pointOfTimeInInterval;
        this.workoutItems = workoutItems ?? [];
        this.exercises = this.workoutItems.map(wi => wi.exercise)
        this.usedTime = this.workoutItems.map(wi => wi.usedTime).reduce((a,b) => a+b, 0)
    }
}

const WORKOUT_DUMP = [
    new Workout("Push", 1, [0,1,2].map(i => WORKOUT_ITEM_DUMP[i])),
    new Workout("Pull", 3, [3,4,5].map(i => WORKOUT_ITEM_DUMP[i])),
    new Workout("Legs", 5, [6,7,8].map(i => WORKOUT_ITEM_DUMP[i])),
    new Workout("Oberkörper", 0, [9,10,11,12].map(i => WORKOUT_ITEM_DUMP[i])),
    new Workout("Unterkörper", 2, [13,14,15].map(i => WORKOUT_ITEM_DUMP[i])),
]

export {Workout, WORKOUT_DUMP};