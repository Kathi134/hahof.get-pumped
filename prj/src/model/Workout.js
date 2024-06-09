import {v4 as uuidv4} from 'uuid';
import { WORKOUT_ITEM_DUMP } from './WorkoutItem';
import { CATEGORY_DUMP } from './Category';

class Workout {
    constructor(name, pointOfTimeInInterval, categories, workoutItems) {
        this.id = uuidv4();
        this.name = name;
        this.pointOfTimeInInterval = pointOfTimeInInterval;
        this.categories = categories ?? [];
        this.workoutItems = workoutItems ?? [];
        this.usedTime = Workout.calculateUsedTime(this.workoutItems);
    }

    static calculateUsedTime(workoutItems) {
        return workoutItems.map(wi => wi.usedTime).reduce((a,b) => a+b, 0);
    }

    // add for a specific schedule -> we have to update the schedule
    static add(schedule, item) {
        const updatedWorkouts = [...schedule.workouts, item]
        const updatedSchedule = {...schedule, workouts: updatedWorkouts}
        return updatedSchedule
    }

    static update(schedule, id, properties) {
        if(properties.workoutItems) {
            const usedTime = Workout.calculateUsedTime(properties.workoutItems);
            properties = {...properties, usedTime};
        } 
        const updatedWorkouts = schedule.workouts.map(wi => wi.id === id ? {...wi, ...properties} : wi);
        const updatedSchedule = {...schedule, workouts: updatedWorkouts}
        return updatedSchedule;
    }

    static destroy(schedule, user, item) {
        const updatedWorkouts = schedule.workouts.filter(w => w.id !== item.id);
        const updatedSchedules = user.schedules.map(s => {
            return s.id === schedule.id
                ? {...s, workouts: updatedWorkouts}
                : s;
        })
        console.log(updatedSchedules)
        const updatedUser = { ...user, schedules: updatedSchedules };
        return updatedUser
    }
}

const WORKOUT_DUMP = [
    new Workout("Push", 1, [0,10,12,13].map(i => CATEGORY_DUMP[i]), [0,1,2].map(i => WORKOUT_ITEM_DUMP[i])),
    new Workout("Pull", 3, [1,11,13].map(i => CATEGORY_DUMP[i]), [3,4,5].map(i => WORKOUT_ITEM_DUMP[i])),
    new Workout("Legs", 5, [8,14,15,16].map(i => CATEGORY_DUMP[i]), [6,7,8].map(i => WORKOUT_ITEM_DUMP[i])),
    new Workout("Oberkörper", 0, [0,1,10,11,12,13].map(i => CATEGORY_DUMP[i]), [9,10,11,12].map(i => WORKOUT_ITEM_DUMP[i])),
    new Workout("Unterkörper", 2, [8,14,15,16].map(i => CATEGORY_DUMP[i]), [13,14,15].map(i => WORKOUT_ITEM_DUMP[i])),
]

export {Workout, WORKOUT_DUMP};