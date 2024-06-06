
import IconSelector from "../components/input/IconSelector";
import { useUser } from "../context/UserContext";
import { VscFolderActive } from "react-icons/vsc";
import { useCallback, useState } from "react";
import Calendar from './Calendar';
import '../styles/input.css'

export default function NextWorkouts({className}) {
    const {user, setUser} = useUser();
    const getScheduleFromId = useCallback((id) => {
        return user.schedules.find(s => s.id === id)
    }, [user]);
    const [schedule, setSchedule] = useState(getScheduleFromId(user.activeSchedule) ?? undefined)
    
    const handleSelectionSave = useCallback((value) => {
        const updatedUser = { ...user, activeSchedule: value.id, activeScheduleBegin: new Date() };
        setUser(updatedUser);
        setSchedule(getScheduleFromId(value.id));
    }, [getScheduleFromId, setUser, user]);


    return (<>
        <Calendar className={className} schedule={schedule}/>
        <IconSelector 
            selectedValue={schedule} options={user.schedules}
            selectionCallback={handleSelectionSave}
            fallbackSelectedValue="Kein aktiver Plan" em iconJSX={<VscFolderActive/>}
        />
    </>)
}