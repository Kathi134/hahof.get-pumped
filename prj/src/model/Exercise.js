import { nanoid } from 'nanoid';
import { Category, findCategory } from './Category';

class Exercise {
    constructor(name, categories, timeExpenditure, description) {
        this.id = nanoid()
        this.name = name;
        this.categories = categories ?? [];
        this.timeExpenditure = timeExpenditure !== 0 ? timeExpenditure
            : Category.getTimeExpenditure(150, this.categories);
        this.description = description ?? "";
    }
}

const EXERCISE_DUMP = [
    new Exercise("Freie Bizeps Curls", [
        findCategory('Pull'),
        findCategory('Light-Weight'),
        findCategory('Frei'),
        findCategory('Simultan'),
    ], 0, 'Beteiligte Muskeln sind alle Armbeugergruppen. Es werden zwei Kurzhanteln benötigt. Nehme die Kurzhanteln auf. Dabei hältst du in jeder Hand eine Hantel im Untergriff. Stelle dich aufrecht in den hüftbreiten Stand. Rolle deine Schultern nach hinten und fixiere deine Ellenbogen bei gestreckten Armen seitlich vorne am Körper.'),
    new Exercise("Bankdrücken", [
        findCategory('Heavy-Weight'),
        findCategory('Push'),
        findCategory('Frei'),
        findCategory("Simultan"),
    ], 0, 'Beim Bankdrücken (engl.: „Bench Press“) liegt man auf einer sog. „Flachbank“ und drückt aus Brust, Schultern und Armen eine Langhantel nach oben – nachdem man sie vorher abgesenkt hat. Wichtig ist auf die Handgelenke zu achten, die gerade und stabil sein sollten, um Schmerzen vorzubeugen.'),
    new Exercise("Squats", [
        findCategory('Heavy-Weight'),
        findCategory('Push'),
        findCategory("Simultan"),
        findCategory("Beine"),
        findCategory('Frei'),
    ], 0, 'Beteiligte Muskelgruppen sind Quadrizeps und Gesäßmuskel. Die Ausgangsposition ist ein schulterbreiter Stand, mit leicht nach außen gedrehten Füßen. Mit minimaler Beugung nach vorne wird in die Knie gegangen und wieder aufgestanden. Nach Möglichkeit sollten deine Knie nicht über die Zehenspitzen hinausragen.'),
    new Exercise("Crunch", [
        findCategory('Bauch'),
        findCategory('Light-Weight'), 
        findCategory('Frei'),
    ], 0, 'Während der Übungsausführung cruncht bzw. presst du deine Bauchdecke zusammen: Aus der Rückenlage hebst du deinen Oberkörper minimal vom Boden ab und ziehst den Rumpf aus der Kraft der Bauchmuskeln in Richtung deiner Beine – ohne dich vollständig aufzurichten.'),
]

export { EXERCISE_DUMP, Exercise };
