import CircleButton from "../components/input/CircleButton";
import Back from "../components/Back";

export default function CreateSchedule() {
    const parent = "/schedules"
    return(<>
        <div className="horizontal-container between">
            <Back to={parent} />
            <h1>Neuer Trainingsplan</h1>
            <CircleButton icon="save" to={parent} />
        </div>
    </>);
}

// TODO: maybe refactor parent by using some react idiomatic way to get parent link