import { useCallback, useRef, useState } from "react";
import Select from 'react-select';
import TimeSpanInput from "../input/TimeSpanInput";
import { useUser } from "../../context/UserContext";
import { convertToSelectOption } from "../../extentions";
import { CATEGORY_DUMP, Category } from "../../model/Category";
import { Exercise } from "../../model/Exercise";
import { multiRemoveStyle, selectTheme } from "../../styles/SelectMultiRemoveColor";
import '../../styles/input.css';
import EditAddTemplate from "./EditAddTemplate";


export default function ExerciseEditAdd({add, edit, targetItem, clearEdit}) {
    const {user, setUser} = useUser();

    const [estimatedTime, setEstimatedTime] = useState(targetItem?.estimatedTime ?? 150);
    const nameInput = useRef();
    const categoryInput = useRef();
    const descriptionInput = useRef();
    
    const handleCategoryChange = useCallback((value) => {
        const categories = value.map(x => x.value);
        const time = Category.getTimeExpenditure(150, categories);
        setEstimatedTime(time);
    }, [setEstimatedTime]);

    function renderFormContent() {
        // TODO: fix name required
        return (
            <form className="vertical-container">
                <input type="text" name="name" ref={nameInput} required defaultValue={targetItem?.name ?? ''}/>
                <label htmlFor="name">Name</label>

                <Select 
                    onChange={handleCategoryChange} name="categories" isMulti styles={multiRemoveStyle} theme={selectTheme} ref={categoryInput}
                    options={CATEGORY_DUMP.map(convertToSelectOption)} defaultValue={targetItem?.categories?.map(convertToSelectOption) ?? []} />
                <label htmlFor="categories" >Kategorien</label>

                <TimeSpanInput time={estimatedTime} setParentTime={setEstimatedTime}/>
                <label htmlFor="estimatedTime">Zeitaufwand/Satz (inkl. Erholung)</label>

                <div className="vertical-container">
                    <textarea name="description" ref={descriptionInput} defaultValue={targetItem?.description ?? ''}></textarea>
                    <label htmlFor="description">Beschreibung</label>
                </div>
            </form>
        );
    }

    const saveNew = useCallback(() => {
        const name = nameInput.current.value;
        const categories = categoryInput.current.getValue().map(x => x.value);
        const description = descriptionInput.current.value;

        const newExercise = new Exercise(name, categories, estimatedTime, description)
        const updatedUser = { ...user, exercises: [...user.exercises, newExercise] };
        setUser(updatedUser);
    }, [nameInput, categoryInput, descriptionInput, estimatedTime, user, setUser]);

    const saveEdit = useCallback(() => {
        const name = nameInput.current.value;
        const categories = categoryInput.current.getValue().map(x => x.value);
        const description = descriptionInput.current.value;
        
        const updatedExercises = user.exercises.map(e => {
            if(e.id === targetItem.id) { // keep e's id but update all values
                return {...e, name, categories, estimatedTime, description}
            }
            return e;
        })
        const updatedUser = { ...user, exercises: updatedExercises };
        setUser(updatedUser);
        clearEdit();
    }, [nameInput, categoryInput, descriptionInput, estimatedTime, user, setUser, clearEdit, targetItem]);

    const exerciseTitle = "Übung";
    return(<>
        {add ? <EditAddTemplate title={`Neue ${exerciseTitle}`} onSave={saveNew} parent="..">
            {renderFormContent()}
        </EditAddTemplate> : <></>}
        {edit ? <EditAddTemplate title={`${exerciseTitle} bearbeiten`} onSave={saveEdit} onBack={() => clearEdit()}>
            {renderFormContent()}
        </EditAddTemplate> : <></>
    }</>);
}
