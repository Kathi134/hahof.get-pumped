import { VscFolderActive } from "react-icons/vsc";
// import RandomQuote from "../components/RandomQuote";
import IconSelector from "../components/IconSelector";
import {SCHEDULE_DUMP} from '../model/Schedule'
import Calendar from "../components/Calendar";

export default function Home() {
    return (<>
        <h1>Get Pumped!</h1>
        <h2>Geplante Workouts</h2>

        <Calendar />


        <div style={{border: "1px solid black", height:"200px" }}>Kalender-Dummy</div>
        <IconSelector value={SCHEDULE_DUMP[1]} iconJSX={<VscFolderActive/>} em options={SCHEDULE_DUMP}/>
    </>);
}