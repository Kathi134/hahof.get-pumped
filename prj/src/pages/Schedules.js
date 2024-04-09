import { LinkCircleButton } from '../components/input/CircleButton';
import { useUser } from '../context/UserContext';
import List from '../components/List';
import { useCallback } from 'react';
import { Schedule } from '../model/Schedule';

export default function Schedules() {
    const {user, setUser} = useUser();

    const deleteSchedule = useCallback((target) => {
        setUser(user => Schedule.destroy(user, target));
    }, [setUser]);

    return (<>
        <div className='horizontal-container between'>
            <h1>Trainingspläne</h1>
            <LinkCircleButton to='/schedules/create' icon="add"/>
        </div>
        <List data={user.schedules} columns={['name']} deletable onDeleteConfirm={deleteSchedule}></List>
    </>);
}