import CircleButton from "../components/input/CircleButton";
import Back from "../components/edit-add-views/Back";
import { useParams } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useState } from "react";
import ScheduleEditAdd from "../components/edit-add-views/ScheduleEditAdd";
import { GrPowerCycle } from "react-icons/gr";
import { FaArrowsRotate } from "react-icons/fa6";
import SquareChain from "../components/input/SquareChain";
import WEEKDAYS from '../model/Weekday'
import { FaArrowRightFromBracket } from "react-icons/fa6";


export default function ScheduleDetail() {
    const {id} = useParams();
    const {user} = useUser();
    const schedule = user.schedules.find(schedule => schedule.id === id);

    const [isEditing, setIsEditing] = useState(false)

    const workoutAtDay = [];
    schedule.workouts.forEach(w => workoutAtDay[w.pointOfTimeInInterval] = w);

    return(<> 
        {!isEditing
          ? <><div className="horizontal-container between">
                <Back />
                <h1>{schedule.name}</h1>
                <CircleButton icon="edit" effect={() => setIsEditing(true)}/>
            </div>
            
            <div className="horizontal-container">
                <span className="horizontal-container half">
                        <span className="icon-box padding-right"><FaArrowsRotate color="var(--orange)"/></span>
                    <span>{schedule.intervalDays} Tage</span>
                </span>
                {schedule.beginningDay !== undefined // explicit check for undefined because 0 is valid
                  ? <span className="horizontal-container half">
                        <span className="icon-box padding-right"><FaArrowRightFromBracket color="var(--orange)"/></span>
                        <span>{WEEKDAYS.fullGer[schedule.beginningDay]}</span>
                    </span>
                  : <></>
                }
            </div>
            
            <SquareChain numberOfSquares={schedule.intervalDays} objectAtIndex={workoutAtDay} beginningDay={schedule.beginningDay} />
            </>
          
          : <ScheduleEditAdd edit targetItem={schedule} clearEdit={() => setIsEditing(false)}/>
        }
    </>);
}