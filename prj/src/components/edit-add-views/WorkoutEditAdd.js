import { useCallback, useRef, useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import '../../styles/input.css';
import EditAddTemplate from "./EditAddTemplate";
import Select from 'react-select';
import { multiRemoveStyle, selectTheme } from "../../styles/SelectMultiRemoveColor";
import TimeSpanInput from "../input/TimeSpanInput";
import { CATEGORY_DUMP } from "../../model/Category";
import { convertToSelectOption } from "../../extentions";
import { Workout } from "../../model/Workout";
import { useUser } from "../../context/UserContext";
import WorkoutItemListEditView from "./WorkoutItemListEditView";

export default function WorkoutEditAdd({add, edit, targetItem, clearEdit, forSchedule}) {
    const [searchParams] = useSearchParams();
    const day = Number(searchParams.get('day'));
    const {user, setUser} = useUser();
    const {id} = useParams();
    const schedule = forSchedule ?? user.schedules.find(s => s.id === id);
    
    const nameInput = useRef();
    const categoryInput = useRef();
    const [estimatedTime, setEstimatedTime] = useState(targetItem?.usedTime ?? 0);
    const [workoutItems, setWorkoutItems] = useState(targetItem?.workoutItems ?? []);

    
    const handleCategoryChange = useCallback((value) => {
        // TODO: order options in + workoutitem differently
    }, []);

    const saveChangesInMask = useCallback((updatedWorkoutItems) => {
        setWorkoutItems(updatedWorkoutItems);
        setEstimatedTime(updatedWorkoutItems.map(w => Number(w.usedTime)).reduce((a,b) => a+b))
    }, [setWorkoutItems, setEstimatedTime]);


    const getValues = useCallback(() => {
        const name = nameInput.current.value;
        const categories = categoryInput.current.getValue().map(x => x.value);
        return {name, categories};
    }, [nameInput, categoryInput]);

    const saveNew = useCallback(() => {
        const {name, categories} = getValues();
        const newWorkout = new Workout(name, day, categories, workoutItems);
        
        const updatedSchedule = { ...schedule, workouts: [...schedule.workouts, newWorkout]}
        const updatedSchedules = user.schedules.map(s => s.id === updatedSchedule.id ? updatedSchedule : s);

        const updatedUser = { ...user, schedules: updatedSchedules };
        setUser(updatedUser);
    }, [getValues, day, workoutItems, schedule, user, setUser]);

    const saveEdit = useCallback(() => {
        const {name, categories} = getValues();
        const exercises = workoutItems.map(wi => wi.exercise);
        const usedTime = workoutItems.map(wi => wi.usedTime).reduce((a,b) => a+b, 0);
        const updatedWorkouts = schedule.workouts.map(w => w.id === targetItem.id
            ? {...w, name, day, categories, workoutItems, exercises, usedTime } 
            : w);
        const updatedSchedule = { ...schedule, workouts: updatedWorkouts}
        const updatedSchedules = user.schedules.map(s => s.id === updatedSchedule.id ? updatedSchedule : s);

        const updatedUser = { ...user, schedules: updatedSchedules };
        setUser(updatedUser);
        clearEdit();
    }, [getValues, day, workoutItems, schedule, user, setUser, targetItem, clearEdit])


    return(<>
        <EditAddTemplate 
            title={add ? "Neues Workout" : edit ? "Workout bearbeiten" : ''} 
            onSave={add ? saveNew : edit ? saveEdit : () => {}}
            parent={add ? '..' : undefined} 
            onBack={edit ? clearEdit : undefined}
        > 
            <form className="vertical-container">
                <h2 className="first">Details</h2>
                
                <input type="text" name="name" ref={nameInput} defaultValue={targetItem?.name ?? ''} required/>
                <label htmlFor="name">Name</label>

                <Select 
                    onChange={handleCategoryChange} name="categories" isMulti styles={multiRemoveStyle} theme={selectTheme} ref={categoryInput}
                    options={CATEGORY_DUMP.map(convertToSelectOption)} defaultValue={targetItem?.categories?.map(convertToSelectOption) ?? []} />
                <label htmlFor="categories" >Kategorien</label>

                <TimeSpanInput disabled time={estimatedTime}/>
                <label htmlFor="beginningDay">Geschätzter Zeitaufwand</label>

                <WorkoutItemListEditView workoutItems={workoutItems} onSaveChanges={saveChangesInMask} />
            </form>
        </EditAddTemplate> 
    </>);

}
