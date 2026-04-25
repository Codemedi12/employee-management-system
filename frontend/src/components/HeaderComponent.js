import React from 'react';
import { Link } from 'react-router-dom';

const HeaderComponent = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/employees">
                    🏢 EMS
                </Link>
                <div className="navbar-nav ms-auto">
                    <Link className="nav-link" to="/employees">
                        Employees
                    </Link>
                    <Link className="nav-link" to="/add-employee">
                        Add Employee
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default HeaderComponent;
