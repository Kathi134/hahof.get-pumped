import CircleButton from "../components/input/CircleButton";
import Back from "../components/Back";
import { useParams } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useState } from "react";
import IconSelector from "../components/input/IconSelector";
import { FaTags } from "react-icons/fa6";
import { IoTime } from "react-icons/io5";

export default function ExerciseDetail() {
    const {id} = useParams();
    const {user} = useUser();
    const exercise = user.exercises.find(exercise => exercise.id === id);

    const [isEditing, setIsEditing] = useState(false)

    function handleSave() {
        setIsEditing(false);
        // const updatedUser = {...user, <>};
        // setUser(updatedUser);
    }

    const button = isEditing 
        ? <CircleButton icon="edit" effect={() => setIsEditing(true)} /> 
        : <CircleButton icon="save" effect={handleSave} />

    return(<>
        <div className="horizontal-container between">
            <Back to='/exercises' />
            <h1>{exercise.name}</h1>
            {button}
        </div>

        <div className="horizontal-container">
            <span className="icon-box padding-right"><IoTime color="var(--orange)" /></span>
            <span>{exercise.timeExpenditure} sekunden</span>
        </div>
        <div className="horizontal-container">
            <span className="icon-box padding-right"><FaTags color="var(--orange)" /></span>
            <span>{exercise.categories.map(c => c.name+' ')}</span>
        </div>
        <div className="justify top-margin">
            {exercise.description}
        </div>
    </>);
}