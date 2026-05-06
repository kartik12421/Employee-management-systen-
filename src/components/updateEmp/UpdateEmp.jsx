import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CRUD_OP from "../services/Employee.services";
import Navbar from "../navbar/Navbar";

const { updateEmployee } = CRUD_OP;

export default function UpdateEmp() {
    const navigate = useNavigate();
    const { state } = useLocation();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [age, setAge] = useState("");
    const [dept, setDept] = useState("");
    const [empType, setEmpType] = useState("");
    const [salary, setSalary] = useState("");
    const [address, setAddress] = useState("");
    const [message, setMessage] = useState({ error: false, msg: "" });

    useEffect(() => {
        if (!state) {
            setMessage({
                error: true,
                msg: "No employee data found. Please select an employee from home.",
            });
            return;
        }

        setName(state.name || "");
        setEmail(state.email || "");
        setPhone(state.phone || "");
        setAge(state.age || "");
        setAddress(state.address || "");
        setSalary(state.salary || "");
        setEmpType(state.empType || "");
        setDept(state.dept || "");
    }, [state]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!state?.id) {
            setMessage({ error: true, msg: "Employee ID is missing." });
            return;
        }

        if (!name || !email || !phone || !age || !address || !dept || !empType || !salary) {
            setMessage({ error: true, msg: "All fields are mandatory..." });
            return;
        }

        const updatedEmployee = {
            name,
            email,
            phone,
            age,
            address,
            dept,
            salary,
            empType,
        };

        setMessage({ error: false, msg: "" });

        try {
            await updateEmployee(state.id, updatedEmployee);
            setMessage({
                error: false,
                msg: "Employee updated successfully. Redirecting to home...",
            });
            setTimeout(() => navigate("/"), 2000);
        } catch (err) {
            setMessage({ error: true, msg: err.message || "Failed to update employee." });
        }
    };

    return (
        <div className="addEmp">
            <Navbar />
            {message?.msg && (
                <div
                    className="container-fluid d-flex justify-content-between align-items-center"
                    style={{
                        fontSize: "1.4rem",
                        backgroundColor: "lightgray",
                        fontWeight: "500",
                    }}
                >
                    <p className={message.error ? "text-danger" : "text-success"}>
                        {message.msg}
                    </p>
                    <div className="btn-cont p-2 m-2">
                        <button
                            className="btn btn-danger"
                            onClick={() => {
                                setMessage({ error: false, msg: "" });
                                navigate("/");
                            }}
                        >
                            Click to remove alert
                        </button>
                    </div>
                </div>
            )}
            <div className="container-fluid d-flex justify-content-center align-items-center mt-2">
                <form className="bg-warning w-75 h-75 p-3 rounded-2" onSubmit={handleSubmit}>
                    <h3 className="text-center">Update an Employee</h3>
                    <div className="mb-3 d-flex justify-content-space-between align-items-center">
                        <label htmlFor="update-name" className="form-label">
                            Name
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="update-name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <label htmlFor="update-email" className="form-label mx-2">
                            Email
                        </label>
                        <input
                            type="email"
                            className="form-control"
                            id="update-email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="update-address" className="form-label">
                            Address
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="update-address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />
                    </div>
                    <div className="mb-3 d-flex justify-content-space-between align-items-center">
                        <label htmlFor="update-age" className="form-label">
                            Age
                        </label>
                        <input
                            type="text"
                            className="form-control w-25"
                            id="update-age"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                        />
                        <label htmlFor="update-phone" className="mx-2 form-label">
                            Phone
                        </label>
                        <input
                            type="text"
                            className="form-control w-50"
                            id="update-phone"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>
                    <div className="mb-3 d-flex justify-content-space-between align-items-center">
                        <label htmlFor="update-emp-type" className="form-label">
                            Employment Type
                        </label>
                        <input
                            type="text"
                            className="form-control w-25"
                            id="update-emp-type"
                            value={empType}
                            onChange={(e) => setEmpType(e.target.value)}
                        />
                        <label htmlFor="update-dept" className="mx-2 form-label">
                            Dept.
                        </label>
                        <input
                            type="text"
                            className="form-control w-25"
                            id="update-dept"
                            value={dept}
                            onChange={(e) => setDept(e.target.value)}
                        />
                        <label htmlFor="update-salary" className="mx-2 form-label">
                            Salary
                        </label>
                        <input
                            type="text"
                            className="form-control w-25"
                            id="update-salary"
                            value={salary}
                            onChange={(e) => setSalary(e.target.value)}
                        />
                    </div>
                    <div className="submit-btn-cont d-flex flex-column justify-content-center align-items-center">
                        <button type="submit" className="btn btn-primary w-50">
                            Submit
                        </button>
                        <p className="mt-2">
                            Go to <a href="/">home</a>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
}
