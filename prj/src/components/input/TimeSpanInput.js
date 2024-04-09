import { useState, useEffect, useCallback } from "react";

export default function TimeSpanInput({defaultValue, onChange, disabled}) {
    const time = defaultValue; // TODO CHAGNE
    const [minutes, setMinutes] = useState(Math.floor(time/60));
    const [seconds, setSeconds] = useState(time%60);

    useEffect(() => {
        setMinutes(Math.floor(time / 60));
        setSeconds(Math.floor(time % 60));
    }, [time]);
    
    const updateValue = useCallback((minutes, seconds) => {
        onChange(minutes*60 + seconds);
    }, [onChange]);

    const onMinutesChange = useCallback((event) => {
        const newMinutes = Number(event.target.value);
        setMinutes(newMinutes);
        updateValue(newMinutes, seconds);
    }, [setMinutes, updateValue, seconds]);

    const onSecondsChange = useCallback((event) => {
        const newSeconds = Number(event.target.value);
        setSeconds(newSeconds);
        updateValue(minutes, newSeconds);
    }, [setSeconds, updateValue, minutes]);

    return (<>
        <span className="horizontal-container between">
            <span className="half">
                <input disabled={disabled} type="number" step="1" min='0' name="minutes" value={minutes} onChange={onMinutesChange}/> 
                <label htmlFor="minutes">min.</label>
            </span>
            <span className="half">
                <input disabled={disabled} type="number" step="1" min='0' max='59' name="seconds" value={seconds} onChange={onSecondsChange}/> 
                <label htmlFor="seconds">sec.</label>
            </span>
        </span>
    </>);
}