import React, { useEffect, useState } from 'react';
import Axios from 'axios';

function CrudPage() {

    const API = "https://tamil-crud-project.onrender.com";

    const [foodName, setFoodName] = useState("");
    const [description, setDescription] = useState("");
    const [foodList, setFoodList] = useState([]);
    const [newFoodName, setNewFoodName] = useState("");

    useEffect(() => {
        fetchData();
    }, []);

    // CREATE
    const addFoodData = () => {
        Axios.post(`${API}/insert`, { foodName, description })
            .then(() => {
                fetchData(); // refresh
            })
            .catch((err) => console.log(err));
    };

    // READ
    const fetchData = () => {
        Axios.get(`${API}/read`)
            .then((response) => {
                setFoodList(response.data);
            })
            .catch((err) => console.log(err));
    };

    // UPDATE
    const updateFood = (id) => {
        Axios.put(`${API}/update`, { id, newFoodName })
            .then(() => fetchData())
            .catch((err) => console.log(err));
    };

    // DELETE
    const deleteFood = (id) => {
        Axios.delete(`${API}/delete/${id}`)
            .then(() => fetchData())
            .catch((err) => console.log(err));
    };

    return (
        <div className="container" style={{ textAlign: "center" }}>
            <h1>This is CrudPage</h1>

            <div style={{ marginBottom: "20px" }}>
                <input
                    type="text"
                    placeholder="Food Name"
                    onChange={(e) => setFoodName(e.target.value)}
                    style={{ marginRight: "10px", padding: "5px" }}
                />

                <input
                    type="text"
                    placeholder="Description"
                    onChange={(e) => setDescription(e.target.value)}
                    style={{ marginRight: "10px", padding: "5px" }}
                />

                <button onClick={addFoodData} style={{ padding: "6px 12px" }}>
                    Add Food
                </button>
            </div>

            <h3>View Details</h3>

            <table
                border="1"
                style={{
                    margin: "0 auto",
                    borderCollapse: "collapse",
                    width: "80%"
                }}
            >
                <thead style={{ backgroundColor: "#333", color: "white" }}>
                    <tr>
                        <th style={{ padding: "10px" }}>Food Name</th>
                        <th style={{ padding: "10px" }}>Description</th>
                        <th style={{ padding: "10px" }}>Edit</th>
                        <th style={{ padding: "10px" }}>Delete</th>
                    </tr>
                </thead>

                <tbody>
                    {foodList.map((val) => (
                        <tr key={val._id}>
                            <td style={{ padding: "10px" }}>{val.foodName}</td>
                            <td style={{ padding: "10px" }}>{val.description}</td>

                            <td style={{ padding: "10px" }}>
                                <div style={{ display: "flex", justifyContent: "center", gap: "5px" }}>
                                    <input
                                        type="text"
                                        placeholder="New name"
                                        onChange={(e) => setNewFoodName(e.target.value)}
                                        style={{ padding: "5px" }}
                                    />
                                    <button onClick={() => updateFood(val._id)}>
                                        Edit
                                    </button>
                                </div>
                            </td>

                            <td style={{ padding: "10px" }}>
                                <button onClick={() => deleteFood(val._id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default CrudPage;