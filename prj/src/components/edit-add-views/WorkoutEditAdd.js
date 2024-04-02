import { useCallback, useRef, useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import '../../styles/input.css';
import EditAddTemplate from "./EditAddTemplate";
import Select from 'react-select';
import { multiRemoveStyle, selectTheme } from "../../styles/SelectMultiRemoveColor";
import TimeSpanInput from "../input/TimeSpanInput";
import { CATEGORY_DUMP } from "../../model/Category";
import { convertToSelectOption } from "../../extentions";
import CircleButton from "../input/CircleButton";
import WorkoutItemEditAdd from "./WorkoutItemEditAdd";
import { Workout } from "../../model/Workout";
import { useUser } from "../../context/UserContext";

export default function WorkoutEditAdd({add, edit, targetItem, clearEdit}) {
    const [searchParams] = useSearchParams();
    const day = Number(searchParams.get('day'));
    const {user, setUser} = useUser();
    const {id} = useParams();
    const schedule = user.schedules.find(s => s.id === id);

    const [isAddingWorkoutItem, setIsAddingWorkoutItem] = useState(false);
    
    const nameInput = useRef();
    const categoryInput = useRef();
    const [estimatedTime, setEstimatedTime] = useState(targetItem?.estimatedTime ?? 0);
    const [workoutItems, setWorkoutItems] = useState([]);
    
    
    const handleCategoryChange = useCallback((value) => {
        // order options in + workoutitem differently
    }, []);

    const handleWorkoutItemAdd = useCallback(() => {
        setIsAddingWorkoutItem(true);
    }, [setIsAddingWorkoutItem]);

    const handleItemSave = useCallback((item) => {
        setIsAddingWorkoutItem(false);
        const updatedWorkoutItems = [...workoutItems, item]
        setWorkoutItems(updatedWorkoutItems);
        setEstimatedTime(updatedWorkoutItems.map(w => Number(w.usedTime)).reduce((a,b) => a+b))
    }, [setIsAddingWorkoutItem, setWorkoutItems, workoutItems, setEstimatedTime]);

    function renderFormContent() {
        return (
            <form className="vertical-container">
                <h2 className="first">Details</h2> {/* TODO: maybe ausblendbar mit v */}
                <input type="text" name="name" ref={nameInput} defaultValue={targetItem?.name ?? ''} required/>
                <label htmlFor="name">Name</label>

                <Select 
                    onChange={handleCategoryChange} name="categories" isMulti styles={multiRemoveStyle} theme={selectTheme} ref={categoryInput}
                    options={CATEGORY_DUMP.map(convertToSelectOption)} defaultValue={targetItem?.categories?.map(convertToSelectOption) ?? []} />
                <label htmlFor="categories" >Kategorien</label>

                <TimeSpanInput disabled time={estimatedTime}/>
                <label htmlFor="beginningDay">Geschätzter Zeitaufwand</label>

                <div className="horizontal-container">
                    <h2 className="padding-right">Übungen</h2>
                    <CircleButton icon="add" effect={handleWorkoutItemAdd} className="top-margin" color="var(--mediumgrey)" size="1.1rem" />
                </div>
                <table role="list"><tbody>
                    {isAddingWorkoutItem ? <WorkoutItemEditAdd onSave={handleItemSave}/> : <></>}
                    {workoutItems.map(w => <tr key={w.id}><td>{w.exercise.name}</td></tr> )}
                </tbody></table>

            </form>
        );
    }

    const saveNew = useCallback(() => {
        console.log(day);
        const name = nameInput.current.value;
        const newWorkout = new Workout(name, day, workoutItems);
        const updatedSchedule = { ...schedule, workouts: [...schedule.workouts, newWorkout]}

        const updatedSchedules = user.schedules.map(s => s.id === updatedSchedule.id ? updatedSchedule : s);
        const updatedUser = { ...user, schedules: updatedSchedules };
        setUser(updatedUser);
    }, [nameInput, day, workoutItems, schedule, user, setUser]);

    // const saveEdit = useCallback(() => {
    //     const name = nameInput.current.value;
    //     const intervalDays = intervalInput.current.value;
    //     const beginningDay = beginningDayInput.current.getValue()[0]?.value;
        
    //     const updatedSchedules = user.schedules.map(e => {
    //         if(e.id === targetItem.id) { // keep e's id and workouts, but update all property values
    //             return {...e, name, intervalDays, beginningDay}
    //         }
    //         return e;
    //     })
    //     const updatedUser = { ...user, schedules: updatedSchedules };
    //     setUser(updatedUser);
    //     clearEdit();
    // }, [nameInput, intervalInput, beginningDayInput, user, targetItem, setUser, clearEdit]);
    function saveEdit() {console.log("edit")}

    const mainText = "Workout";
    
    return(<>
        {add ? <EditAddTemplate title={`Neues ${mainText}`} onSave={saveNew} parent="..">
            {renderFormContent()}
        </EditAddTemplate> : <></>}
        {edit ? <EditAddTemplate title={`${mainText} bearbeiten`} onSave={saveEdit} onBack={() => clearEdit()}>
            {renderFormContent()}
        </EditAddTemplate> : <></>
    }</>);

}
