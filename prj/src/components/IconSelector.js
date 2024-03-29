import { IconContext } from "react-icons";
import {useState} from 'react';
import Select from 'react-select'

function objectToOption(object) {
    return ({value: object, label: object.name})
}

export default function IconSelector({em, iconJSX, value, options}) {
    const [isSelecting, setIsSelecting] = useState(false)
    const [selected, setSelected] = useState(value)

    function handleClick(event) {
        setIsSelecting(true)
    }

    function handleSelectionChange(event) {
        setIsSelecting(false)
        setSelected(event.value)
    }

    const iconStyle = {color: em?'var(--orange)':'var(--black)', size: '1.2rem'}
    const selectedView = selected.name;
    const selectionView = <Select className="spread" defaultValue={objectToOption(selected)} isSearchable={false} options={options.map(objectToOption)} onChange={handleSelectionChange}/>

    return (<div className="horizontal-container">
        <div onClick={handleClick} className="horizontal-container">
            <span className="icon-box">
                <IconContext.Provider value={iconStyle}>
                    {iconJSX}
                </IconContext.Provider>
            </span> 
            {isSelecting ? '' : selectedView}
        </div>
        {isSelecting ? selectionView : ''}
    </div>);
}