import { useState, useEffect } from "react";

export default function TimeSpanInput({time, setParentTime}) {
    const [minutes, setMinutes] = useState(Math.floor(time/60));
    const [seconds, setSeconds] = useState(time%60);

    useEffect(() => {
        setMinutes(Math.floor(time / 60));
        setSeconds(Math.floor(time % 60));
    }, [time]);
    

    function onMinutesChange(event) {
        const newMinutes = Number(event.target.value);
        setMinutes(newMinutes);
        updateValue(newMinutes, seconds);
    }

    function onSecondsChange(event) {
        const newSeconds = Number(event.target.value);
        setSeconds(newSeconds);
        updateValue(minutes, newSeconds);
    }
    
    function updateValue(minutes, seconds) {
        console.log()
        setParentTime(minutes*60 + seconds);
    }

    return (<>
        <span className="horizontal-container between">
            <span className="half">
                <input type="number" step="1" name="minutes" value={minutes} onChange={onMinutesChange}/> 
                <label htmlFor="minutes">min.</label>
            </span>
            <span className="half">
                <input type="number" step="5" name="seconds" value={seconds} onChange={onSecondsChange}/> 
                <label htmlFor="seconds">sec.</label>
            </span>
        </span>
    </>);
}