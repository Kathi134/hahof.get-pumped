import List from '../components/List';
import { LinkCircleButton } from '../components/input/CircleButton';
import { useCallback, useState } from 'react';
import { read as readExercises, destroy as deleteExercise } from '../model/Exercise';


export default function Exercises() {
    const [exercises, setExercises] = useState(readExercises())

    const handleDelete = useCallback((value) => {
        deleteExercise(value);
        setExercises(readExercises()); // todo: manually set readExercises() no matter what change it is might be redundant ?
    }, [])

    return (<>
        <div className='horizontal-container between'>
            <h1>Übungen</h1>
            <LinkCircleButton to='/exercises/create' icon="add"/>
        </div>
        <List data={exercises.sort((a, b) => a.name.localeCompare(b.name))} columns={['name']} deletable onDeleteConfirm={handleDelete}></List>
    </>);
}