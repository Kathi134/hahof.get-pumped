import { SimpleCircleButton } from "../components/input/CircleButton";
import Back from "../components/edit-add-views/Back";
import { useParams } from "react-router-dom";
import { useState } from "react";
import PropertyDisplay from "../components/PropertyDisplay";
import ExerciseEditAdd from "../components/edit-add-views/ExerciseEditAdd";
import { find as findExercise } from "../model/Exercise";
import { useLocalStorage } from "../extentions";

export default function ExerciseDetail() {
    const {id} = useParams();
    const [exercises] = useLocalStorage('exercises', null)
    const exercise = exercises.find(x => x.id === id);

    const [isEditing, setIsEditing] = useState(false)

    return(<>
    
        {!isEditing 
          ? <><div className="horizontal-container between">
                <Back />
                <h1>{exercise.name}</h1>
                <SimpleCircleButton icon="edit" onClick={() => setIsEditing(true)} />
            </div>

            <h2 className="first">Details</h2>
            <PropertyDisplay icon='IoTime'>
                {Math.floor(exercise.estimatedTime/60)}:{Math.floor(exercise.estimatedTime%60)} min / Satz
            </PropertyDisplay>
            <PropertyDisplay icon='FaTags'>
                {exercise.categories.map(c => c.name).join(', ')}
            </PropertyDisplay>

            <h2>Beschreibung</h2>
            <div className="justify top-margin">
                {exercise.description}
            </div></>

          : <ExerciseEditAdd edit targetItem={exercise} clearEdit={() => setIsEditing(false)}/>
        }
    </>);
}