import { nanoid } from 'nanoid'
import { CATEGORY_DUMP } from './Category';

class Exercise {
    constructor(name, categories, timeExpenditure, description) {
        this.id = nanoid()
        this.name = name;
        this.categories = categories;
        this.timeExpenditure = timeExpenditure;
        this.description = description;
    }
}

const EXERCISE_DUMP = [
    new Exercise("Bizeps Curls"),
    new Exercise("Bankdrücken"),
    new Exercise("Squats"),
    new Exercise("Crunch"),
]

export {Exercise, EXERCISE_DUMP};