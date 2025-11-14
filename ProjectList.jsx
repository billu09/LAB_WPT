export default function ProjectList({b=[], onDelete}){
return(
    <table>
        <thead>
            <tr>
                <th>ID</th><th>NAME</th><th>ADDRESS</th>
            </tr>
        </thead>
        <tbody>
            {b.length === 0 ? (<tr>NO DATA</tr>) :
            b.map(r=> (
                <tr key={r.id}>
                    <td>{r.id}</td>
                    <td>{r.name}</td>
                    <td>{r.address}</td>
                    <td>
                        <button onClick={() => onDelete(r.id)}>DELETE</button>
                    </td>
                </tr>
            ))
            }
        </tbody>
    </table>
)
}