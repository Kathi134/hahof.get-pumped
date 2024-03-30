import { useRef, useState } from "react";
import Select from 'react-select';
import Back from "../components/Back";
import CircleButton from "../components/input/CircleButton";
import TimeSpanInput from "../components/input/TimeSpanInput";
import { useUser } from "../context/UserContext";
import { convertToSelectOption } from "../extentions";
import { CATEGORY_DUMP, Category } from "../model/Category";
import { Exercise } from "../model/Exercise";
import { multiRemoveStyle, selectTheme } from "../styles/SelectMultiRemoveColor";
import '../styles/input.css';


export default function CreateExercise() {
    const {user, setUser} = useUser();

    const [estimatedTime, setEstimatedTime] = useState(150);
    const nameInput = useRef();
    const categoryInput = useRef();
    const descriptionInput = useRef();

    function addNewExercise() {
        const name = nameInput.current.value;
        const categories = categoryInput.current.getValue().map(x => x.value);
        const description = descriptionInput.current.value;
        
        const newExercise = new Exercise(name, categories, estimatedTime, description)
        const updatedUser = { ...user, exercises: [...user.exercises, newExercise] };
        setUser(updatedUser);
    }

    function handleCategoryChange(value) {
        const categories = value.map(x => x.value);
        const time = Category.getTimeExpenditure(150, categories);
        setEstimatedTime(time);
    }

    const parent = "/exercises"

    return(<>
        <div className="horizontal-container between">
            <Back to={parent} />
            <h1>Neue Übung</h1>
            <CircleButton icon="save" to={parent} effect={addNewExercise} />
        </div>

        <form className="vertical-container">
            <input type="text" name="name" ref={nameInput}/>
            <label htmlFor="name">Name</label>

            <Select onChange={handleCategoryChange} name="categories" isMulti options={CATEGORY_DUMP.map(convertToSelectOption)} styles={multiRemoveStyle} theme={selectTheme} ref={categoryInput}/>
            <label htmlFor="categories" >Kategorien</label>

            <TimeSpanInput time={estimatedTime} setParentTime={setEstimatedTime}/>
            <label htmlFor="estimatedTime">Zeitaufwand/Satz (inkl. Erholung)</label>

            <div className="vertical-container">
                <textarea ref={descriptionInput}></textarea>
                <label htmlFor="description">Beschreibung</label>
            </div>
        </form>
    </>);
}