import { nanoid } from 'nanoid'
import { EXERCISE_DUMP } from './Exercise'

class Workout {
    constructor(name, pointOfTimeInInterval, exercises) {
        this.id = nanoid()
        this.name = name;
        this.pointOfTimeInInterval = pointOfTimeInInterval;
        this.exercises = exercises ?? [];
        this.usedTime = exercises.map(e => e.estimatedTime).reduce((a,b) => a+b)
    }
}

const WORKOUT_DUMP = [
    new Workout("Push", 1, [1,3,6].map(i => EXERCISE_DUMP[i])),
    new Workout("Pull", 3, [0,3,5].map(i => EXERCISE_DUMP[i])),
    new Workout("Legs", 5, [2,3,4].map(i => EXERCISE_DUMP[i])),
    new Workout("Oberkörper", 0, [0,1,5,6].map(i => EXERCISE_DUMP[i])),
    new Workout("Unterkörper", 2, [2,3,4].map(i => EXERCISE_DUMP[i])),
]

export {Workout, WORKOUT_DUMP};