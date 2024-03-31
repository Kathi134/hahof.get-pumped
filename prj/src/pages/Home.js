import { VscFolderActive } from "react-icons/vsc";
import RandomQuote from "../components/RandomQuote";
import IconSelector from "../components/input/IconSelector";
import Calendar from 'react-calendar'
import '../styles/calendar.css'
import { useUser } from "../context/UserContext";
import { useCallback } from "react";

export default function Home() {
    const {user, setUser} = useUser();

    const handleSelectionSave = useCallback((value) => {
        const updatedUser = { ...user, activeSchedule: value };
        setUser(updatedUser);
    }, [setUser, user]);

    return (<>
        <h1>Get Pumped!</h1>
        <h2 className="first">Geplante Workouts</h2>
        <Calendar className='padding-bottom' />
        <IconSelector 
            selectedValue={user.activeSchedule} options={user.schedules}
            selectionCallback={handleSelectionSave}
            fallbackSelectedValue="Kein aktiver Plan" em iconJSX={<VscFolderActive/>}
        />
        <RandomQuote />
    </>);
}