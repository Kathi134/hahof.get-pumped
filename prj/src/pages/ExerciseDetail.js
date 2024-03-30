import CircleButton from "../components/input/CircleButton";
import Back from "../components/Back";
import { useParams } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useEffect, useState } from "react";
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

    useEffect(() => {
        console.log(isEditing)
    }, [isEditing])

    return(<>
        <div className="horizontal-container between">
            <Back to='/exercises' />
            <h1>{exercise.name}</h1>
            {isEditing 
                ? <CircleButton icon="save" effect={handleSave} /> 
                : <CircleButton icon="edit" effect={() => setIsEditing(true)} />}
        </div>

        <h2 className="first">Details</h2>
        <div className="horizontal-container">
            <span className="icon-box padding-right"><IoTime color="var(--orange)" /></span>
            <span>{exercise.timeExpenditure} Sek.</span>
        </div>
        <div className="horizontal-container">
            <span className="icon-box padding-right"><FaTags color="var(--orange)" /></span>
            <span>{exercise.categories.map(c => c.name).join(', ')}</span>
        </div>

        <h2>Beschreibung</h2>
        <div className="justify top-margin">
            {exercise.description}
        </div>
    </>);
}