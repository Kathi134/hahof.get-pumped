import {v4 as uuidv4} from 'uuid';
import { SCHEDULE_DUMP } from './Schedule';
import { EXERCISE_DUMP } from './Exercise';

class User {
    constructor() {
        this.id = uuidv4();
        this.schedules = SCHEDULE_DUMP;
        this.exercises = EXERCISE_DUMP;
        this.activeSchedule = undefined;
        this.activeScheduleBegin = undefined;
    }

    static update(user, properties) {
        return {...user, ...properties};
    }
}

export {User};