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

    
    const getValues = useCallback(() => {
        const name = nameInput.current.value;
        const categories = categoryInput.current.getValue().map(x => x.value);
        const description = descriptionInput.current.value;
        return {name, categories, description};
    }, [nameInput, categoryInput, descriptionInput])

    const saveNew = useCallback(() => {
        const {name, categories,  description} = getValues();
        const newExercise = new Exercise(name, categories, estimatedTime, description)
        const updatedUser = { ...user, exercises: [...user.exercises, newExercise] };
        setUser(updatedUser);
    }, [getValues, estimatedTime, user, setUser]);

    const saveEdit = useCallback(() => {
        const {name, categories,  description} = getValues();
        const updatedExercises = user.exercises.map(e => e.id === targetItem.id
            ? {...e, name, categories, estimatedTime, description}
            : e);
        const updatedUser = { ...user, exercises: updatedExercises };
        setUser(updatedUser);
        clearEdit();
    }, [getValues, estimatedTime, user, setUser, clearEdit, targetItem]);


    const options = CATEGORY_DUMP.map(convertToSelectOption)
    const selectedOption = targetItem?.categories?.map(convertToSelectOption) ?? []

    return(<>
        <EditAddTemplate 
            title={add ? "Neue Übung" : edit ? "Übung bearbeiten" : ''} 
            onSave={add ? saveNew : edit ? saveEdit : () => {}}
            parent={add ? '..' : undefined} 
            onBack={edit ? clearEdit : undefined}
        >
            <form className="vertical-container">
                <input type="text" name="name" ref={nameInput} required defaultValue={targetItem?.name ?? ''}/>
                <label htmlFor="name">Name</label> {/* TODO: fix required */}

                {/*TODO: on edit are already selected options in the options array again -> we should use .filter() */}
                <Select 
                    onChange={handleCategoryChange} name="categories" isMulti styles={multiRemoveStyle} theme={selectTheme} ref={categoryInput}
                    options={options} defaultValue={selectedOption} />
                <label htmlFor="categories" >Kategorien</label>

                <TimeSpanInput time={estimatedTime} setParentTime={setEstimatedTime}/>
                <label htmlFor="estimatedTime">Zeitaufwand/Satz (inkl. Erholung)</label>

                <div className="vertical-container">
                    <textarea name="description" ref={descriptionInput} defaultValue={targetItem?.description ?? ''}></textarea>
                    <label htmlFor="description">Beschreibung</label>
                </div>
            </form>
        </EditAddTemplate>
    </>);
}
