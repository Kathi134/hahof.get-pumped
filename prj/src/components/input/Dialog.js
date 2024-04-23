import { MdCancel, MdCheckCircle } from "react-icons/md";
import { forwardRef, useCallback, useState, useEffect } from "react";
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';

export default forwardRef(function Dialog({onCancel, onConfirm, text, isOpen}, ref) {
    const [open, setOpen] = useState(isOpen);

    useEffect(() => {
        setOpen(isOpen);
    }, [isOpen]);

    const handleDialogConfirm = useCallback(() => {
        onConfirm();
        setOpen(false);
    }, [onConfirm]);

    const handleDialogCancel = useCallback(() => {
        onCancel();
        setOpen(false);
    }, [onCancel]);

    return (<>
        <dialog open={open} >
            <p>{text}</p>
            <span className='horizontal-container center top-margin'>
                <MdCancel className="padding-right" color='var(--orange)' onClick={handleDialogCancel} size='1.5rem'/>
                <MdCheckCircle color='var(--royalblue)' onClick={handleDialogConfirm} size='1.5rem'/>
            </span>
        </dialog>
        {open && <div className="backdrop" />}    
    </>);
});