import CircleButton from "../components/input/CircleButton";
import Back from "../components/edit-add-views/Back";
import { useParams } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useCallback, useState } from "react";
import ScheduleEditAdd from "../components/edit-add-views/ScheduleEditAdd";
import SquareChain from "../components/input/SquareChain";
import WEEKDAYS from '../model/Weekday'
import PropertyDisplay from "../components/PropertyDisplay";

// TODO: check if all savings write to user
// TODO: fix delete confirm
export default function ScheduleDetail() {
    const {id} = useParams();
    const {user, setUser} = useUser();
    const schedule = user.schedules.find(schedule => schedule.id === id);

    const [isEditing, setIsEditing] = useState(false)

    const workoutAtDay = [];
    schedule.workouts.forEach(w => workoutAtDay[w.pointOfTimeInInterval] = w);

    const deleteWorkout = useCallback((item) => {
        console.log(item)
        const updatedWorkouts = schedule.workouts.filter(w => w.id !== item.id);
        const updatedSchedules = user.schedules.map(s => {
            if(s.id === schedule.id) { 
                return {...s, workouts: updatedWorkouts}
            }
            return s;
        })
        console.log(updatedSchedules);
        const updatedUser = { ...user, schedules: updatedSchedules };
        setUser(updatedUser);
    }, [schedule, user, setUser]);

    return(<> 
        {!isEditing
          ? <><div className="horizontal-container between">
                <Back />
                <h1>{schedule.name}</h1>
                <CircleButton icon="edit" effect={() => setIsEditing(true)}/>
            </div>
            
            <div className="horizontal-container">
                <PropertyDisplay icon='FaArrowsRotate' className='half'>
                    {schedule.intervalDays} Tage
                </PropertyDisplay>
                {schedule.beginningDay !== undefined // explicit check for undefined because 0 is valid
                  ? <PropertyDisplay icon='FaArrowRightFromBracket' className='half'>
                      {WEEKDAYS.fullGer[schedule.beginningDay]}
                    </PropertyDisplay>
                  : <></>
                }
            </div>
            
            <SquareChain numberOfSquares={schedule.intervalDays} objectAtIndex={workoutAtDay} beginningDay={schedule.beginningDay} onDeleteConfirm={deleteWorkout}/>
            </>
          
          : <ScheduleEditAdd edit targetItem={schedule} clearEdit={() => setIsEditing(false)}/>
        }
    </>);
}