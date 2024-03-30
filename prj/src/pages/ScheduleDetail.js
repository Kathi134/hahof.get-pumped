import CircleButton from "../components/input/CircleButton";
import Back from "../components/edit-add-views/Back";
import { useParams } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useState } from "react";
import ScheduleEditAdd from "../components/edit-add-views/ScheduleEditAdd";
import { GrPowerCycle } from "react-icons/gr";
export default function ScheduleDetail() {
    const {id} = useParams();
    const {user} = useUser();
    const schedule = user.schedules.find(schedule => schedule.id === id);

    const [isEditing, setIsEditing] = useState(false)

    const parent = "/schedules"
    return(<> 
        {!isEditing
          ? <><div className="horizontal-container between">
                <Back to={parent} />
                <h1>{schedule.name}</h1>
                <CircleButton icon="edit" effect={() => setIsEditing(true)}/>
            </div>
            <h2 className="first">Details</h2>
            <div className="horizontal-container">
                <span className="icon-box padding-right"><GrPowerCycle color="var(--orange)"/></span>
                <span>{schedule.intervalDays} Tage</span>
            </div></>
          
          : <ScheduleEditAdd edit targetItem={schedule} clearEdit={() => setIsEditing(false)}/>
        }
    </>);
}