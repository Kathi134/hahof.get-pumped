import Back from "./Back";
import CircleButton from "../input/CircleButton";
import '../../styles/input.css';


export default function EditAddTemplate({title, parent, onSave, onBack, children}) {
    return(<>
        <div className="horizontal-container between">
            <Back to={parent} onClick={onBack}/>
            <h1>{title}</h1>
            <CircleButton icon="save" to={parent} effect={onSave} />
        </div>

        {children}
    </>);
}