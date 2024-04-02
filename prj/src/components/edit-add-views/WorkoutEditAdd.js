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
    const [estimatedTime, setEstimatedTime] = useState(targetItem?.usedTime ?? 0);
    const [workoutItems, setWorkoutItems] = useState(targetItem?.workoutItems ?? []);
    
    const [idsWithDetailExpanded, setIdsWithDetailExpanded] = useState([]);

    const handleCategoryChange = useCallback((value) => {
        // TODO: order options in + workoutitem differently
    }, []);

    const handleWorkoutItemAdd = useCallback((event) => {
        event.preventDefault();
        setIsAddingWorkoutItem(true);
    }, [setIsAddingWorkoutItem]);

    function save(updatedWorkoutItems) {
        setWorkoutItems(updatedWorkoutItems);
        setEstimatedTime(updatedWorkoutItems.map(w => Number(w.usedTime)).reduce((a,b) => a+b))
    }
    
    const handleItemAdd = useCallback((item) => {
        setIsAddingWorkoutItem(false);
        const updatedWorkoutItems = [...workoutItems, item]
        save(updatedWorkoutItems)
    }, [workoutItems]);

    const handleItemEditSave = useCallback((item) => {
        const updatedIdsWithDetailExpanded = idsWithDetailExpanded.filter(i => i !== item.id)
        setIdsWithDetailExpanded(updatedIdsWithDetailExpanded);

        const updatedWorkoutItems = workoutItems.map(wi => wi.id === item.id ? item : wi);
        save(updatedWorkoutItems)
    }, [workoutItems])

    function toggleDetails(id) {
        const updatedIdsWithDetailExpanded = idsWithDetailExpanded.includes(id)
            ? idsWithDetailExpanded.filter(i => i !== id)
            : [...idsWithDetailExpanded, id];
        setIdsWithDetailExpanded(updatedIdsWithDetailExpanded);
    }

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
                    {isAddingWorkoutItem ? <></>
                        : <CircleButton icon="add" effect={handleWorkoutItemAdd} className="top-margin" color="var(--mediumgrey)" size="1.1rem" />}
                </div>
                <table role="list">{/*TODO: deletable */}
                    <tbody>
                        {isAddingWorkoutItem ? <WorkoutItemEditAdd add onSave={handleItemAdd} onBack={() => setIsAddingWorkoutItem(false)}/> : null}
                        {workoutItems.map(wi => {return idsWithDetailExpanded.includes(wi.id) 
                            ? <WorkoutItemEditAdd key={wi.id} edit onSave={handleItemEditSave} onBack={() => toggleDetails(wi.id)} targetItem={wi}/> 
                            : <tr key={wi.id}><td><div onClick={() => toggleDetails(wi.id)}>{wi.exercise.name}</div></td></tr>
                        })}
                    </tbody>
                </table>
            </form>
        );
    }

    const saveNew = useCallback(() => {
        const name = nameInput.current.value;
        const categories = categoryInput.current.getValue().map(x => x.value);
        const newWorkout = new Workout(name, day, categories, workoutItems);
        
        const updatedSchedule = { ...schedule, workouts: [...schedule.workouts, newWorkout]}
        const updatedSchedules = user.schedules.map(s => s.id === updatedSchedule.id ? updatedSchedule : s);

        const updatedUser = { ...user, schedules: updatedSchedules };
        setUser(updatedUser);
    }, [nameInput, day, workoutItems, schedule, user, setUser]);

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
