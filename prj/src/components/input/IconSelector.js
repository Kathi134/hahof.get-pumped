import { IconContext } from "react-icons";
import {useCallback, useState} from 'react';
import Select from 'react-select'
import { convertToSelectOption } from "../../extentions";
import { selectTheme, multiRemoveStyle } from "../../styles/SelectMultiRemoveColor";

export default function IconSelector({
    options, fallbackSelectedValue, selectionCallback,
    em, iconJSX, selectedValue, 
}) {
    const [isSelecting, setIsSelecting] = useState(false)
    const [selected, setSelected] = useState(selectedValue ?? {name:fallbackSelectedValue})

    const handleSelectionChange = useCallback((event) => {
        setIsSelecting(false)
        setSelected(event.value)
        selectionCallback(event.value)
    }, [selectionCallback, setSelected, setIsSelecting]);

    const iconStyle = {color: em?'var(--orange)':'var(--black)', size: '1.2rem'}
    const selectedView = selected.name;
    const selectionView = <Select className="spread" isSearchable={false} styles={multiRemoveStyle} theme={selectTheme}
        defaultValue={convertToSelectOption(selected)} options={options.map(convertToSelectOption)} onChange={handleSelectionChange}/>

    return (<div className="horizontal-container">
        <div onClick={() => setIsSelecting(true)} className="horizontal-container">
            <span className="icon-box padding-right">
                <IconContext.Provider value={iconStyle}>
                    {iconJSX}
                </IconContext.Provider>
            </span> 
            {isSelecting ? '' : selectedView}
        </div>
        {isSelecting ? selectionView : ''}
    </div>);
}