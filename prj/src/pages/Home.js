import { VscFolderActive } from "react-icons/vsc";
// import RandomQuote from "../components/RandomQuote";
import IconSelector from "../components/input/IconSelector";
import Calendar from 'react-calendar'
import '../styles/calendar.css'
import { useUser } from "../context/UserContext";

export default function Home() {
    const {user} = useUser();

    return (<>
        <h1>Get Pumped!</h1>
        <h2>Geplante Workouts</h2>
        <Calendar className='padding-bottom' />
        <IconSelector 
            selectedValue={user.activeSchedule} options={user.schedules}
            selectionCallback={user.setActiveSchedule.bind(user)}
            fallbackSelectedValue="Kein aktiver Plan" em iconJSX={<VscFolderActive/>}
        />
    </>);
}