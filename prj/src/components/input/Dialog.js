import { MdCancel, MdCheckCircle } from "react-icons/md";
import { forwardRef } from "react";

export default forwardRef(function Dialog(props, ref) {
    const {onCancel, onConfirm, text} = props

    function handleDialogConfirm() {
        onConfirm();
        ref.current.close();
    }

    function handleDialogCancel() {
        onCancel();
        ref.current.close();
    }

    return ( 
        <dialog ref={ref}>
            <p>{text}</p>
            <span className='horizontal-container center top-margin'>
                <MdCancel className="padding-right" color='var(--orange)' onClick={handleDialogCancel} size='1.5rem'/>
                <MdCheckCircle color='var(--royalblue)' onClick={handleDialogConfirm} size='1.5rem'/>
            </span>
        </dialog>
    );
});