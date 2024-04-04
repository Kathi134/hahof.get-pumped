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
import Input from "../input/Input";


export default function ExerciseEditAdd({add, edit, targetItem, clearEdit}) {
    const {user, setUser} = useUser();

    const [estimatedTime, setEstimatedTime] = useState(targetItem?.estimatedTime ?? 150);
    const nameInput = useRef();
    const categoryInput = useRef();
    const descriptionInput = useRef();
    const [error, setError] = useState(false);
    
    const handleCategoryChange = useCallback((value) => {
        const categories = value.map(x => x.value);
        const time = Category.getTimeExpenditure(150, categories);
        setEstimatedTime(time);
    }, [setEstimatedTime]);

    function validate(e) {
        const value = e.target.value
        const error = {
            'name': (!value || value.length === 0)
        }[e.target.name] ?? false;
        if(error) {
            e.target.classList.add('error');
        } else {
            e.target.classList.remove('error');
        }
        setError(error);
        console.log(error)
    }

    function renderFormContent() {
        // TODO: fix name required
        return (
            <form className="vertical-container" onChange={validate}>
                <Input type='text' name='name' label='Name' ref={nameInput} defaultValue={targetItem?.name ?? ''} />
                {/* <input type="text" name="name" ref={nameInput} required defaultValue={targetItem?.name ?? ''}/>
                <label htmlFor="name">Name</label> */}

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
        console.log(error);

        const name = nameInput.current.value;
        const categories = categoryInput.current.getValue().map(x => x.value);
        const description = descriptionInput.current.value;

        const newExercise = new Exercise(name, categories, estimatedTime, description)
        const updatedUser = { ...user, exercises: [...user.exercises, newExercise] };
        setUser(updatedUser);
    }, [nameInput, categoryInput, descriptionInput, estimatedTime, user, setUser]);

    const saveEdit = useCallback(() => {
        if(error) return;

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
