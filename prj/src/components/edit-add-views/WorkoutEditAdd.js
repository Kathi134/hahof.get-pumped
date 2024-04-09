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
import { Schedule } from "../../model/Schedule";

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
    //  TODO: maybe instead of creating states for all properties create an empty workout?

    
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
        const updatedSchedule = Workout.add(schedule, newWorkout);
        setUser(user => Schedule.update(user, schedule.id, updatedSchedule))
    }, [getValues, day, workoutItems, schedule, setUser]);

    const saveEdit = useCallback(() => {
        const {name, categories} = getValues();
        const updatedSchedule = Workout.update(schedule, targetItem.id, {name, day, categories, workoutItems})
        setUser(user => Schedule.update(user, schedule.id, updatedSchedule))
        clearEdit();
    }, [getValues, day, workoutItems, schedule, setUser, targetItem, clearEdit])


    return(<>
        <EditAddTemplate 
            title={add ? "Neues Workout" : edit ? "Workout bearbeiten" : ''} 
            onSave={add ? saveNew : edit ? saveEdit : () => {}}
            parent={add ? '..' : undefined} 
            onBack={edit ? clearEdit : undefined}
        > 
            <div className="vertical-container">
                <h2 className="first">Details</h2>
                
                <input type="text" name="name" ref={nameInput} defaultValue={targetItem?.name ?? ''} required/>
                <label htmlFor="name">Name</label>

                <Select 
                    onChange={handleCategoryChange} name="categories" isMulti styles={multiRemoveStyle} theme={selectTheme} ref={categoryInput}
                    options={CATEGORY_DUMP.map(convertToSelectOption)} defaultValue={targetItem?.categories?.map(convertToSelectOption) ?? []} />
                <label htmlFor="categories" >Kategorien</label>

                <TimeSpanInput disabled defaultValue={estimatedTime}/>
                <label htmlFor="beginningDay">Geschätzter Zeitaufwand</label>

                <WorkoutItemListEditView workoutItems={workoutItems} onSaveChanges={saveChangesInMask} />
            </div>
        </EditAddTemplate> 
    </>);

}
