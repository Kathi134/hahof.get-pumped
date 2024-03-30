import { nanoid } from 'nanoid';
import { SCHEDULE_DUMP } from './Schedule';
import { EXERCISE_DUMP } from './Exercise';

class User {
    constructor() {
        this.id = nanoid();
        this.schedules = SCHEDULE_DUMP;
        this.exercises = EXERCISE_DUMP;
        this.activeSchedule = undefined;
    }

    setActiveSchedule(schedule) {
        this.activeSchedule = schedule;
    }

    addExercise(exercise) {
        this.exercises = [...this.exercises, exercise]
    }
}

export {User};