import CircleButton from '../components/input/CircleButton';
import { useUser } from '../context/UserContext';
import List from '../components/List';
import { useCallback } from 'react';

export default function Schedules() {
    const {user, setUser} = useUser();

    const deleteSchedule = useCallback((target) => {
        const updatedUser = {...user, schedules: user.schedules.filter(s => s.id !== target.id)};
        setUser(updatedUser);
    }, [user, setUser]);

    return (<>
        <div className='horizontal-container between'>
            <h1>Trainingspläne</h1>
            <CircleButton to='/schedules/create' icon="add"/>
        </div>
        <List data={user.schedules} columns={['name']} deletable onDeleteConfirm={deleteSchedule}></List>
    </>);
}