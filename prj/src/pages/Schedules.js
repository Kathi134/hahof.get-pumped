import CircleButton from '../components/input/CircleButton';
import List from '../components/List';
import { useUser } from '../context/UserContext';

export default function Schedules() {
    const {user} = useUser();

    function handleAddClicked(event) {
        
    }

    return (<>
        <div className='horizontal-container between'>
            <h1>Trainingspläne</h1>
            <CircleButton to='/schedules/create' icon="add"/>
        </div>
        <List data={user.schedules} columns={['name']}></List>
    </>);
}