
import '../../styles/markable-squares.css'
import WEEKDAYS from '../../model/Weekday';
import CircleButton from './CircleButton';
import { Link } from 'react-router-dom';

function SquareChain({ numberOfSquares, objectAtIndex, beginningDay }) {
  
    function indexToText(index) {
        return Number(numberOfSquares) !== 7 
            ? index+1
            : WEEKDAYS.abbrGer[(index+(beginningDay??0))%numberOfSquares]
    }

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
                        ? <Link to={`./${objectAtIndex[i].id}`}>{objectAtIndex[i]?.name}</Link>
                        : <CircleButton icon="tiny-add" color="var(--mediumgrey)" size="1rem" 
                            to={{pathname: './create', search: `?day=${(i + (beginningDay ?? 0)) % numberOfSquares}`}}/>
                    }
                </div>
            </td>
        </tr>)}
        </tbody></table>
    </>);
};

export default SquareChain;

// TODO: add x at end of row
// TODO: fix that whole row is clickable not only the text