import React, { useEffect, useState } from 'react';
import axios from 'axios';


function AvailableOffices() {
    const [offices, setOffices] = useState([]);
    const [search, setSearch] = useState("");

    async function getOffices() {
        try {
            const response = await axios.get("http://localhost:8080/api/offices/all");
            setOffices(response.data);
        }
        catch (error) {
            alert("failed to load offices");
            console.log(error);
        }
    }
    useEffect(() => {
        getOffices();
    }, []);

    const filteredOffices = offices.filter(office =>
        office.name.toLowerCase().includes(search.toLowerCase()) ||
        office.officeNumber.toString().includes(search)
    );

    async function deleteOffice(officeNumber) {
        if (!window.confirm(`Are you sure you want to delete this office?`)) {
            return;
        }
        try {
             await axios.delete(`http://localhost:8080/api/offices/deleteByNumber/${officeNumber}`);

             alert("Office deleted successfully");
                getOffices(); // Refresh the list after deletion
        } catch (error) {
            alert("Failed to delete office");
            console.log(error);
        }
    }
    return (
        <div>
            <h1>Available Offices</h1>
            <input
                type="text"
                placeholder="Search by Office name or number"
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Office Name</th>
                        <th>Office Number</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredOffices.map((office) => (
                        <tr key={office.id}>
                            <td>{office.name}</td>
                            <td>{office.officeNumber}</td>
                            <td>
                                <button onClick={() => deleteOffice(office.officeNumber)}>Delete</button>
                                <button disabled>
                                    update
                                </button>
                            </td>
                            </tr>
                    ))}
                    {filteredOffices.length === 0 && (
                        <tr>
                            <td colSpan="3">No offices found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );


}
export default AvailableOffices;