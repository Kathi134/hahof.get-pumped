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
    const [weekday, setWeekday] = useState(targetItem?.beginningDay ?? 0);

    const nameInput = useRef();
    const intervalInput = useRef();
    const beginningDayInput = useRef();
    
    
    const handleWeekdayChange = useCallback((value) => {
        setWeekday(value);
    }, [setWeekday]);


    const getValues = useCallback(() => {
        const name = nameInput.current.value;
        const intervalDays = intervalInput.current.value;
        const beginningDay = beginningDayInput.current.getValue()[0]?.value;
        return {name, intervalDays, beginningDay};
    }, [nameInput, intervalInput, beginningDayInput]);

    const saveNew = useCallback(() => {
        const {name, intervalDays, beginningDay} = getValues();
        const newSchedule = new Schedule(name, intervalDays, [], beginningDay);
        const updatedUser = { ...user, schedules: [...user.schedules, newSchedule] };
        setUser(updatedUser);
    }, [getValues, setUser, user]);

    const saveEdit = useCallback(() => {
        const {name, intervalDays, beginningDay} = getValues();
        const updatedSchedules = user.schedules.map(s => s.id === targetItem.id
            ? {...s, name, intervalDays, beginningDay}
            : s);
        const updatedUser = { ...user, schedules: updatedSchedules };
        setUser(updatedUser);
        clearEdit();
    }, [getValues, user, targetItem, setUser, clearEdit]);


    const options = WEEKDAYS.fullGer.map((w, i) => ({value: i, label: w}))
    const selectedOption = {value: weekday, label: WEEKDAYS.fullGer[weekday]}
    
    return(<>
        <EditAddTemplate 
            title={add ? "Neuer Trainingsplan" : edit ? "Trainingsplan bearbeiten" : ''} 
            onSave={add ? saveNew : edit ? saveEdit : () => {}}
            parent={add ? '..' : undefined} 
            onBack={edit ? clearEdit : undefined}
        >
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
        </EditAddTemplate>
    </>);

}
