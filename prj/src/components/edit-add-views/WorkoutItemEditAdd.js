import '../../styles/input.css';
import Select from 'react-select';
import { multiRemoveStyle, selectTheme } from "../../styles/SelectMultiRemoveColor";
import CircleButton from "../input/CircleButton";
import { useUser } from '../../context/UserContext';
import { convertToSelectOption } from '../../extentions';
import { useRef, useState } from 'react';
import { useCallback } from 'react';
import { Set, WorkoutItem } from '../../model/WorkoutItem';
import AddSetButton from './AddSetButton';
import SetList from '../SetList';
import { MdCancel } from 'react-icons/md';

export default function WorkoutItemEditAdd({add, edit, targetItem, onBack, onSave}) {
    const { user } = useUser();
    const exerciseOptions = user.exercises.map(convertToSelectOption);
    const newExerciseInput = useRef();
    const workingWeightInput = useRef();
    const topWeightInput = useRef();
    const [sets, setSets] = useState(targetItem?.sets ?? []);

    const save = useCallback((event) => {
        event.preventDefault();
        const exerciseSelection = newExerciseInput.current.getValue()[0]?.value;

        // TODO: required check if there is a more idiomatic way to validate required fields/unmark them if dirty
        if(!exerciseSelection) {
            // TODO: error feedback that exercise is required
            console.error('no exerciseSelection')
            return;
        }
        if(sets.length === 0) {
            // TODO: error feedback that at least one set is required
            console.error('no sets')
            return;
        }

        const item = 
            add ? new WorkoutItem(exerciseSelection, sets)
            : edit ? {...targetItem, exerciseSelection, sets}
            : {}
        onSave(item);

    }, [newExerciseInput, sets, add, edit, targetItem, onSave]);


    const handleAddSetClick = useCallback((type) => {
        const value = type === 'top' 
            ? Number(topWeightInput.current.value)
            : Number(workingWeightInput.current.value);
        const newSet = ({
            'warmup': Set.calculateWarmUpFromWorkWeight(value),
            'work': new Set(value, 12),
            'top': new Set(value, 5),
            'drop': Set.calculateDropSetFromWorkWeight(value),
        })[type];
        setSets([...sets, newSet]);
    }, [topWeightInput, workingWeightInput, sets, setSets]);
    
    function handleDeleteSetClick(item) {
        setSets(sets.filter(s => s.id !== item.id));
    }

    const text = 'Übung';

    return (<tr><td><div className='vertical-container'>
        <div className='horizontal-container bottom-margin between'>
            <MdCancel onClick={onBack} color="var(--mediumgrey)" size="1.1rem"/>
            { add ? <h3>Neue {text}</h3> : <></>}
            { edit ? <h3>{text} bearbeiten</h3> : <></>}
            <CircleButton icon="save" effect={save} size="1.1rem"/>
        </div>

        <Select name='exercise' options={exerciseOptions} ref={newExerciseInput} required 
            defaultValue={edit ? convertToSelectOption(targetItem?.exercise) : exerciseOptions[0]}
            className="flex-item-extend" styles={multiRemoveStyle} theme={selectTheme} />    
        <label htmlFor='exercise'>Übung</label>

        <span className="horizontal-container between">
            <span className='half vertical-container'>
                <span><input type="number" inputMode='numeric' name="workingWeight" ref={workingWeightInput}/> kg</span>
                <label htmlFor="workingWeight">Arbeitsgewicht</label>
            </span>
            <span className='half vertical-container'>
                <span><input type="number" inputMode='numeric' name="topWeight" ref={topWeightInput}/> kg</span>
                <label htmlFor="topWeight">Topsatz-Gewicht</label>
            </span>
        </span>        
        
        <div className='vertical-container flex-item-extend'>
            <div name='sets' className='horizontal-container between flex-item-extend'>
                <AddSetButton title='WarmUp' onClick={handleAddSetClick} />
                <AddSetButton title='Work' onClick={handleAddSetClick} />
                <AddSetButton title='Top' onClick={handleAddSetClick} />
                <AddSetButton title='Drop' onClick={handleAddSetClick} />
            </div>
            <label htmlFor='sets' className={sets.length===0 ? 'no-bottom-padding' : ''}>Satz hinzufügen</label>
        </div>
        
        {sets.length !== 0 ? <SetList sets={sets} onDelete={handleDeleteSetClick} long/> : <></>}
    </div></td></tr>);
}