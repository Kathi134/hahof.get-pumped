import List from '../components/List';
import { useUser } from '../context/UserContext';
import { LinkCircleButton } from '../components/input/CircleButton';
import { useCallback } from 'react';
import { Exercise } from '../model/Exercise';


export default function Exercises() {
    const {user, setUser} = useUser();

    const deleteExercise = useCallback((exerciseToDelete) => {
        setUser(user => Exercise.destroy(user, exerciseToDelete));
    }, [setUser]);
    

    return (<>
        <div className='horizontal-container between'>
            <h1>Übungen</h1>
            <LinkCircleButton to='/exercises/create' icon="add"/>
        </div>
        <List data={user.exercises.sort((a, b) => a.name.localeCompare(b.name))} columns={['name']} deletable onDeleteConfirm={deleteExercise}></List>
    </>);
}