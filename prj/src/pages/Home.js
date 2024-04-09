import { VscFolderActive } from "react-icons/vsc";
import RandomQuote from "../components/RandomQuote";
import IconSelector from "../components/input/IconSelector";
import Calendar from 'react-calendar'
import '../styles/calendar.css'
import { useCallback } from "react";
import { read as readUser, update as updateUser} from "../model/User";

export default function Home() {
    const user = readUser();

    const handleSelectionSave = useCallback((value) => {
        updateUser({ activeSchedule: value });
    }, []);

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