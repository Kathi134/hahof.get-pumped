
import IconSelector from "../components/input/IconSelector";
import { useUser } from "../context/UserContext";
import { VscFolderActive } from "react-icons/vsc";
import { useCallback, useState } from "react";
import Calendar from './Calendar';
import '../styles/input.css'

// wenn home geöffnet wird nachdem es änderungen an dem aktiven schedule gab wirds nicht getrackt
// TODO: -> in active schedule maybe keine ganze reference speichern sondern ne id

export default function NextWorkouts({className}) {
    const {user, setUser} = useUser();
    const [schedule, setSchedule] = useState(user.activeSchedule)

    const handleSelectionSave = useCallback((value) => {
        const updatedUser = { ...user, activeSchedule: value };
        setUser(updatedUser);
        setSchedule(value);
    }, [setUser, user]);


    return (<>
        <Calendar className={className} schedule={schedule}/>
        <IconSelector 
            selectedValue={user.activeSchedule} options={user.schedules}
            selectionCallback={handleSelectionSave}
            fallbackSelectedValue="Kein aktiver Plan" em iconJSX={<VscFolderActive/>}
        />
    </>)
}