import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Record = (props) => (
    <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
        <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0">
            {props.record.loanAmount}
        </td>
        <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0">
            {props.record.apr}
        </td>
        <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0">
            {props.record.monthlyPayment}
        </td>
        <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0">
            {props.record.createdAt}
        </td>
        <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0">
            <div className="flex gap-2">
                <Link 
                    className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-slate-100 h-9 rounded-md px-3"
                    to={`/edit/${props.record._id}`}
                >
                    Edit
                </Link>
                <button
                    className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-slate-100 hover:text-accent-foreground h-9 rounded-md px-3"
                    color="red"
                    type="button"
                    onClick={() => {
                        props.deleteRecord(props.record._id);
                    }}
                >
                    Delete
                </button>
            </div>
        </td>
    </tr>
);

export default function RecordList() {
    const [records, setRecords] = useState([]);

    useEffect(() => {
        // FETCH records 
        async function getRecords() {
            const response = await fetch(`http://localhost:5050/record/`);
            if (!response.ok) {
                const message = `An error occurred: ${response.statusText}`;
                console.error(message);
                return;
            }
            const records = await response.json();
            setRecords(records);
        }
        getRecords();
        return;
    }, [records.length]);

    // DELETE records
    async function deleteRecord(id) {
        await fetch(`http://localhost:5050/record/${id}`, {
            method: "DELETE",
        });
        const newRecords = records.filter((el) => el._id !== id);
        setRecords(newRecords);
    }

    // MAP records on the table 
    function recordList() {
        return records.map((record) => {
            return (
                <Record
                    record={record}
                    deleteRecord={() => deleteRecord(record._id)}
                    key={record._id}
                />
            );
        });
    }

    // DISPLAYS table 
    return (
        <>
            <h3 className="text-lg font-semibold p-4">History</h3>
            <div className="border rounded-lg overflow-hidden">
                <div className="relative w-full overflow-auto">
                    <table className="w-full caption-bottom text-sm">
                        <thead className="[&_tr]:border-b">
                            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                                    Loan Amount
                                </th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                                    APR 
                                </th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                                    Monthly Payment
                                </th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                                    Created At
                                </th>
                            </tr>
                        </thead>
                        <tbody className="[&_tr:last-child]:border-0">
                            {recordList()}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}