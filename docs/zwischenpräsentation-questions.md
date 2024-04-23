# Fragen
## Model Management
- Speicher aller Einzelelemente über User in Local Storage
- Model Crud nicht mit useContext realisierbar weil keine Komponente 
    - Kontext ganz abschaffen und direkt auf local storage zugreifen?
    - was aber dann wenn ich in der Komponente den user abbilden will? dann trd static User.getUser() und darin localstorage?
    - aktueller ansatz so bisschen rest api als static methoden - ist das okay?
- Idee refactoring: siehe branch test-refac-model: Home, UserInfo und User sowie alles mit Exercise
    - Probleme dabei: daten ein mal statisch aus local storage geholt und dann nicht dynamisch geupdated on model changes -> es muss nochmal manually setState(model.readAll()) gecallt werden, wenn man weiß dass sich was geändert hat (s.pages/Exercises) evtl unschön?
## EditItem Handling
- konkret bei WorkoutItem
- wenn neues erzeugt wird, leiber alle inputs einzeln als state einsammeln und erst auf save createn und storen ?
- oder von anfang an ein leeres item createn, deren properties in den Input tags nutzen und onchange setzen -> dadurch on save nur noch persist nötig ?
## Styling der Icons direkt im HTML unschön
- teilweise durch usage von reacticons bisschen unschön, weil im komponenten code "inline" styling mäßig gemacht wird statt dynamische css klassen
- zb CircleButton
- in IconSelector mit IconContextProvider erwartet sogar ein inline style object afaik?
## Calendar 
- lazy fallback am handy funktioniert iwie nicht: trd weiß beim loading (auch ohne events -> Ladedauer liegt an importierter EventCalendar component)
- bei ausgewähltem plan und schnellem page (monats) wechsel console error
## Dialog
- alle nutzenden komponenten brauchen onClick, onConfirm und onCancel und setzen darin nochmal den state, der eig in der dialog komponente selbst schon gesetzt wurde
    - nur wie dann den auslöser für jetzt bitte öffnen geben?