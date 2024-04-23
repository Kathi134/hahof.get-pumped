import { useCallback, useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import '../../styles/input.css';
import EditAddTemplate from "./EditAddTemplate";
import Select from 'react-select';
import { multiRemoveStyle, selectTheme } from "../../styles/SelectMultiRemoveColor";
import TimeSpanInput from "../input/TimeSpanInput";
import { CATEGORY_DUMP, findCategory } from "../../model/Category";
import { convertToSelectOption } from "../../extentions";
import { Workout } from "../../model/Workout";
import { useUser } from "../../context/UserContext";
import WorkoutItemListEditView from "./WorkoutItemListEditView";
import { Schedule } from "../../model/Schedule";

export default function WorkoutEditAdd({add, edit, targetItem, clearEdit, forSchedule}) {
    const [searchParams] = useSearchParams();
    const day = Number(searchParams.get('day'));
    const {user, setUser} = useUser();
    const {id} = useParams();
    const schedule = forSchedule ?? user.schedules.find(s => s.id === id);
    
    const [name, setName] = useState(targetItem?.name ?? '');
    const [categories, setCategories] = useState(targetItem?.categories?.map(c => findCategory(c.name)).map(convertToSelectOption) ?? []);
    const [estimatedTime, setEstimatedTime] = useState(targetItem?.usedTime ?? 0);
    const [workoutItems, setWorkoutItems] = useState(targetItem?.workoutItems ?? []);
    //  TODO: maybe instead of creating states for all properties create an empty workout?

    
    const handleCategoryChange = useCallback((value) => {
        const categories = value.map(x => x.value);
        setCategories(categories.map(convertToSelectOption))
        // TODO: order options in + workoutitem differently
    }, []);

    const saveChangesInMask = useCallback((updatedWorkoutItems) => {
        setWorkoutItems(updatedWorkoutItems);
        setEstimatedTime(updatedWorkoutItems.map(w => Number(w.usedTime)).reduce((a,b) => a+b))
    }, [setWorkoutItems, setEstimatedTime]);


    const saveNew = useCallback(() => {
        const newWorkout = new Workout(name, day, categories.map(c=>c.value), workoutItems);
        const updatedSchedule = Workout.add(schedule, newWorkout);
        setUser(user => Schedule.update(user, schedule.id, updatedSchedule))
    }, [categories, name, day, workoutItems, schedule, setUser]);

    const saveEdit = useCallback(() => {
        const updatedSchedule = Workout.update(schedule, targetItem.id, {name, day, categories: categories.map(c=>c.value), workoutItems})
        setUser(user => Schedule.update(user, schedule.id, updatedSchedule))
        clearEdit();
    }, [categories, name, day, workoutItems, schedule, setUser, targetItem, clearEdit])


    const options = CATEGORY_DUMP.map(convertToSelectOption)

    return(<>
        <EditAddTemplate 
            title={add ? "Neues Workout" : edit ? "Workout bearbeiten" : ''} 
            onSave={add ? saveNew : edit ? saveEdit : () => {}}
            parent={add ? '..' : undefined} 
            onBack={edit ? clearEdit : undefined}
        > 
            <div className="vertical-container">
                <h2 className="first">Details</h2>
                
                <input type="text" name="name" required value={name} onChange={(e) => setName(e.target.value)}/>
                <label htmlFor="name">Name</label>

                <Select 
                    onChange={handleCategoryChange} name="categories" isMulti styles={multiRemoveStyle} theme={selectTheme}
                    options={options} value={categories} />
                <label htmlFor="categories" >Kategorien</label>

                <TimeSpanInput disabled defaultValue={estimatedTime}/>
                <label htmlFor="beginningDay">Geschätzter Zeitaufwand</label>

                <WorkoutItemListEditView workoutItems={workoutItems} onSaveChanges={saveChangesInMask} />
            </div>
        </EditAddTemplate> 
    </>);

}
