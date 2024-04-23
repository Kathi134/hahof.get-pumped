import { useCallback, useState } from "react";
import { useUser } from "../../context/UserContext";
import { Schedule } from "../../model/Schedule";
import '../../styles/input.css';
import EditAddTemplate from "./EditAddTemplate";
import Select from 'react-select';
import WEEKDAYS from "../../model/Weekday";
import { multiRemoveStyle, selectTheme } from "../../styles/SelectMultiRemoveColor";


// TODO: check if there are possibilities to optimize this using inheritance
// eg: abstract EditAddTemplate
// requires: getValues(), saveNew() and saveEdit()

// TODO: check further if there are possibilities to make this generic
// eg: EditAddTemplate<Schedule extends EditAddable>

export default function ScheduleEditAdd({add, edit, targetItem, clearEdit}) {
    const { setUser } = useUser();
    const [name, setName] = useState(targetItem?.name ?? '');
    const [intervalDays, setIntervalDays] = useState(targetItem?.intervalDays ?? 7);
    const [beginningDay, setBeginningDay] = useState({
        value: targetItem?.beginningDay ?? 0, 
        label: WEEKDAYS.fullGer[targetItem?.beginningDay ?? 0]
    });

    const saveNew = useCallback(() => {
        const newSchedule = new Schedule(name, intervalDays, [], beginningDay.value);
        setUser(user => Schedule.add(user, newSchedule));
    }, [name, intervalDays, beginningDay, setUser]);

    const saveEdit = useCallback(() => {
        setUser(user => Schedule.update(user, targetItem.id, {name, intervalDays, beginningDay: beginningDay.value}))
        clearEdit();
    }, [name, intervalDays, beginningDay, targetItem, setUser, clearEdit]);


    const options = WEEKDAYS.fullGer.map((w, i) => ({value: i, label: w}))
    
    return(<>
        <EditAddTemplate 
            title={add ? "Neuer Trainingsplan" : edit ? "Trainingsplan bearbeiten" : ''} 
            onSave={add ? saveNew : edit ? saveEdit : () => {}}
            parent={add ? '..' : '.'} 
            onBack={edit ? clearEdit : undefined}
        >
            <div className="vertical-container">
                <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} required/>
                <label htmlFor="name">Name</label>

                <span><input type="number" name="interval" value={intervalDays} onChange={(e) => setIntervalDays(e.target.value)}/> Tage</span>
                <label htmlFor="interval">Trainingsintervall</label>

                <Select 
                    onChange={setBeginningDay} name="beginningDay"
                    styles={multiRemoveStyle} theme={selectTheme} isClearable 
                    options={options} value={beginningDay} />
                <label htmlFor="beginningDay">Wochentag des Plan-Beginns</label>
            </div>
        </EditAddTemplate>
    </>);

}
