import { useCallback, useRef, useState } from "react";
import Select from 'react-select';
import TimeSpanInput from "../input/TimeSpanInput";
import { convertToSelectOption } from "../../extentions";
import { CATEGORY_DUMP, Category } from "../../model/Category";
import { EXERCISE_DUMP, Exercise, add as addExercise, update as updatedExercise } from "../../model/Exercise";
import { multiRemoveStyle, selectTheme } from "../../styles/SelectMultiRemoveColor";
import '../../styles/input.css';
import EditAddTemplate from "./EditAddTemplate";
import { useLocalStorage } from "../../extentions";
import { useEffect } from "react";

export default function ExerciseEditAdd({add, edit, targetItem, clearEdit}) {
    const [exercises, setExercises] = useLocalStorage("exercises", EXERCISE_DUMP);

    const [estimatedTime, setEstimatedTime] = useState(targetItem?.estimatedTime ?? 150);
    const nameInput = useRef();
    const categoryInput = useRef();
    const descriptionInput = useRef();
    
    useEffect(() => {
        if(exercises) 
            console.log(`change to ${JSON.stringify(exercises)}`)
    }, [exercises]);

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
        const newItem = new Exercise(name, categories, estimatedTime, description);
        setExercises([...exercises, newItem]); // doesn't work because redirect is too early?
        console.log('save')
    }, [getValues, estimatedTime, exercises, setExercises]);

    const saveEdit = useCallback(() => {
        const {name, categories,  description} = getValues();
        const changes = {name, categories, estimatedTime, description}
        const updatedExercises = exercises.map(x => x.id === targetItem.id ? {...x, ...changes} : x);
        setExercises(...updatedExercises)
        clearEdit();
    }, [getValues, targetItem, estimatedTime, clearEdit, exercises, setExercises]);

    function test() {
        setExercises([new Exercise('foo', [], 180, 'fnord')]);
        
    }

    const options = CATEGORY_DUMP.map(convertToSelectOption)
    const selectedOptions = targetItem?.categories?.map(convertToSelectOption) ?? []

    return(<>
        <EditAddTemplate 
            title={add ? "Neue Übung" : edit ? "Übung bearbeiten" : ''} 
            onSave={add ? saveNew : edit ? saveEdit : () => {}}
            parent={add ? '..' : undefined} 
            onBack={edit ? clearEdit : undefined}
        >
            <div className="vertical-container">
                <button onClick={test}>Test</button>
                <input type="text" name="name" ref={nameInput} required defaultValue={targetItem?.name ?? ''}/>
                <label htmlFor="name">Name</label>

                <Select 
                    onChange={handleCategoryChange} name="categories" isMulti styles={multiRemoveStyle} theme={selectTheme} ref={categoryInput}
                    options={options} defaultValue={selectedOptions} />
                <label htmlFor="categories" >Kategorien</label>

                <TimeSpanInput defaultValue={estimatedTime} onChange={setEstimatedTime}/>
                <label htmlFor="estimatedTime">Zeitaufwand/Satz (inkl. Erholung)</label>

                <div className="vertical-container">
                    <textarea name="description" ref={descriptionInput} defaultValue={targetItem?.description ?? ''}></textarea>
                    <label htmlFor="description">Beschreibung</label>
                </div>
            </div>
        </EditAddTemplate>
    </>);
}
