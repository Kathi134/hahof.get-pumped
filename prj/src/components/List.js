import { Link } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";
import { useState, useRef, useCallback } from "react";
import Dialog from "./input/Dialog";

export default function List({data, columns, deletable, onDeleteConfirm}) {
    const [itemToDelete, setItemToDelete] = useState({})
    const deleteDialog = useRef();
    
    const handleDeleteClick = useCallback((item) => {
        setItemToDelete(item);
        deleteDialog.current.showModal();
    }, [setItemToDelete, deleteDialog]);

    const handleDialogConfirm = useCallback(() => {
        onDeleteConfirm(itemToDelete);
        setItemToDelete({});
    }, [setItemToDelete, itemToDelete, onDeleteConfirm]);

    return (<>
        <table role="list"><tbody>
            {data.map(d => 
                <tr key={d.id}>
                    {columns.map(c => 
                        <td key={`${d.id}-${c}`}><div className="horizontal-container between">
                            <Link to={`./${d.id}`} className="flex-item-extend">
                               {d[c]}
                            </Link>
                            {!deletable ? '' : <span className="icon-box" onClick={() => handleDeleteClick(d)}><RxCross2/></span>}
                        </div></td>
                    )}
                </tr>
            )}
        </tbody></table>
        
        <Dialog ref={deleteDialog} onCancel={() => setItemToDelete({})} onConfirm={handleDialogConfirm} text={`${itemToDelete?.name} wirklich löschen?`}/>
    </>);
}
