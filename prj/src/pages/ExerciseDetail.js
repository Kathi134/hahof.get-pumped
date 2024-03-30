import CircleButton from "../components/input/CircleButton";
import Back from "../components/Back";
import { useParams } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useState } from "react";
import IconSelector from "../components/input/IconSelector";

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
        {/*TODO: add icons instead*/}
        <div>Dauer: {exercise.timeExpenditure} sekunden</div>
        <div>Tags: {exercise.categories.map(c => c.name+' ')}</div>
        <div className="justify top-margin">
            {exercise.description}
        </div><br />

    </>);
}