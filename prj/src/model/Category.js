const TIME_FACTORS = {
    'very fast': 0.8,
    'fast': 0.9,
    'normal': 1,
    'lengthy': 1.1,
    'very lengthy': 1.2,
};

class Category {
    constructor(name, timeFactorDescription) {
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
    new Category("Push", 'normal'),
    new Category("Pull", 'normal'),
    new Category("Beine", 'lengthy'),
    new Category("Heavy-Weight", 'very lengthy'),
    new Category("Light-Weight", 'fast'),
    new Category("Maschine", 'normal'),
    new Category("Frei", 'lengthy'),
    new Category("Single-Arm/Leg", 'very lengthy'),
    new Category("Simultan", 'normal'),
    new Category("Bauch", "fast"),
    new Category("Kabelzug", "normal")
].sort((a,b) => a.name.localeCompare(b.name));

function findCategory(key) {
    return CATEGORY_DUMP.filter(c => c.name === key)[0];
}

export {Category, CATEGORY_DUMP, findCategory};