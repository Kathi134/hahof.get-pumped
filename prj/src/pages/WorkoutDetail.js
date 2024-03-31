import { useUser } from "../context/UserContext";
import { useState } from "react";
import { useParams } from "react-router-dom";
import Back from "../components/edit-add-views/Back";
import CircleButton from "../components/input/CircleButton";
import List from "../components/List";

export default function WorkoutDetail() {
    const {sId, wId} = useParams();
    const {user} = useUser();
    const [isEditing, setIsEditing] = useState();

    const schedule = user.schedules.find(s => s.id === sId);
    const workout = schedule.workouts.find(w => w.id == wId);

    return(
        <>
            <div className="horizontal-container between">
                <Back/>
                <h1>{workout.name}</h1>
                <CircleButton icon="edit" effect={() => setIsEditing(true)}/>
            </div>

            <div>Plan: {schedule.name}</div>
            <div>Tag {workout.pointOfTimeInInterval+1} im Trainingsintervall</div>
            <div>Geschätzter Zeitaufwand: {Math.floor(workout.usedTime/60)}:{Math.floor(workout.usedTime%60)} min</div>
            
            <h2>Übungen</h2>
            <table role="list"><tbody>
                {workout.exercises.map(e => <tr key={e.id}> <td>{e['name']}</td> </tr> )}
            </tbody></table>

        </>
    );
}