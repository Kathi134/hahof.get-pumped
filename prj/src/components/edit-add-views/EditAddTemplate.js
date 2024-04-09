import Back from "./Back";
import { SubmitCircleButton } from "../input/CircleButton";
import '../../styles/input.css';
import { useNavigate } from "react-router-dom";

export default function EditAddTemplate({title, parent, onSave, onBack, children}) {
    const navigate = useNavigate();

    function handleSubmission(event) {
        event.preventDefault();
        if(event.target.checkValidity()) {
            onSave();
            navigate(parent, { relative: "path" });
        }
    }

    return(<form onSubmit={handleSubmission}>
        <div className="horizontal-container between">
            <Back onClick={onBack}/>
            <h1>{title}</h1>
            <SubmitCircleButton icon='save' />
        </div>

        {children} 
    </form>);
}