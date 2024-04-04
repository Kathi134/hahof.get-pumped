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
import { RxCross2 } from "react-icons/rx";
import Dialog from "../input/Dialog";

export default function WorkoutEditAdd({add, edit, targetItem, clearEdit, forSchedule}) {
    const [searchParams] = useSearchParams();
    const day = Number(searchParams.get('day'));
    const {user, setUser} = useUser();
    const {id} = useParams();
    const schedule = forSchedule ?? user.schedules.find(s => s.id === id);
    console.dir(schedule)

    const [isAddingWorkoutItem, setIsAddingWorkoutItem] = useState(false);
    const [itemToDelete, setItemToDelete] = useState({})
    const deleteDialog = useRef();
    
    const nameInput = useRef();
    const categoryInput = useRef();
    const [estimatedTime, setEstimatedTime] = useState(targetItem?.usedTime ?? 0);
    const [workoutItems, setWorkoutItems] = useState(targetItem?.workoutItems ?? []);
    
    const [idsWithDetailExpanded, setIdsWithDetailExpanded] = useState([]);

    const handleCategoryChange = useCallback((value) => {
        // TODO: order options in + workoutitem differently
    }, []);

    const handleWorkoutItemActivateAdd = useCallback((event) => {
        event.preventDefault();
        setIsAddingWorkoutItem(true);
    }, [setIsAddingWorkoutItem]);

    const save = useCallback((updatedWorkoutItems) => {
        setWorkoutItems(updatedWorkoutItems);
        setEstimatedTime(updatedWorkoutItems.map(w => Number(w.usedTime)).reduce((a,b) => a+b))
    }, [setWorkoutItems, setEstimatedTime]);

    const handleDeleteClick = useCallback((item) => {
        console.log('delete clicked'+ JSON.stringify(item))
        setItemToDelete(item);
        deleteDialog.current.showModal();
    }, [setItemToDelete, deleteDialog]);

    const handleDialogConfirm = useCallback(() => {
        const updatedWorkoutItems = workoutItems.filter(wi => wi.id !== itemToDelete.id);
        save(updatedWorkoutItems)
        setItemToDelete({});
    }, [setItemToDelete, itemToDelete, workoutItems, save]);
    
    const handleItemAdd = useCallback((item) => {
        setIsAddingWorkoutItem(false);
        const updatedWorkoutItems = [...workoutItems, item]
        save(updatedWorkoutItems)
    }, [workoutItems, save]);

    const handleItemEditSave = useCallback((item) => {
        const updatedIdsWithDetailExpanded = idsWithDetailExpanded.filter(i => i !== item.id)
        setIdsWithDetailExpanded(updatedIdsWithDetailExpanded);

        const updatedWorkoutItems = workoutItems.map(wi => wi.id === item.id ? item : wi);
        save(updatedWorkoutItems)
    }, [workoutItems, idsWithDetailExpanded, save])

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
                        : <CircleButton icon="add" effect={handleWorkoutItemActivateAdd} className="top-margin" color="var(--mediumgrey)" size="1.1rem" />}
                </div>
                <table role="list">
                    <tbody>
                        {isAddingWorkoutItem ? <WorkoutItemEditAdd add onSave={handleItemAdd} onBack={() => setIsAddingWorkoutItem(false)}/> : null}
                        {workoutItems.map(wi => {return idsWithDetailExpanded.includes(wi.id) 
                            ? <WorkoutItemEditAdd key={wi.id} edit onSave={handleItemEditSave} onBack={() => toggleDetails(wi.id)} targetItem={wi}/> 
                            : <tr key={wi.id}><td><div className="horizontal-container between">
                                <span className='flex-item-extend' onClick={() => toggleDetails(wi.id)}>{wi.exercise.name}</span>
                                <span className="icon-box" onClick={() => handleDeleteClick(wi)}><RxCross2/></span>
                              </div></td></tr>
                        })}
                    </tbody>
                </table>
                <Dialog ref={deleteDialog} onCancel={() => setItemToDelete({})} onConfirm={handleDialogConfirm} text={`${itemToDelete?.exercise?.name} wirklich aus diesem Plan entfernen?`}/>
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

    const saveEdit = useCallback(() => {
        const name = nameInput.current.value;
        const categories = categoryInput.current.getValue().map(x => x.value);

        const updatedWorkouts = schedule.workouts.map(w => w.id !== targetItem.id ? w 
            : {...w, name, day, categories, workoutItems } )
        const updatedSchedule = { ...schedule, workouts: updatedWorkouts}
        const updatedSchedules = user.schedules.map(s => s.id === updatedSchedule.id ? updatedSchedule : s);

        const updatedUser = { ...user, schedules: updatedSchedules };
        setUser(updatedUser);
        clearEdit();
    }, [nameInput, day, workoutItems, schedule, user, setUser, targetItem, clearEdit])

    const mainText = "Workout";
    
    return(<>
        {add ? <EditAddTemplate title={`Neues ${mainText}`} onSave={saveNew} parent="..">
            {renderFormContent()} {/*TODO: move renderFormContent in extra Component WorkoutForm */}
        </EditAddTemplate> : <></>}
        {edit ? <EditAddTemplate title={`${mainText} bearbeiten`} onSave={saveEdit} onBack={() => clearEdit()}>
            {renderFormContent()}
        </EditAddTemplate> : <></>
    }</>);

}
