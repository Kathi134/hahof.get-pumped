import CircleButton from '../components/input/CircleButton';
import { useUser } from '../context/UserContext';
import List from '../components/List';

export default function Schedules() {
    const {user, setUser} = useUser();

    function deleteSchedule(target) {
        const updatedUser = {...user, schedules: user.schedules.filter(s => s.id !== target.id)};
        setUser(updatedUser);
    }

    return (<>
        <div className='horizontal-container between'>
            <h1>Trainingspläne</h1>
            <CircleButton to='/schedules/create' icon="add"/>
        </div>
        <List data={user.schedules} columns={['name']} deletable onDeleteConfirm={deleteSchedule}></List>
    </>);
}