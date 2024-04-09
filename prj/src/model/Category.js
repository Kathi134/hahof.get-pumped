import {v4 as uuid} from 'uuid'

const TIME_FACTORS = {
    'very fast': 0.8,
    'fast': 0.9,
    'normal': 1,
    'lengthy': 1.1,
    'very lengthy': 1.2,
};

class Category {
    constructor(name, timeFactorDescription) {
        this.id = uuid();
        this.name = name;
        this.timeFactor = TIME_FACTORS[timeFactorDescription];
    }

    static getTimeExpenditure(base, categories) {
        return categories.length === 0
            ? base
            : Math.round(base * categories.map(c => c.timeFactor)?.reduce((a,b) => a*b));
    }
}

const CATEGORY_DUMP = [
    // Art der Bewegung
    new Category("Push", 'normal'),
    new Category("Pull", 'normal'),
    new Category("Stretch", 'very fast'),

    // Maschine/Gerät
    new Category("Maschine", 'normal'),
    new Category("Kabelzug", "normal"),
    new Category("Frei", 'lengthy'),

    // Ausführungs-Spezifika
    new Category("Single-Arm/Leg", 'very lengthy'),
    new Category("Simultan", 'normal'),
    new Category("Heavy-Weight", 'very lengthy'),
    new Category("Light-Weight", 'fast'),

    // Muskelgruppe
    new Category("Schultern", "normal"),
    new Category("Rücken", "normal"),
    new Category("Brust", "normal"),
    new Category("Arme", "fast"),
    new Category("Bauch", "fast"),
    new Category("Glutes", 'lengthy'),
    new Category("Beine", 'lengthy'),
];

function findCategory(key) {
    return CATEGORY_DUMP.filter(c => c.name === key)[0] ?? {};
}

export {Category, CATEGORY_DUMP, findCategory};