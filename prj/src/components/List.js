import { Link } from "react-router-dom";

export default function List({data, columns}) {
    return (
        <table role="list"><tbody>
            {data.map(d => 
                <tr key={d.id}>
                    <Link to={`./${d.id}`} className="table-row-link">
                        {columns.map(c => <td key={`${d.id}-${c}`}>{d[c]}</td>)}
                    </Link>
                </tr>
            )}
        </tbody></table>
    );
}