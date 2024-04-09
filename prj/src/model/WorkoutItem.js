import {v4 as uuidv4} from 'uuid';
import { EXERCISE_DUMP } from "./Exercise";


class WorkoutItem {
    constructor(exercise, sets) {
        this.id = uuidv4();
        this.exercise = exercise;
        this.sets = sets ?? [];
        this.usedTime = WorkoutItem.calculateUsedTime(sets, exercise);
    }

    static calculateUsedTime(sets, exercise) {
        return Number(sets.length) * Number(exercise.estimatedTime);
    }

    static add() {

    }

    static update(workout, id, properties) {
        const updatedWorkoutItems = workout.workoutItems.map(wi => {   
            if(wi.id === id) {
                if(properties.sets || properties.exercise) {
                    properties.usedTime = WorkoutItem.calculateUsedTime(properties.sets ?? wi.sets,  properties.exercise ?? wi.exercise);
                }
                return {...wi, ...properties};
            }
            return wi;
        });
        const updatedWorkout = {...workout, workoutItems: updatedWorkoutItems};
        return updatedWorkout;
    }

    static destroy() {

    }
}

class Set {
    constructor(weight, reps) {
        this.id = uuidv4();
        this.weight = weight;
        this.reps = reps;
    }

    static calculateWarmUpFromWorkWeight(workWeight) {
        const weight = workWeight - Math.round(0.25 * workWeight)
        const reps = 10;
        return new Set(weight, reps);
    }

    static calculateDropSetFromWorkWeight(workWeight) {
        const weight = Math.round(0.5 * workWeight)
        const reps = 15;
        return new Set(weight, reps);
    }
};

const WORKOUT_ITEM_DUMP = [
    // Push
    new WorkoutItem(EXERCISE_DUMP[1], [
        Set.calculateWarmUpFromWorkWeight(35),
        new Set(35, 12),
        new Set(40, 5),
        Set.calculateDropSetFromWorkWeight(35),
    ]),
    new WorkoutItem(EXERCISE_DUMP[6], [
        new Set(6, 12),
        new Set(6, 12),
        Set.calculateDropSetFromWorkWeight(6),
    ]),
    new WorkoutItem(EXERCISE_DUMP[3], [
        new Set(0, 12),
        new Set(0, 12),
        new Set(0, 12),
    ]),

    // Pull
    new WorkoutItem(EXERCISE_DUMP[5], [
        Set.calculateWarmUpFromWorkWeight(40),
        new Set(40, 12),
        new Set(40, 12),
        Set.calculateDropSetFromWorkWeight(40),
    ]),
    new WorkoutItem(EXERCISE_DUMP[0], [
        new Set(10, 12),
        new Set(10, 12),
        new Set(10, 12),
        Set.calculateDropSetFromWorkWeight(10),
    ]),
    new WorkoutItem(EXERCISE_DUMP[3], [
        new Set(0, 12),
        new Set(0, 12),
        new Set(0, 12),
    ]),

    // Legs
    new WorkoutItem(EXERCISE_DUMP[2], [
        new Set(45, 10),
        new Set(55, 5),
        new Set(45, 10),
    ]),
    new WorkoutItem(EXERCISE_DUMP[4], [
        new Set(80, 12),
        new Set(110, 10),
        new Set(80, 12),
    ]),
    new WorkoutItem(EXERCISE_DUMP[3], [
        new Set(6, 12),
        new Set(6, 12),
        Set.calculateDropSetFromWorkWeight(6),
    ]),

    // Oberkörper
    new WorkoutItem(EXERCISE_DUMP[1], [
        Set.calculateWarmUpFromWorkWeight(35),
        new Set(35, 12),
        new Set(40, 5),
        Set.calculateDropSetFromWorkWeight(35),
    ]),
    new WorkoutItem(EXERCISE_DUMP[6], [
        new Set(6, 12),
        new Set(6, 12),
        Set.calculateDropSetFromWorkWeight(6),
    ]),
    new WorkoutItem(EXERCISE_DUMP[0], [
        new Set(10, 12),
        new Set(10, 12),
        new Set(10, 12),
        Set.calculateDropSetFromWorkWeight(10),
    ]),
    new WorkoutItem(EXERCISE_DUMP[5], [
        Set.calculateWarmUpFromWorkWeight(40),
        new Set(40, 12),
        new Set(40, 12),
        Set.calculateDropSetFromWorkWeight(40),
    ]),

    // Unterkörper
    new WorkoutItem(EXERCISE_DUMP[2], [
        new Set(45, 10),
        new Set(55, 5),
        new Set(45, 10),
    ]),
    new WorkoutItem(EXERCISE_DUMP[4], [
        new Set(80, 12),
        new Set(110, 10),
        new Set(80, 12),
    ]),
    new WorkoutItem(EXERCISE_DUMP[3], [
        new Set(6, 12),
        new Set(6, 12),
        Set.calculateDropSetFromWorkWeight(6),
    ]),
]

export {Set, WorkoutItem, WORKOUT_ITEM_DUMP};