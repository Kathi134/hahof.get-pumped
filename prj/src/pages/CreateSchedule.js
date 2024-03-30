import { useRef } from "react";
import { useUser } from "../context/UserContext";
import '../styles/input.css';
import EditAddTemplate from "../components/edit-add-views/EditAddTemplate";
import { Schedule } from "../model/Schedule";

export default function CreateSchedule() {
    const {user, setUser} = useUser();

    const nameInput = useRef();
    const amplituedeInput = useRef();

    function addNewSchedule() {
        const name = nameInput.current.value;
        const amplitude = amplituedeInput.current.value;
        
        const newSchedule = new Schedule(name, amplitude);
        const updatedUser = { ...user, schedules: [...user.schedules, newSchedule] };
        setUser(updatedUser);
    }

    return(<>
        <EditAddTemplate title="Neuer Trainingsplan" parent="/schedules" onSave={addNewSchedule}>
            <form className="vertical-container">
                <input type="text" name="name" ref={nameInput}/>
                <label htmlFor="name">Name</label>

                <span><input type="number" name="amplitude" ref={amplituedeInput} defaultValue={7}/> Tage</span>
                <label htmlFor="amplitude">Trainingsamplitude</label>
            </form>
        </EditAddTemplate>
    </>);
}

// TODO: maybe refactor parent by using some react idiomatic way to get parent link