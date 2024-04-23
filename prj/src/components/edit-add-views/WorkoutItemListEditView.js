import { useCallback, useRef, useState } from "react";
import '../../styles/input.css';
import { SimpleCircleButton } from "../input/CircleButton";
import WorkoutItemEditAdd from "./WorkoutItemEditAdd";
import { RxCross2 } from "react-icons/rx";
import Dialog from "../input/Dialog";
import { WorkoutItem } from "../../model/WorkoutItem";

export default function WorkoutItemListEditView({workoutItems, onSaveChanges}) {
    const [idsWithDetailExpanded, setIdsWithDetailExpanded] = useState([]);
    const [isAddingWorkoutItem, setIsAddingWorkoutItem] = useState(false);
    const [itemToDelete, setItemToDelete] = useState({})
    const [openDialog, setOpenDialog] = useState(false);

    const toggleDetails = useCallback((id) => {
        setIdsWithDetailExpanded(idsWithDetailExpanded => 
            idsWithDetailExpanded.includes(id)
                ? idsWithDetailExpanded.filter(i => i !== id)
                : [...idsWithDetailExpanded, id]
        );
    }, []);

    // adding a new item
    const handleAttemptItemAdd = useCallback((event) => {
        event.preventDefault();
        setIsAddingWorkoutItem(() => true);
    }, []);

    const handleSaveItemAdd = useCallback((item) => {
        setIsAddingWorkoutItem(false);
        const updatedWorkoutItems = [...workoutItems, item]
        onSaveChanges(updatedWorkoutItems)
    }, [workoutItems, onSaveChanges]);


    // editing an item
    const handleSaveItemEdit = useCallback((item) => {
        setIdsWithDetailExpanded(idsWithDetailExpanded => idsWithDetailExpanded.filter(i => i !== item.id));
        const { exerciseSelection, sets } = item;
        const usedTime = WorkoutItem.calculateUsedTime(sets, exerciseSelection)
        const updatedWorkoutItems = workoutItems.map(wi => wi.id === item.id 
            ? {...wi, exercise: exerciseSelection, sets, usedTime} 
            : wi);
        onSaveChanges(updatedWorkoutItems)
    }, [workoutItems, onSaveChanges])


    // deleting an item
    const handleDeleteAttempt = useCallback((item) => {
        setItemToDelete(() => item);
        setOpenDialog(true);
    }, []);

    const handleDeleteConfirm = useCallback(() => {
        const updatedWorkoutItems = workoutItems.filter(wi => wi.id !== itemToDelete.id);
        onSaveChanges(updatedWorkoutItems)
        setItemToDelete(() => {});
        setOpenDialog(false);
    }, [itemToDelete, workoutItems, onSaveChanges]);

    const handleDeleteCancel = useCallback(() => {
        setItemToDelete(() => {});
        setOpenDialog(false);
    }, [itemToDelete, workoutItems, onSaveChanges]);


    return (<>
        <div className="horizontal-container">
            <h2 className="padding-right">Übungen</h2>
            {isAddingWorkoutItem ? <></>
                : <SimpleCircleButton icon="add" onClick={handleAttemptItemAdd} className="top-margin" color="var(--mediumgrey)" size="1.1rem" />}
        </div>
        <table role="list">
            <tbody>
                {isAddingWorkoutItem ? <WorkoutItemEditAdd add onSave={handleSaveItemAdd} onBack={() => setIsAddingWorkoutItem(false)}/> : null}
                {workoutItems.map(wi => idsWithDetailExpanded.includes(wi.id) 
                    ? <WorkoutItemEditAdd key={wi.id} edit onSave={handleSaveItemEdit} onBack={() => toggleDetails(wi.id)} targetItem={wi}/> 
                    : <tr key={wi.id}><td>
                        <div className="horizontal-container between">
                            <span className='flex-item-extend' onClick={() => toggleDetails(wi.id)}>{wi.exercise.name}</span>
                            <span className="icon-box" onClick={() => handleDeleteAttempt(wi)}><RxCross2/></span>
                        </div>
                    </td></tr>
                )}
            </tbody>
        </table>
        <Dialog isOpen={openDialog} onCancel={handleDeleteCancel} onConfirm={handleDeleteConfirm} 
            text={`${itemToDelete?.exercise?.name} wirklich aus diesem Plan entfernen?`}/>
    </>)
}