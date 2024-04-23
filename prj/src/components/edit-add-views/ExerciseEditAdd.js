import { useCallback, useState } from "react";
import Select from 'react-select';
import TimeSpanInput from "../input/TimeSpanInput";
import { useUser } from "../../context/UserContext";
import { convertToSelectOption } from "../../extentions";
import { CATEGORY_DUMP, Category, findCategory } from "../../model/Category";
import { Exercise } from "../../model/Exercise";
import { multiRemoveStyle, selectTheme } from "../../styles/SelectMultiRemoveColor";
import '../../styles/input.css';
import EditAddTemplate from "./EditAddTemplate";

export default function ExerciseEditAdd({add, edit, targetItem, clearEdit}) {
    const {setUser} = useUser();

    const [estimatedTime, setEstimatedTime] = useState(targetItem?.estimatedTime ?? 150);
    const [name, setName] = useState(targetItem?.name ?? '')
    const [description, setDescription] = useState(targetItem?.description ?? '')
    const [categories, setCategories] = useState(targetItem?.categories?.map(c => findCategory(c.name)).map(convertToSelectOption) ?? []);

    const handleCategoryChange = useCallback((value) => {
        const categories = value.map(x => x.value);
        setCategories(categories.map(convertToSelectOption))
        const time = Category.getTimeExpenditure(150, categories);
        setEstimatedTime(time);
    }, [setEstimatedTime]);


    const saveNew = useCallback(() => {
        const newExercise = new Exercise(name, categories.map(c=>c.value), estimatedTime, description)
        setUser(user => Exercise.add(user, newExercise));
    }, [name, categories, description, estimatedTime, setUser]);

    const saveEdit = useCallback(() => {
        setUser(user => Exercise.update(user, targetItem.id, {name, categories: categories.map(c=>c.value), estimatedTime, description}))
        clearEdit();
    }, [targetItem, name, categories, description, estimatedTime, setUser, clearEdit]);


    const options = CATEGORY_DUMP.map(convertToSelectOption)

    return(<>
        <EditAddTemplate 
            title={add ? "Neue Übung" : edit ? "Übung bearbeiten" : ''} 
            onSave={add ? saveNew : edit ? saveEdit : () => {}}
            parent={add ? '..' : undefined} 
            onBack={edit ? clearEdit : undefined}
        >
            <div className="vertical-container">
                <input type="text" name="name" required value={name} onChange={(e) => setName(e.target.value)}/>
                <label htmlFor="name">Name</label>

                <Select 
                    onChange={handleCategoryChange} name="categories" isMulti styles={multiRemoveStyle} theme={selectTheme}
                    options={options} value={categories} />
                <label htmlFor="categories" >Kategorien</label>

                <TimeSpanInput defaultValue={estimatedTime} onChange={setEstimatedTime}/>
                <label htmlFor="estimatedTime">Zeitaufwand/Satz (inkl. Erholung)</label>
                {/* todo evtl default value zu value chagnen`? */}

                <div className="vertical-container">
                    <textarea name="description" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
                    <label htmlFor="description">Beschreibung</label>
                </div>
            </div>
        </EditAddTemplate>
    </>);
}
