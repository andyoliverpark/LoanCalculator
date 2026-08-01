import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function Record() {
    const [form, setForm] = useState({
        loanAmount: "",
        apr: "",
        monthlyPayment: "",
        createdAt: "",
    });
    const [isNew, setIsNew] = useState(true);
    const params = useParams();
    const navigate = userNavigate();

    useEffect(() => {
        async function fetchData() {
            const id = params.id?.toString() || undefined;
            if(!id) return;
            setIsNew(false);
            const response = await fetch(
                `http://localhost:5050/record/${params.id.toString()}`
            );
            if (!response.ok) {
                const message = `An error has occurred: ${response.statusText}`;
                console.error(message);
                return;
            }
            const record = await response.json();
            if (!record) {
                console.warn(`Record with id ${id} not found`);
                navigate("/");
                return;
            }
            setForm(record);
        }
        fetchData();
        return;
    }, [params.id, navigate]);

    // METHODS will update properties
    function updateForm(value) {
        return setForm((prev) => {
            return { ...prev, ...value};
        });
    }

    // METHODS will handle submission
    async function onSubmit(e) {
        e.preventDefault();
        const calculation = { ...form };
        try {
            let response;
            // IF new record THEN use POST to /record
            if (isNew) {
                response = await fetch("http://localhost:5050/record", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(calculation),
                });
            } else {
                response = await fetch(`http://localhost:5050/record/${params.id}`, {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(calculation),
                });
            }

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
        } catch (error) {
            console.error('A problem occurred with your FETCH OPERATION: ', error);
        } finally {
            setForm({ loanAmount: "", apr: "", monthlyPayment: "", createdAt: "" });
            navigate("/");
        }
    }

    // DISPLAYS table
    return (
        <>
            <h3 className="text-lg font-semibold p-4">Create/Update Loan Calculation</h3>
            // ASK AI TO FINISH
        </>
    )
}