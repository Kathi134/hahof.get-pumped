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
import { RxCross2 } from 'react-icons/rx';
import { TbRepeat } from "react-icons/tb";

export default function WorkoutItemEditAdd({onSave}) {
    const { user } = useUser();
    const exerciseOptions = user.exercises.map(convertToSelectOption);
    const newExerciseInput = useRef();
    const workingWeightInput = useRef();
    const topWeightInput = useRef();
    const [sets, setSets] = useState([]);

    const handleExerciseAddSave = useCallback((event) => {
        event.preventDefault();
        const exerciseSelection = newExerciseInput.current.getValue()[0]?.value;

        // TODO: check if there is a more idiomatic way to validate required fields/unmark them if dirty
        if(!exerciseSelection) {
            // TODO: error message that exercise is required
            return;
        }
        if(sets.length === 0) {
            // TODO: error message that at least one set is required
            return;
        }

        const item = new WorkoutItem(exerciseSelection, sets);

        onSave(item);
    }, [newExerciseInput, sets, onSave]);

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

    return (<tr><td className='no-border vertical-container'>
        <div className='horizontal-container bottom-margin between'>
            <h3>Neue Übung</h3>
            <CircleButton icon="save" effect={handleExerciseAddSave} size="1.1rem"/>
        </div>

        {/* TODO: fix required */}
        <Select name='exercise' options={exerciseOptions} ref={newExerciseInput} required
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
        
        {sets.length === 0 
          ? <></>
          : <>  <div className='vertical-container sets half'>
                {sets.map(s => 
                    <div key={s.id} className='horizontal-container between'>
                        <div className='horizontal-container padding-right'>
                            <div className='fixed-width center black'>{s.reps}</div> 
                            <div className="icon-box"><TbRepeat/></div>
                        </div>   
                        <div className='horizontal-container'>
                            <div className='fixed-width center black'>{s.weight}</div> 
                            <span>&nbsp;kg</span>
                        </div>
                        <div className="icon-box" onClick={() => handleDeleteSetClick(s)}><RxCross2/></div>
                    </div>
                )}
                </div>
                <label className='no-bottom-padding'>Sätze</label>
            </>
        }
    </td></tr>);
}