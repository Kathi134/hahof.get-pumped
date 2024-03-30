import List from '../components/List';
import { useUser } from '../context/UserContext';
import CircleButton from '../components/input/CircleButton';

export default function Exercises() {
    const {user} = useUser();

    return (<>
        <div className='horizontal-container between'>
            <h1>Übungen</h1>
            <CircleButton to='/exercises/create' icon="add"/>
        </div>
        <List data={user.exercises} columns={['name']}></List>
    </>);
}