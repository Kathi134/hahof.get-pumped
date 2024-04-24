Sie finden in der Abgabe den aktuellen Stand meiner Studienarbeit zum Thema Workout-Planner als Zip-Ordner. Das Projekt ist grundsätzlich auf mobile-first ausgerichtet.

Falls Ihnen ein Git-Repo lieber ist, finden Sie das Projekt unter [https://gitlab.hof-university.de/kreiner/get-pumped](https://gitlab.hof-university.de/kreiner/get-pumped). Ich habe Sie hier bereits mit Developer-Rolle hinzugefügt.
Bitte nutzen Sie dabei für das Allgemeine Feedback nur den Branch main. (Die anderen beiden Branches beziehen sich auf Frage 1 und sind im Bezug auf andere Implementierungen teilweise outdated)

Im Folgenden habe ich einige konkrete Fragen meinerseits formuliert.

# Fragen
## 1. Model Management - möglichst dynamische Nutzung von local Storage
- Aktuell speichere ich ein einziges User-Objekt, an dem alle weiteren Entitäten hängen. Ich verwalte dieses mit einer eigenen Hook useLocalStorage:
    - ```javascript
      export const useLocalStorage = (key, defaultValue) => {
          const [value, setValue] = useState(() => {
              return JSON.parse(localStorage.getItem(key)) || defaultValue;
          });
      
          useEffect(() => {
              localStorage.setItem(key, JSON.stringify(value));
          }, [key, value]);      
          return [value, setValue];
      };
      ```
- Um den User in allen Komponenten bequemer bereitzustellen, habe ich einen User-Context als Wrapper gebaut.
### Problem
- Das Problem ergibt sich vor allem beim Speichern von Änderungen in tieferen Ebenen:
    - Beispielsweise gibt es folgende Struktur: user > schedules > workouts > workoutitems
    - Wenn ein Workoutitem geändert wird, muss ich auf jeder Hierarchie-Ebene die Relation updaten, damit alles richtig persistiert und schließlich der user-State geupdatet wird.
    - ```javascript
      const updatedWorkoutItem = {...targetItem, ...changes}
      const updatedWorkoutItems = workoutItems
        .map(wi => wi.id === targetItem.id ? updatedWorkoutItem : wi);
      const updatedWorkout = {...targetWorkout, updatedWorkoutItems}
      const updatedWorkouts = schedule.workouts
        .map(w => w.id === targetWorkout.id ? updatedWorkout : w);
      const updatedSchedule = {...targetSchedule, workouts: updatedWorkouts}
      const updatedSchedules = user.schedules
        .map(s => s.id === targetSchedule.id ? updatedSchedule : s);
      const updatedUser = { ...user, schedules: updatedSchedules };
      
      setUser({...updatedUser})
      ```
- Das ist aus meiner Sicht ein ziemlicher Overhead, wenn ich einfach nur eine Property ändern will und dann aber auf vier Ebenen ganz andere Objekte auch anfassen muss. 
- Einfacher wäre es sicherlich, wenn ich objektorientiert `targetItem.edit(...changes)` aufrufen könnte. 
    - Das Problem dabei ist erstens, dass potentielle Methoden mit der JSON-Serialisierung verloren gehen und ein zurück-casten bis in alle Kind-Objekte mir ziemlich aufwändig erscheint. 
    - Außerdem wird soweit ich das verstehe ein Stateupdate nur registriert, wenn tatsächlich ein neues Objekt in den State gelegt wird, statt wenn sich nur eine property ändert. 
### Variante 1 (aktuelle Umsetzung, voll funktionsfähig aber ggf unschön)
- Ich hatte dann überlegt, alle crud-Methoden in Model-Klassen/-Dateien bereitzustellen.
- Da ich weder die dynamische localStorage-Hook noch den UserContext nutzen kann, habe ich die Änderungen unter Angabe eines user-Objekts gemacht und dann das geänderte User-Objekt zurückgegeben. Die Komponente muss dann trotzdem manuell den state auf diesen return value hin updaten.
- Außerdem wurde das spätestens da hässlich, wo ich in die unterste Ebene WorkoutItem gegangen bin, und dann wieder alles hoch traversieren müsste.
- Das Ganze ist auch nicht sehr objektorientiert, weil alles nur statische Methoden sind.
- Beispiel:
    - ```javascript
      class Schedule {
          constructor(name, intervalDays, workouts, beginningDay) {
              this.id = uuidv4();
              this.name = name;
              this.intervalDays = Number(intervalDays);
              this.beginningDay = isNaN(Number(beginningDay)) ? undefined 
                : Number(beginningDay);
              this.workouts = workouts ?? [];
          }  
          static add(user, item) {
              const updatedSchedules = [...user.schedules, item]
              const updatedUser = {...user, schedules: updatedSchedules}
              return updatedUser
          }  
          static update(user, id, properties) {
              const updatedSchedules = user.schedules
                .map(s => s.id === id ? {...s, ...properties} : s);
              const updatedUser = { ...user, schedules: updatedSchedules };
              return updatedUser
          }
      }
      ```
### Variante 2 (Branch: test-refac-model)
- Nach unserem Gespräch hatte ich dann überlegt, tatsächlich zum Beispiel das Schedule-Array als weiteres LocalStorage-Item zu hinterlegen. Damit fällt zumindest eine Hierarchie-Ebene raus. 
- Um alles ins Model zu verlagern, habe ich die custom useLocalStorage-Hook verworfen und die REST-artige Funktionalität von oben in von der Klasse unabhängige Funktionen ausgelagert. Auch hier ist dann allerdings in der Komponente das Problem, dass man nach einer Datenänderung wissen muss, dass man manuell den State updaten muss. Das ist überhaupt nicht mehr dynamisch.
- Beispiel: 
    - ```javascript          
      // aus Exercise-Model

      function getExercises() {
          if(!localStorage.getItem('exercises')) {
              persist(EXERCISE_DUMP);
          }
          return JSON.parse(localStorage.getItem('exercises'));
      }
  
      function persist(data) {
          localStorage.setItem('exercises', JSON.stringify(data));
      }
      
      function add(item) {
          persist([...getExercises(), item]);
      }
  
      function read() {
          return getExercises();
      }
      
      // update und delete analog
      ```
    - ```javascript
      // aus Exercise-List-Component mit Lösch-Funktionalität

      const [exercises, setExercises] = useState(readExercises())
      
      const handleDelete = useCallback((value) => {
          deleteExercise(value);
          setExercises(readExercises()); // manuelles Aktualisieren der Exercises nötig mit readExercises() egal was/wie viel sich geändert hat
      }, [])
      ```
### Variante 3 (Branch: test-refac-model-uselocalstorage-hook)
- Eine weitere Alternative wäre es, alle Kapselung und Verlagerung zu vergessen, und die useLocalStorage-Hook dediziert in den entsprechenden Komponenten einzusetzen.
- Das Problem ist allerdings hierbei folgendes: Wenn ich beispielsweise ein neues Objekt hinzufüge schließt sich die Add-Komponente und geht zurück zur List-Komponente. Mein Debugging lässt mich vermuten, dass weil state-updates asynchron sind und der redirect zu schnell, dass das update irgendwie verloren geht und das neue Objekt gar nicht hinzugefügt wird.
- Selbst wenn das funktionieren würde, würde sich auch hier wieder die Frage stellen, ob die Komponente dann nicht wieder Aufgaben übernimmt, die eigentlich eine Model-Crud-API kapseln könnte: Also die Logik, _wie_ das entsprechende State-Objekt geupdated werden muss.

## 2. Styling der Icons direkt im HTML unschön
- teilweise durch usage von react-icons bisschen unschön, weil im Komponenten-Code "inline" styling gemacht wird statt dynamische css klassen zu setzen 
    - zb CircleButton
- in IconSelector mit IconContextProvider erwartet sogar ein inline style object
- Soll das anders umgesetzt werden oder ist es okay, wenn für diese Fälle im eigentlichen Funktionscode Styling passiert?

## 3. Calendar 
- Es gibt eine Fehlermeldung in der Konsole bei der Nutzung der externen Komponente Eventcalendar
    - wenn ein Plan als aktiv ausgewählt ist und man schnell zwischen den Pages (Monaten) wechselt.
- Aus meiner Sicht liegt das an der mobiscroll-Komponente und nicht an meiner Umsetzung. Liege ich mit dieser Interpretation richtig? Falls ja, kann ich diesen Fehler dann unbehandelt lassen?

## 4. Dialog
- Es gibt eine custom Komponente Dialog, die einen state `isOpen` verwaltet
- Alle nutzenden Komponenten verwalten selbst nochmal einen State `isDialogOpen`, der steuert, wenn der Dialog geöffnet werden soll. Die Handler onClick, onConfirm und onCancel setzen diesen State entsprechend.
    - Das wirkt auf mich ein bisschen redundant und nicht wirklich wie die Zuständigkeit dieser nutzenden Komponente
    - Es ist aber nötig, dass die nutzende Komponente auf irgendeine Weise das Öffnen triggern kann.
- Wie könnte ich diese Redundanz auflösen und die Funktionalität trotzdem beibehalten? Oder ist die Redundanz okay, da es zwei verschiedene Sachen sind, obder Dialog geöffnet ist (Dialog-Komponente), und ob sich ein Nutzer im Lösch-Modus befindet (Nutzende Komponente)?