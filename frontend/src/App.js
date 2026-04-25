import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

import HeaderComponent from './components/HeaderComponent';
import FooterComponent from './components/FooterComponent';
import EmployeeListComponent from './components/EmployeeListComponent';
import AddEmployeeComponent from './components/AddEmployeeComponent';
import UpdateEmployeeComponent from './components/UpdateEmployeeComponent';

function App() {
    return (
        <Router>
            <div className="d-flex flex-column min-vh-100">
                <HeaderComponent />
                <main className="flex-grow-1">
                    <Routes>
                        <Route path="/" element={<Navigate to="/employees" />} />
                        <Route path="/employees" element={<EmployeeListComponent />} />
                        <Route path="/add-employee" element={<AddEmployeeComponent />} />
                        <Route path="/update-employee/:id" element={<UpdateEmployeeComponent />} />
                    </Routes>
                </main>
                <FooterComponent />
            </div>
        </Router>
    );
}

export default App;
