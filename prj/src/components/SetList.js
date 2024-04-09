import { RxCross2 } from 'react-icons/rx';
import { TbRepeat } from "react-icons/tb";

export default function SetList({sets, onDelete, long}) {
    return (<>
        <div className={`vertical-container sets ${long? 'half border' : 'third'}`}>
            {sets.map(s => 
                <div key={s.id} className='horizontal-container between'>
                    <div className='horizontal-container padding-right'>
                        <div className='fixed-width center royalblue'>{s.reps}</div> 
                        <div className="icon-box"><TbRepeat/></div>
                    </div>   
                    <div className='horizontal-container'>
                        <div className='fixed-width center royalblue'>{s.weight}</div> 
                        <span>&nbsp;kg</span>
                    </div>
                    {onDelete ? <div className="icon-box" onClick={() => onDelete(s)}><RxCross2/></div> : <></>}
                </div>
            )}
            {sets.length === 0 ? <div>Keine Sätze.</div> : ''}
        </div>
        {long ? <label className='no-bottom-padding'>Sätze</label> : <></>}
    </>);
}