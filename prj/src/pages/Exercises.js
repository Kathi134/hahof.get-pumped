import List from '../components/List';
import { useUser } from '../context/UserContext';
import CircleButton from '../components/input/CircleButton';
import { useCallback } from 'react';


export default function Exercises() {
    const {user, setUser} = useUser();

    const deleteExercise = useCallback((exerciseToDelete) => {
        const updatedUser = {...user, exercises: user.exercises.filter(e => e.id !== exerciseToDelete.id)};
        setUser(updatedUser);
    }, [user, setUser]);

    return (<>
        <div className='horizontal-container between'>
            <h1>Übungen</h1>
            <CircleButton to='/exercises/create' icon="add"/>
        </div>
        <List data={user.exercises} columns={['name']} deletable onDeleteConfirm={deleteExercise}></List>
    </>);
}