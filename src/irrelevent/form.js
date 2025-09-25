import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function Form(){

    const [formData, setFormData] = useState({
        name: "",
        email: "",
    });
    const handleChange = (event) => {
        const {name, value} = event.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    }
    const handleSubmit = (event) => {
        event.preventDefault();
        alert(`Name: ${formData.name}, Email: ${formData.email}`)
    };
    return(
        <div className="container mt-5">
            <h1 className="mb-4 text-center">React Form</h1>
            <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-light">
                <div className="mb-3">
                <label htmlFor="name" className="label">
                    Username:
                </label>
                <input 
                type="text"
                id="name"
                name="name"
                placeholder="Enter Your Name"
                value={formData.name}
                onChange={handleChange}
                className="form-control" />
                </div>
                <div className="mb-3">
                <label htmlFor="email" className="form-label">
                    Email:
                </label>
                <input 
                type="email"
                id="email"
                name="email"
                placeholder="Enter Your email"
                value={formData.email}
                onChange={handleChange}
                className="form-control" />
                </div>
                <button type="submit" className="btn btn-primary  w-100" >Submit</button>
            </form>
        </div>
    )
}
export default Form;