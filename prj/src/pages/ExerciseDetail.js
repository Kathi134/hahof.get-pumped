import CircleButton from "../components/input/CircleButton";
import Back from "../components/edit-add-views/Back";
import { useParams } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useState } from "react";
import { FaTags } from "react-icons/fa6";
import { IoTime } from "react-icons/io5";
import ExerciseEditAdd from "../components/edit-add-views/ExerciseEditAdd";

export default function ExerciseDetail() {
    const {id} = useParams();
    const {user} = useUser();
    const exercise = user.exercises.find(exercise => exercise.id === id);

    const [isEditing, setIsEditing] = useState(false)

    return(<>
        {!isEditing 
          ? <><div className="horizontal-container between">
                <Back to='/exercises' />
                <h1>{exercise.name}</h1>
                <CircleButton icon="edit" effect={() => setIsEditing(true)} />
            </div>
            <h2 className="first">Details</h2>
            <div className="horizontal-container">
                <span className="icon-box padding-right"><IoTime color="var(--orange)" /></span>
                <span>{Math.floor(exercise.estimatedTime/60)}:{Math.floor(exercise.estimatedTime%60)} min / Satz</span> 
            </div>
            <div className="horizontal-container">
                <span className="icon-box padding-right"><FaTags color="var(--orange)" /></span>
                <span>{exercise.categories.map(c => c.name).join(', ')}</span>
            </div>
            <h2>Beschreibung</h2>
            <div className="justify top-margin">
                {exercise.description}
            </div></>

          : <ExerciseEditAdd edit targetItem={exercise} clearEdit={() => setIsEditing(false)}/>
        }
    </>);
}