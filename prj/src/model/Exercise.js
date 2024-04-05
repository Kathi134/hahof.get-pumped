
import { Category, findCategory } from './Category';
import {v4 as uuidv4} from 'uuid';

class Exercise {
    constructor(name, categories, estimatedTime, description) {
        this.id = uuidv4();
        this.name = name;
        this.categories = categories ?? [];
        this.estimatedTime = estimatedTime !== 0 ? estimatedTime   
            : Category.getTimeExpenditure(150, this.categories);
        this.description = description ?? "";
        // TODO: this.usesWeight -> for Crunches/Stretching
    }

    static add(user, item) {
        const updatedExercises = [...user.exercises, item]
        const updatedUser = {...user, exercises: updatedExercises}
        return updatedUser
    }

    static update(user, id, properties) {
        const updatedExercises = user.exercises.map(e => e.id === id ? {...e, ...properties} : e);
        const updatedUser = { ...user, exercises: updatedExercises };
        return updatedUser
    }

    static destroy(user, item) {
        const updatedExercises = user.exercises.filter(e => e.id !== item.id)
        const updatedUser = {...user, exercises: updatedExercises}
        return updatedUser
    }
}

const EXERCISE_DUMP = [
    new Exercise("Freie Bizeps Curls", ['Pull', 'Light-Weight','Frei','Simultan','Arme'].map(findCategory), 0, 'Beteiligte Muskeln sind alle Armbeugergruppen. Es werden zwei Kurzhanteln benötigt. Nehme die Kurzhanteln auf. Dabei hältst du in jeder Hand eine Hantel im Untergriff. Stelle dich aufrecht in den hüftbreiten Stand. Rolle deine Schultern nach hinten und fixiere deine Ellenbogen bei gestreckten Armen seitlich vorne am Körper.'),
    new Exercise("Bankdrücken", ['Heavy-Weight','Push','Frei',"Simultan",'Brust'].map(findCategory), 0, 'Beim Bankdrücken (engl.: „Bench Press“) liegt man auf einer sog. „Flachbank“ und drückt aus Brust, Schultern und Armen eine Langhantel nach oben – nachdem man sie vorher abgesenkt hat. Wichtig ist auf die Handgelenke zu achten, die gerade und stabil sein sollten, um Schmerzen vorzubeugen.'),
    new Exercise("Squats", ['Heavy-Weight','Push',"Simultan","Beine",'Frei'].map(findCategory), 0, 'Beteiligte Muskelgruppen sind Quadrizeps und Gesäßmuskel. Die Ausgangsposition ist ein schulterbreiter Stand, mit leicht nach außen gedrehten Füßen. Mit minimaler Beugung nach vorne wird in die Knie gegangen und wieder aufgestanden. Nach Möglichkeit sollten deine Knie nicht über die Zehenspitzen hinausragen.'),
    new Exercise("Crunch", ['Bauch','Light-Weight','Frei','Pull'].map(findCategory), 0, 'Während der Übungsausführung cruncht bzw. presst du deine Bauchdecke zusammen: Aus der Rückenlage hebst du deinen Oberkörper minimal vom Boden ab und ziehst den Rumpf aus der Kraft der Bauchmuskeln in Richtung deiner Beine – ohne dich vollständig aufzurichten.'),
    new Exercise("Hip-Thrusts", ['Glutes', 'Simultan', 'Heavy-Weight', 'Frei', 'Push'].map(findCategory), 0, 'Der Hip Thrust wird seinem Namen gerecht und bedeutet übersetzt “mit der Hüfte stoßen”. Er trainiert effektiv den Po sowie die Oberschenkelrückseite, ohne dabei eine große Belastung auf die Knie auszuüben oder die Oberschenkelvorderseite zu stark zu belasten.'),
    new Exercise("Lat-Zug", ['Rücken', 'Kabelzug', 'Pull'].map(findCategory), 0, 'Der Bewegungsablauf ist relativ einfach: Du sitzt auf der Maschine mit dem Kabelzug und ziehst die Latzugstange vor deine Brust hinunter. Dabei werden zahlreiche Muskeln im Rücken aktiviert und auch der Bizeps ist durch die Beugebewegung der Arme primär beteiligt.'),
    new Exercise("Seitheben mit Kurzhanteln", ['Schultern', 'Frei', 'Push', 'Single-Arm/Leg', 'Light-Weight'].map(findCategory), 0, 'Du hältst eine Hand hinter dem Rücken, vor der Brust oder seitlich am Körper, während du in der anderen Hand die Kurzhantel hast. Erneut führst du beim Ausatmen den Arm nach oben, bis sich dieser auf der Höhe deiner Schulter befindet. Der Arm mit der Kurzhantel ist fast vollständig gestreckt.'),
]

export { EXERCISE_DUMP, Exercise };
