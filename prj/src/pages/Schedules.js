import {SCHEDULE_DUMP} from '../model/Schedule'
import List from '../components/List';

export default function Schedules() {
    return (<>
        <h1>Trainingspläne</h1>
        <List data={SCHEDULE_DUMP} columns={['name']}></List>
    </>);
}