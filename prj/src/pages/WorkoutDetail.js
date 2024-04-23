import { useUser } from "../context/UserContext";
import { useState } from "react";
import { useParams } from "react-router-dom";
import Back from "../components/edit-add-views/Back";
import { SimpleCircleButton } from "../components/input/CircleButton";
import WorkoutEditAdd from "../components/edit-add-views/WorkoutEditAdd";
import PropertyDisplay from "../components/PropertyDisplay";
import SetList from "../components/SetList";
import { secondsToHumanReadable } from "../extentions";

export default function WorkoutDetail() {
    const {sId, wId} = useParams();
    const {user} = useUser();
    const [isEditing, setIsEditing] = useState(false);
    const [idsWithDetailExpanded, setIdsWithDetailExpanded] = useState([]);

    const schedule = user.schedules.find(s => s.id === sId);
    const workout = schedule.workouts.find(w => w.id === wId);

    function toggleDetails(id) {
        const updatedIdsWithDetailExpanded = idsWithDetailExpanded.includes(id)
            ? idsWithDetailExpanded.filter(i => i !== id)
            : [...idsWithDetailExpanded, id];
        setIdsWithDetailExpanded(updatedIdsWithDetailExpanded);
    }

    return(!isEditing
       ? <>
            <div className="horizontal-container between">
                <Back/>
                <h1>{workout.name}</h1>
                <SimpleCircleButton icon="edit" onClick={() => setIsEditing(true)}/>
            </div>

            <h2 className="first">Details</h2>
            <PropertyDisplay icon='FaFolder'>
                {schedule.name}
            </PropertyDisplay>
            <PropertyDisplay icon='FaRegCalendarAlt'>
                Tag {workout.pointOfTimeInInterval+1} im Trainingsintervall
            </PropertyDisplay>
            <PropertyDisplay icon='IoTime'>
                {secondsToHumanReadable(workout.usedTime)}
            </PropertyDisplay>
            <PropertyDisplay icon='FaTags'>
                {workout.categories?.map(c => c.name).join(', ')}
            </PropertyDisplay>
            
            <h2>Übungen</h2>
            <table role="list"><tbody>
                {workout.workoutItems.map(wi => 
                    <tr key={wi.id}><td>
                        <div onClick={() => toggleDetails(wi.id)}>{wi.exercise.name}</div>
                        {idsWithDetailExpanded.includes(wi.id) ? <SetList sets={wi.sets}/> : <></>}
                    </td></tr>
                )}
            </tbody></table>
        </>
      : <WorkoutEditAdd edit targetItem={workout} clearEdit={() => setIsEditing(false)} forSchedule={schedule}/>
    );
}