import { useCallback, useRef } from "react";
import { useUser } from "../../context/UserContext";
import { Schedule } from "../../model/Schedule";
import '../../styles/input.css';
import EditAddTemplate from "./EditAddTemplate";

// TODO: check if there are possibilities to optimize this using inheritance
// eg: abstract EditAddTemplate
// requires: renderFormContent(), saveNew() and saveEdit()

// TODO: check further if there are possibilities to make this generic
// eg: EditAddTemplate<Schedule extends EditAddable>

export default function ScheduleEditAdd({add, edit, targetItem, clearEdit}) {
    const {user, setUser} = useUser();

    const nameInput = useRef();
    const intervalInput = useRef();
    
    function renderFormContent() {
        // TODO: fix name required
        // TODO: erzeuge eine kachel-schlange für die amplitude - pro kästchen soll eins der angelegten workouts ausgewählt werden können (jeder nur einmal)
        return (
            <form className="vertical-container">
                <input type="text" name="name" ref={nameInput} defaultValue={targetItem?.name ?? ''} required/>
                <label htmlFor="name">Name</label>

                <span><input type="number" name="interval" ref={intervalInput} defaultValue={targetItem?.intervalDays ?? 7}/> Tage</span>
                <label htmlFor="interval">Trainingsintervall</label>
            </form>
        );
    }

    // TODO: idea: generalize it using an array of functions that explain how to retrieve all relevant values
    const saveNew = useCallback(() => {
        const name = nameInput.current.value;
        const intervalDays = intervalInput.current.value;
        
        const newSchedule = new Schedule(name, intervalDays);
        const updatedUser = { ...user, schedules: [...user.schedules, newSchedule] };
        setUser(updatedUser);
    }, [nameInput, intervalInput, setUser, user]);
    // TODO: question: are useRefs ever changing? -> are they a dependency?

    const saveEdit = useCallback(() => {
        const name = nameInput.current.value;
        const intervalDays = intervalInput.current.value;
        
        const updatedSchedules = user.schedules.map(e => {
            if(e.id === targetItem.id) { // keep e's id but update all values
                return {...e, name, intervalDays}
            }
            return e;
        })
        const updatedUser = { ...user, schedules: updatedSchedules };
        setUser(updatedUser);
        clearEdit();
    }, [nameInput, intervalInput, user, targetItem, setUser, clearEdit]);

    const mainText = "Trainingsplan";
    // TODO: move this distinction between edit and add into edit add template -> beware of Neue(r)
    // TODO: maybe refactor parent by using some react idiomatic way to get parent link
    return(<>
        {add ? <EditAddTemplate title={`Neuer ${mainText}`} onSave={saveNew} parent="/schedules">
            {renderFormContent()}
        </EditAddTemplate> : <></>}
        {edit ? <EditAddTemplate title={`${mainText} bearbeiten`} onSave={saveEdit} onBack={() => clearEdit()}>
            {renderFormContent()}
        </EditAddTemplate> : <></>
    }</>);

}
