import { MdCancel, MdCheckCircle } from "react-icons/md";
import { forwardRef, useCallback } from "react";

export default forwardRef(function Dialog(props, ref) {
    const {onCancel, onConfirm, text} = props

    const handleDialogConfirm = useCallback(() => {
        onConfirm();
        ref.current.close();
    }, [onConfirm, ref]);

    const handleDialogCancel = useCallback(() => {
        onCancel();
        ref.current.close();
    }, [onCancel, ref]);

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