import { useState } from "react";

export default function Table({
    columns = [],
    data = [],
    actions = null, // function(row) => JSX
}) {
    const [showPost, setShowPost] = useState(false);
    return (
        <div className="flex justify-center p-5">
            <div className="w-full max-w-5xl overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                <table className="table w-full table-fixed">
                    <thead className="bg-base-200">
                        <tr>
                            {columns.map((col, i) => (
                                <th key={i}>{col.label}</th>
                            ))}
                            {actions && <th>Actions</th>}
                        </tr>
                    </thead>

                    <tbody>
                        {data.map((row) => (
                            <tr key={row.id}>
                                {columns.map((col, i) => (
                                    <td className="truncate max-w-xs" key={i}>
                                        {row[col.key]}
                                    </td>
                                ))}

                                {actions && (
                                    <td className="flex gap-2">
                                        {actions(row)}
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
