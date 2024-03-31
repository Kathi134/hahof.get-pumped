import { useParams } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function CreateWorkoutForSchedule() {
    const {user} = useUser();
    const {id, day} = useParams()

    const schedule = user.schedules.find(s => s.id === id);

    return (<>
        hello : create workout for {schedule.name} on {day}
    </>);
}