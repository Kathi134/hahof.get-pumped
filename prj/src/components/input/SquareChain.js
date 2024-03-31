
import '../../styles/markable-squares.css'
import WEEKDAYS from '../../model/Weekday';
import CircleButton from './CircleButton';
import { Link } from 'react-router-dom';

function SquareChain({ numberOfSquares, objectAtIndex, beginningDay, createDestinationUrl }) {
  
    function indexToText(index) {
        return numberOfSquares != 7 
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
                        : <CircleButton icon="tiny-add" color="var(--mediumgrey)" size="1rem" to={`./create/${(i + (beginningDay ?? 0)) % numberOfSquares}`}/>
                    }
                </div>
            </td>
        </tr>)}
        </tbody></table>
    </>);
};

export default SquareChain;

// todo: add x at end of row