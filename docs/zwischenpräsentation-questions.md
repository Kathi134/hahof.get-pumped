# Fragen
## Model Management
- Speicher aller Einzelelemente über User in Local Storage
- Model Crud nicht mit useContext realisierbar weil keine Komponente 
    - Kontext ganz abschaffen und direkt auf local storage zugreifen?
    - was aber dann wenn ich in der Komponente den user abbilden will? dann trd static User.getUser() und darin localstorage?
    - aktueller ansatz so bisschen rest api als static methoden - ist das okay?
- Idee refactoring:
    ```
    // model classes:
    class Exercise {
        static exercises = localStorage.get(exercises)
        get() {
            return exercises; 
        }
        update(updatedItem) {
            const list  = exercises.map(e => id == udpatedItem.id ? updatedItem : e);
            persist(list)
        }

        private persist(list) {
            exercises = list
            localStorage.set(list)
        }
        // alternativ das alles aus der klasse rausmoven in einfache funktionen statt statics
    }
    ```
## Input Validation
- einige felder sollen required sein, automat. browser unterstützung der validation 
- problem: save button zwar möglich als Teil des Forms, aber:
    - on succesful form validation redirect to parent 
    - on error in form validation do not redirect
    - wie kriegt man das ergebnis der browser form validation?
## EditItem Handling
- konkret bei WorkoutItem
- wenn neues erzeugt wird, leiber alle inputs einzeln mit useRef einsammeln und erst auf save createn und storen
- oder von anfang an ein leeres item createn, deren properties in den Input tags nutzen und onchange setzen -> dadurch on save nur noch persist nötig
## Styling der Icons direkt im HTML unschön
- teilweise durch usage von reacticons bisschen unschön, weil im komponenten code "inline" styling mäßig gemacht wird statt dynamische css klassen
- zb CircleButton
- in IconSelector mit IconContextProvider erwartet sogar ein inline style object afaik?