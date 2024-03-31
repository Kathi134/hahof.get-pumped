import { useCallback, useRef, useState } from "react";
import { useUser } from "../../context/UserContext";
import { Schedule } from "../../model/Schedule";
import '../../styles/input.css';
import EditAddTemplate from "./EditAddTemplate";
import Select from 'react-select';
import WEEKDAYS from "../../model/Weekday";
import { multiRemoveStyle, selectTheme } from "../../styles/SelectMultiRemoveColor";


// TODO: check if there are possibilities to optimize this using inheritance
// eg: abstract EditAddTemplate
// requires: renderFormContent(), saveNew() and saveEdit()

// TODO: check further if there are possibilities to make this generic
// eg: EditAddTemplate<Schedule extends EditAddable>

export default function ScheduleEditAdd({add, edit, targetItem, clearEdit}) {
    const {user, setUser} = useUser();
    const [weekday, setWeekday] = useState(targetItem?.beginningDay ?? -1);

    const nameInput = useRef();
    const intervalInput = useRef();
    const beginningDayInput = useRef();
    
    const handleWeekdayChange = useCallback((value) => {
        setWeekday(value);
    }, [setWeekday]);

    function renderFormContent() {
        // TODO: fix name required
        // TODO: erzeuge eine kachel-schlange für die amplitude - pro kästchen soll eins der angelegten workouts ausgewählt werden können (jeder nur einmal)
        const options = WEEKDAYS.fullGer.map((w, i) => ({value: i, label: w}))
        const selectedOption = {value: weekday??-1, label: WEEKDAYS.fullGer[weekday] ?? 'Select ...'}

        return (
            <form className="vertical-container">
                <input type="text" name="name" ref={nameInput} defaultValue={targetItem?.name ?? ''} required/>
                <label htmlFor="name">Name</label>

                <span><input type="number" name="interval" ref={intervalInput} defaultValue={targetItem?.intervalDays ?? 7}/> Tage</span>
                <label htmlFor="interval">Trainingsintervall</label>

                <Select 
                    onChange={handleWeekdayChange} name="beginningDay" ref={beginningDayInput}
                    styles={multiRemoveStyle} theme={selectTheme} isClearable 
                    options={options} defaultValue={selectedOption} />
                <label htmlFor="beginningDay">Wochentag des Plan-Beginns</label>
            </form>
        );
    }

    // TODO: idea: generalize it using an array of functions that explain how to retrieve all relevant values
    const saveNew = useCallback(() => {
        const name = nameInput.current.value;
        const intervalDays = intervalInput.current.value;
        const beginningDay = beginningDayInput.current.getValue()[0]?.value;
        
        const newSchedule = new Schedule(name, intervalDays, [], beginningDay);
        const updatedUser = { ...user, schedules: [...user.schedules, newSchedule] };
        setUser(updatedUser);
    }, [nameInput, intervalInput, beginningDayInput, setUser, user]);

    const saveEdit = useCallback(() => {
        const name = nameInput.current.value;
        const intervalDays = intervalInput.current.value;
        const beginningDay = beginningDayInput.current.getValue()[0]?.value;
        
        const updatedSchedules = user.schedules.map(e => {
            if(e.id === targetItem.id) { // keep e's id and workouts, but update all property values
                return {...e, name, intervalDays, beginningDay}
            }
            return e;
        })
        const updatedUser = { ...user, schedules: updatedSchedules };
        setUser(updatedUser);
        clearEdit();
    }, [nameInput, intervalInput, beginningDayInput, user, targetItem, setUser, clearEdit]);

    const mainText = "Trainingsplan";
    // TODO: move this distinction between edit and add into edit add template -> beware of Neue(r)
    
    return(<>
        {add ? <EditAddTemplate title={`Neuer ${mainText}`} onSave={saveNew} parent="..">
            {renderFormContent()}
        </EditAddTemplate> : <></>}
        {edit ? <EditAddTemplate title={`${mainText} bearbeiten`} onSave={saveEdit} onBack={() => clearEdit()}>
            {renderFormContent()}
        </EditAddTemplate> : <></>
    }</>);

}
