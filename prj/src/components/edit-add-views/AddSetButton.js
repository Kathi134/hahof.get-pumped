import { TbStackPop, TbStack, TbStack3, TbStackPush } from 'react-icons/tb';


const SET_ICONS = {
    'warmup': <TbStackPop/>,
    'work': <TbStack/>,
    'top': <TbStack3/>,
    'drop' : <TbStackPush/>,
}

export default function AddSetButton({title, key, onClick}) {
    key = key ?? title.toLocaleLowerCase()

    return (
        <div className='horizontal-container add-set-btn' onClick={() => onClick(key)} >
            <span className='icon-box'> {SET_ICONS[key]} </span>
            <span>&nbsp;{title} </span>
        </div>
    );
}