import { useUser } from "../context/UserContext";
import { useState } from "react";
import { useParams } from "react-router-dom";
import Back from "../components/edit-add-views/Back";
import CircleButton from "../components/input/CircleButton";
import { FaFolder, FaRegCalendarAlt, FaTags } from 'react-icons/fa'
import { IoTime } from "react-icons/io5";
import WorkoutEditAdd from "../components/edit-add-views/WorkoutEditAdd";
import PropertyDisplay from "../components/PropertyDisplay";


export default function WorkoutDetail() {
    const {sId, wId} = useParams();
    const {user} = useUser();
    const [isEditing, setIsEditing] = useState(false);

    const schedule = user.schedules.find(s => s.id === sId);
    const workout = schedule.workouts.find(w => w.id === wId);

    return(!isEditing
       ? <>
            <div className="horizontal-container between">
                <Back/>
                <h1>{workout.name}</h1>
                <CircleButton icon="edit" effect={() => setIsEditing(true)}/>
            </div>

            <h2 className="first">Details</h2>
            <PropertyDisplay icon='FaFolder'>
                {schedule.name}
            </PropertyDisplay>
            <PropertyDisplay icon='FaRegCalendarAlt'>
                Tag {workout.pointOfTimeInInterval+1} im Trainingsintervall
            </PropertyDisplay>
            <PropertyDisplay icon='IoTime'>
                {Math.floor(workout.usedTime/60)}:{Math.floor(workout.usedTime%60)} min
            </PropertyDisplay>
            <PropertyDisplay icon='FaTags'>
                {workout.categories?.map(c => c.name).join(', ')}
            </PropertyDisplay>
            
            <h2>Übungen</h2>
            <table role="list"><tbody>
                {workout.exercises.map(e => <tr key={e.id}><td>{e['name']}</td></tr> )}
            </tbody></table>
        </>
      : <WorkoutEditAdd edit targetItem={workout} clearEdit={() => setIsEditing(false)} />
    );
}