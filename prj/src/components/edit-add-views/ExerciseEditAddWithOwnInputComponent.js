import { useCallback, useRef, useState } from "react";
import { useUser } from "../../context/UserContext";
import { convertToSelectOption } from "../../extentions";
import { CATEGORY_DUMP, Category } from "../../model/Category";
import { Exercise } from "../../model/Exercise";
import '../../styles/input.css';
import EditAddTemplate from "./EditAddTemplate";
import Input from "../input/Input";


export default function ExerciseEditAddWithOwnInputComponent({add, edit, targetItem, clearEdit}) {
    const {user, setUser} = useUser();

    const [estimatedTime, setEstimatedTime] = useState(targetItem?.estimatedTime ?? 150);
    const nameInput = useRef();
    const categoryInput = useRef();
    const descriptionInput = useRef();
    const [error, setError] = useState([{ref: nameInput, error: true}]);
    
    const handleCategoryChange = useCallback((value) => {
        const categories = value.map(x => x.value);
        const time = Category.getTimeExpenditure(150, categories);
        setEstimatedTime(time);
    }, [setEstimatedTime]);

    function storeValidation(inputRef, inputError) {
        const name = inputRef.current.name;
        let updatedError = error.filter(i => i.current && i.current.name !== name);
        updatedError = [...updatedError, {ref: inputRef, error: inputError}]
        setError(updatedError);
    }

    function renderFormContent() {
        // TODO: fix name required
        return (
            <form className="vertical-container">
                <Input type='text' name='name' label='Name' 
                    ref={nameInput} defaultValue={targetItem?.name ?? ''} required onValidation={storeValidation} />

                <Input type='select' name="categories" label='Kategorien' 
                    ref={categoryInput} isMulti onChange={handleCategoryChange}
                    options={CATEGORY_DUMP.map(convertToSelectOption)} 
                    defaultValue={targetItem?.categories?.map(convertToSelectOption) ?? []} />

                <Input type='timespan' name='time' label='Zeitaufwand/Satz (inkl. Erholung)' 
                    time={estimatedTime} setTime={setEstimatedTime} />

                <Input type='textarea' name='description' label='Beschreibung' 
                    ref={descriptionInput} defaultValue={targetItem?.description ?? ''} />
            </form>
        );
    }

    const validate = useCallback(() => {
        console.log(error)
        if(error.some(e => e.error)) {
            error.filter(e => e.error).forEach(e => e.ref.current.classList.add('error'))
            return false;
        }
        return true;
    })

    const getValues = useCallback(() => {
        const name = nameInput.current.value;
        const categories = categoryInput.current.getValue().map(x => x.value);
        const description = descriptionInput.current.value;
        return {name, categories, description};
    }, [nameInput, categoryInput, descriptionInput])

    const saveNew = useCallback((e) => {
        if(!validate()) {
            e.preventDefault();
            return;
        }

        const {name, categories,  description} = getValues();

        const newExercise = new Exercise(name, categories, estimatedTime, description)
        const updatedUser = { ...user, exercises: [...user.exercises, newExercise] };
        setUser(updatedUser);
    }, [validate, getValues, estimatedTime, user, setUser]);

    const saveEdit = useCallback((e) => {
        if(!validate()) {
            e.preventDefault();
            return;
        }

        const {name, categories,  description} = getValues();
        
        const updatedExercises = user.exercises.map(e => e.id !== targetItem.id ? e
            : {...e, name, categories, estimatedTime, description});
        const updatedUser = { ...user, exercises: updatedExercises };
        setUser(updatedUser);
        clearEdit();
    }, [validate, getValues, estimatedTime, user, setUser, clearEdit, targetItem]);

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
