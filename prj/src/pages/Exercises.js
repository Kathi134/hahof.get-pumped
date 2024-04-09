import List from '../components/List';
import { LinkCircleButton } from '../components/input/CircleButton';
import { useCallback, useState } from 'react';
import { read as readExercises, destroy as deleteExercise, EXERCISE_DUMP } from '../model/Exercise';
import { useLocalStorage } from '../extentions';

export default function Exercises() {
    const [exercises, setExercises] = useLocalStorage("exercises", EXERCISE_DUMP);

    const handleDelete = useCallback((value) => {
        setExercises(exercises.filter(x => x.id !== value.id)); 
    }, [exercises, setExercises])

    return (<>
        <div className='horizontal-container between'>
            <h1>Übungen</h1>
            <LinkCircleButton to='/exercises/create' icon="add"/>
        </div>
        <List data={exercises.sort((a, b) => a.name.localeCompare(b.name))} columns={['name']} deletable onDeleteConfirm={handleDelete}></List>
    </>);
}