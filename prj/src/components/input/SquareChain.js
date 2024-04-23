
import '../../styles/markable-squares.css'
import WEEKDAYS from '../../model/Weekday';
import { LinkCircleButton } from './CircleButton';
import { Link } from 'react-router-dom';
import Dialog from './Dialog';
import { RxCross2 } from 'react-icons/rx';
import { useState, useCallback } from 'react';

function SquareChain({ numberOfSquares, objectAtIndex, beginningDay, onDeleteConfirm }) {
    const [itemToDelete, setItemToDelete] = useState({})
    const [openDialog, setOpenDialog] = useState(false);

    function indexToText(index) {
        return Number(numberOfSquares) !== 7 
            ? index+1
            : WEEKDAYS.abbrGer[(index+(beginningDay??0))%numberOfSquares]
    }
    
    const handleDeleteClick = useCallback((item) => {
        setItemToDelete(item);
        setOpenDialog(true);
    }, [setItemToDelete]);

    const handleDialogConfirm = useCallback(() => {
        onDeleteConfirm(itemToDelete);
        setItemToDelete({});
        setOpenDialog(false);
    }, [setItemToDelete, itemToDelete, onDeleteConfirm]);

    const handleDialogCancel = useCallback(() => {
        setItemToDelete({});
        setOpenDialog(false);
    }, [setItemToDelete, itemToDelete, onDeleteConfirm]);

    const indices = Array.from({ length: numberOfSquares }, (_, index) => index);
    return (<>
        <table className="chain-container top-margin"><tbody>
        {indices.map(i => <tr key={`row-${i}`}>
            <td className='square-container'>
                <div className={`square ${objectAtIndex[i] ? 'marked' : ''}`}>
                    {indexToText(i)}
                </div>
            </td>
            <td className="label-container">
                <div className={`label ${objectAtIndex[i] ? 'marked' : ''}`}>
                    {objectAtIndex[i] 
                        ? <>
                            <Link className='flex-item-extend' to={`./${objectAtIndex[i].id}`}>{objectAtIndex[i]?.name}</Link>
                            <span className="icon-box padding-right" onClick={() => handleDeleteClick(objectAtIndex[i])}><RxCross2/></span>
                          </>
                        : <LinkCircleButton icon="tiny-add" color="var(--mediumgrey)" size="1rem" 
                            to={{pathname: './create', search: `?day=${(i + (beginningDay ?? 0)) % numberOfSquares}`}}/>
                    }
                </div>
            </td>
        </tr>)}
        </tbody></table>
        <Dialog isOpen={openDialog} onCancel={handleDialogCancel} onConfirm={handleDialogConfirm} text={`${itemToDelete?.name} wirklich löschen?`}/>
    </>);
};

export default SquareChain;