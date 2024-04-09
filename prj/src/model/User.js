import {v4 as uuidv4} from 'uuid';
import { EXERCISE_DUMP } from './Exercise';
import { SCHEDULE_DUMP } from './Schedule';

class User {
    constructor() {
        this.id = uuidv4();
        this.activeSchedule = undefined;
        this.exercises = EXERCISE_DUMP;
        this.schedules = SCHEDULE_DUMP;
    }

    static update(user, properties) {
        return {...user, ...properties};
    }
}

// todo: nicht stateful -> eig ist user nie bereits gelesen
let user;

function getUser() {
    if(!user && !localStorage.getItem('testUser')) {
        console.log('creating new user')
        user = new User();
        persist();
    }
    console.log(user)
    return user ?? JSON.parse(localStorage.getItem('testUser'));
}

function persist() {
    localStorage.setItem('testUser', JSON.stringify(user));
}

function read() {
    return getUser();
}

function update(properties) {
    user = {...getUser(), ...properties};
    persist();
}

export {User, read, update};