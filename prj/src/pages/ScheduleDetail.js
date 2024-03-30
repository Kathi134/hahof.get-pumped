import CircleButton from "../components/input/CircleButton";
import Back from "../components/Back";
import { useParams } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function ScheduleDetail() {
    const {id} = useParams();
    const {user} = useUser();
    const schedule = user.schedules.find(schedule => schedule.id === id);

    const parent = "/schedules"
    return(<>
        <div className="horizontal-container between">
            <Back to={parent} />
            <h1>{schedule.name}</h1>
            <CircleButton icon="edit" />
        </div>
        <div>
            {schedule.description}
        </div>
    </>);
}