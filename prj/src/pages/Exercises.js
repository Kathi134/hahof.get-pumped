import List from '../components/List';
import { useUser } from '../context/UserContext';
import CircleButton from '../components/input/CircleButton';


export default function Exercises() {
    const {user, setUser} = useUser();

    function deleteExercise(exerciseToDelete) {
        const updatedUser = {...user, exercises: user.exercises.filter(e => e.id !== exerciseToDelete.id)};
        setUser(updatedUser);
    }

    return (<>
        <div className='horizontal-container between'>
            <h1>Übungen</h1>
            <CircleButton to='/exercises/create' icon="add"/>
        </div>
        <List data={user.exercises} columns={['name']} deletable onDeleteConfirm={deleteExercise}></List>
    </>);
}