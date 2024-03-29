export default function List({data, columns}) {
    return (
        <table role="list"><tbody>
            {data.map(d => 
                <tr key={d["id"]}>
                    {columns.map(c => <td key={`${d['id']}-${c}`}>{d[c]}</td>)}
                </tr>
            )}
        </tbody></table>
    );
}