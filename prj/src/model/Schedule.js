import { nanoid } from 'nanoid'

class Schedule {
    constructor(name, intervalDays) {
        this.id = nanoid()
        this.name = name;
        this.intervalDays = intervalDays;
    }
}

const SCHEDULE_DUMP = [
    new Schedule("Dreier-Split I", 7),
    new Schedule("Dreier-Split II", 7),
    new Schedule("Oberkörper-Unterkörper-Split I", 7),
    new Schedule("Bro-Split", 7),
]

export {Schedule, SCHEDULE_DUMP};