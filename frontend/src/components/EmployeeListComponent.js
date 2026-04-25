import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeService from '../services/EmployeeService';

const EmployeeListComponent = () => {
    const [employees, setEmployees] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, []);

    const getAllEmployees = () => {
        EmployeeService.getAllEmployees()
            .then(response => {
                setEmployees(response.data);
            })
            .catch(error => {
                console.error('Error fetching employees:', error);
            });
    };

    const deleteEmployee = (employeeId) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            EmployeeService.deleteEmployee(employeeId)
                .then(() => {
                    getAllEmployees();
                })
                .catch(error => {
                    console.error('Error deleting employee:', error);
                });
        }
    };

    const updateEmployee = (employeeId) => {
        navigate(`/update-employee/${employeeId}`);
    };

    const addEmployee = () => {
        navigate('/add-employee');
    };

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Employee Management System</h2>
            <button
                className="btn btn-primary mb-3"
                onClick={addEmployee}
            >
                + Add Employee
            </button>
            <div className="table-responsive">
                <table className="table table-striped table-bordered shadow">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Email</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center text-muted py-4">
                                    No employees found. Add one!
                                </td>
                            </tr>
                        ) : (
                            employees.map(employee => (
                                <tr key={employee.id}>
                                    <td>{employee.id}</td>
                                    <td>{employee.firstName}</td>
                                    <td>{employee.lastName}</td>
                                    <td>{employee.email}</td>
                                    <td>
                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() => updateEmployee(employee.id)}
                                        >
                                            Update
                                        </button>
                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => deleteEmployee(employee.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default EmployeeListComponent;
