import axios from 'axios';

const EMPLOYEE_API_BASE_URL = "http://localhost:8080/api/employees";

const EmployeeService = {

    // Get all employees
    getAllEmployees: () => {
        return axios.get(EMPLOYEE_API_BASE_URL);
    },

    // Create employee
    createEmployee: (employee) => {
        return axios.post(EMPLOYEE_API_BASE_URL, employee);
    },

    // Get employee by ID
    getEmployeeById: (employeeId) => {
        return axios.get(`${EMPLOYEE_API_BASE_URL}/${employeeId}`);
    },

    // Update employee
    updateEmployee: (employeeId, employee) => {
        return axios.put(`${EMPLOYEE_API_BASE_URL}/${employeeId}`, employee);
    },

    // Delete employee
    deleteEmployee: (employeeId) => {
        return axios.delete(`${EMPLOYEE_API_BASE_URL}/${employeeId}`);
    }
};

export default EmployeeService;
